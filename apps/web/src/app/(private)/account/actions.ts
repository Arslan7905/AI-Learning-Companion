"use server";

import { cookies, headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { randomUUID } from "node:crypto";
import { accountApi, identitySettings, sessionCookie } from "@/lib/accounts";
import type { AccountCopyKey } from "@/lib/account-copy";

export type Operation = "preferences" | "create" | "rename" | "select";
export type Feedback = { message: AccountCopyKey | null; ok: boolean };

export async function saveAccount(
  operation: Operation, id: string, _previous: Feedback, form: FormData,
): Promise<Feedback> {
  if (!["preferences", "create", "rename", "select"].includes(operation)) {
    return { message: "unverified", ok: false };
  }
  const settings = identitySettings();
  if (!settings || (await headers()).get("origin") !== settings.origin) {
    return { message: "unverified", ok: false };
  }
  const session = (await cookies()).get(sessionCookie)?.value;
  if (!session) redirect("/sign-in");
  const preferences = operation === "preferences";
  const name = form.get("name");
  if ((operation === "create" || operation === "rename") &&
      (typeof name !== "string" || !name.trim() || [...name.trim()].length > 100)) {
    return { message: "invalidName", ok: false };
  }
  if ((operation === "rename" || operation === "select") && !/^[0-9a-f-]{36}$/.test(id)) {
    return { message: "unavailableWorkspace", ok: false };
  }

  const path = preferences ? "/v1/me" : operation === "create" ? "/v1/workspaces" :
    "/v1/workspaces/" + id + (operation === "select" ? "/active" : "");
  const body = preferences
    ? { locale: form.get("locale"), output_language: form.get("output"), timezone: form.get("timezone") }
    : { name };
  const method = operation === "create" ? "POST" : operation === "select" ? "PUT" : "PATCH";
  const creationKey = form.get("creationKey");
  const response = await accountApi(path, {
    method, body: operation === "select" ? undefined : JSON.stringify(body),
    headers: operation === "create"
      ? { "Idempotency-Key": typeof creationKey === "string" && /^[a-f0-9-]{36}$/.test(creationKey)
          ? creationKey : randomUUID() }
      : undefined,
  }, session);
  if (response.status === 401) redirect("/sign-in?notice=expired");
  if (!response.ok) {
    const message = response.status === 422
      ? preferences ? "invalidPreferences" : "checkName"
      : response.status === 404 ? "unavailableWorkspace" : "saveFailed";
    return { message, ok: false };
  }
  revalidatePath("/account");
  revalidatePath("/workspaces");
  if (operation === "create") {
    const created: { id: string } = await response.json();
    redirect("/workspaces?created=" + created.id);
  }
  return { message: operation === "select" ? "workspaceChanged" : "changesSaved", ok: true };
}
