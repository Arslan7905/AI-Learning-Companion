import { notFound, redirect } from "next/navigation";
import { accountApi, type Profile } from "@/lib/accounts";

export type Language = Profile["locale"];
export type Entry = {
  id: string;
  workspace_id: string;
  title: string;
  description: string;
  language_tags: Language[];
  output_language: Language | null;
  revision: number;
};
export type Course = Entry & {
  icon: "book" | "bookmark" | "school";
  color: "indigo" | "emerald" | "amber";
  lecture_count: number;
  archived_at: string | null;
};
export type Lecture = Entry & {
  course_id: string;
  display_number: number;
  lecture_date: string | null;
  duplicate_number: boolean;
  effective_language_tags: Language[];
  effective_output_language: Language;
};
export type Page<T> = { items: T[]; next_cursor: string | null };
export type Filters = { q?: string; archived?: string; sort?: string; cursor?: string; saved?: string };
export const validId = (value: string) => /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(value);

export function coursePaths(workspace: string, course?: string, lecture?: string) {
  const base = "/workspaces/" + workspace + "/courses";
  const coursePath = course ? base + "/" + course : base;
  const page = lecture ? coursePath + "/lectures/" + lecture : coursePath;
  return { base, course: coursePath, page, api: "/v1" + page };
}

export async function learningGet<T>(path: string, handle: string): Promise<T | null> {
  const result = await accountApi(path, {}, handle);
  if (result.status === 401) redirect("/sign-in?notice=expired");
  if (result.status === 404) notFound();
  return result.ok ? await result.json() as T : null;
}

export function filterQuery(filters: Filters, lectures = false) {
  const params = new URLSearchParams();
  if (typeof filters.q === "string" && filters.q.trim()) params.set("q", filters.q.trim().slice(0, 120));
  if (!lectures && filters.archived === "true") params.set("archived", "true");
  if (!lectures && filters.sort === "recent") params.set("sort", "recent");
  if (typeof filters.cursor === "string" && /^[A-Za-z0-9_-]{22}$/.test(filters.cursor)) params.set("cursor", filters.cursor);
  return params.size ? "?" + params : "";
}
