"use server";

import { cookies, headers } from "next/headers";
import { accountApi, identitySettings, sessionCookie } from "@/lib/accounts";
import { coursePaths, validId } from "@/lib/learning";

type RecordingMetadata = {
  id: string; title: string; started_at: string; ended_at: string; duration_ms: number;
  sample_rate: number; status: "saved" | "recovered"; retain_transcript: boolean | null;
};

export async function registerRecording(
  account: string, workspace: string, course: string, lecture: string, form: RecordingMetadata,
) {
  const settings = identitySettings();
  if (!settings || (await headers()).get("origin") !== settings.origin ||
      ![account, workspace, course, lecture].every(validId)) return false;
  const handle = (await cookies()).get(sessionCookie)?.value;
  if (!handle) return false;
  const profile = await accountApi("/v1/me", {}, handle);
  if (!profile.ok || (await profile.json()).id !== account) return false;
  const response = await accountApi(coursePaths(workspace, course, lecture).api + "/recordings", {
    method: "POST", body: JSON.stringify({ ...form, origin: "web" }),
  }, handle);
  return response.ok;
}
