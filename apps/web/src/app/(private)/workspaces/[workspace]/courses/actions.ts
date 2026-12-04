"use server";

import { randomUUID } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { accountApi, identitySettings, sessionCookie } from "@/lib/accounts";
import { coursePaths, validId } from "@/lib/learning";

export type Feedback = "error" | "invalid" | "stale" | "missing" | "workspaceChanged" | null;
export type Operation = "create-course" | "edit-course" | "delete-course" | "create-lecture" | "edit-lecture" | "delete-lecture";
export type Target = { workspace: string; course?: string; lecture?: string; revision?: number };

export async function changeEntry(operation: Operation, target: Target, _previous: Feedback, form: FormData): Promise<Feedback> {
  if (!["create-course", "edit-course", "delete-course", "create-lecture", "edit-lecture", "delete-lecture"].includes(operation)) return "invalid";
  const configuration = identitySettings();
  if (!configuration || (await headers()).get("origin") !== configuration.origin) return "error";
  const handle = (await cookies()).get(sessionCookie)?.value;
  if (!handle) redirect("/sign-in");
  if (!validId(target.workspace) || (target.course && !validId(target.course)) ||
      (target.lecture && !validId(target.lecture))) return "missing";
  const { base, course, page, api } = coursePaths(target.workspace, target.course, target.lecture);
  const kind = operation.endsWith("-lecture") ? "lecture" : "course";
  const creating = operation.startsWith("create-");
  const deleting = operation.startsWith("delete-");
  if ((kind === "lecture" && !target.course) || (!creating && (!target.course || (kind === "lecture" && !target.lecture)))) return "missing";
  if (deleting && form.get("confirm") !== "yes") return "invalid";
  const value = (name: string) => String(form.get(name) ?? "").trim();
  const language_tags = [value("preferred"), value("extra")].filter(Boolean);
  const description = value("description");
  const title = value("title");
  if (!deleting && (!title || (kind === "course" && language_tags.length === 0))) return "invalid";
  const entry = { title, description, language_tags, output_language: value("output") || null };
  const body = kind === "lecture"
    ? { ...entry, display_number: Number(value("number")), lecture_date: value("date") || null }
    : { ...entry, icon: value("icon"), color: value("color"),
        ...(creating ? {} : { archived: form.get("archived") === "true" }) };
  const requestHeaders = new Headers();
  if (creating) {
    const key = value("creationKey");
    requestHeaders.set("Idempotency-Key", validId(key) ? key : randomUUID());
  } else if (target.revision && Number.isSafeInteger(target.revision)) {
    requestHeaders.set("If-Match", '"' + target.revision + '"');
  }
  if (deleting) requestHeaders.set("X-Confirm-Delete", "yes");
  const result = await accountApi(api + (operation === "create-lecture" ? "/lectures" : ""), {
    method: deleting ? "DELETE" : creating ? "POST" : "PATCH",
    headers: requestHeaders, body: deleting ? undefined : JSON.stringify(body),
  }, handle);
  if (result.status === 401) redirect("/sign-in?notice=expired");
  if (result.status === 404) return "missing";
  if (result.status === 412 || result.status === 428) return "stale";
  if (result.status === 422 || result.status === 400) return "invalid";
  if (result.status === 409 && (await result.json()).code === "workspace_changed") return "workspaceChanged";
  if (!result.ok) return "error";
  revalidatePath(base, "layout");
  if (deleting) redirect((kind === "course" ? base : course) + "?saved=deleted");
  if (creating) {
    const created: { id: string } = await result.json();
    redirect((kind === "course" ? base + "/" : course + "/lectures/") + created.id + "?saved=yes");
  }
  redirect(page + "?saved=yes");
}
