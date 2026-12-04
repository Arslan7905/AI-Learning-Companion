import { redirect } from "next/navigation";
import { currentProfile } from "@/lib/accounts";
import { coursePaths } from "@/lib/learning";
import { AccountUnavailable } from "../account/navigation";

export default async function ActiveCourses() {
  const { profile } = await currentProfile();
  if (!profile) return <AccountUnavailable />;
  redirect(coursePaths(profile.active_workspace_id).base);
}
