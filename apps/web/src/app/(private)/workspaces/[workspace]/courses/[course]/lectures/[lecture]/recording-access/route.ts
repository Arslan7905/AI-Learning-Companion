import { cookies } from "next/headers";
import { accountApi, sessionCookie } from "@/lib/accounts";
import { coursePaths, validId } from "@/lib/learning";

export async function GET(_request: Request, { params }: {
  params: Promise<{ workspace: string; course: string; lecture: string }>;
}) {
  const headers = { "Cache-Control": "private, no-store" };
  const { workspace, course, lecture } = await params;
  if (![workspace, course, lecture].every(validId)) return new Response(null, { status: 404, headers });
  const handle = (await cookies()).get(sessionCookie)?.value;
  if (!handle) return new Response(null, { status: 401, headers });
  const profile = await accountApi("/v1/me", {}, handle);
  if (!profile.ok) return new Response(null, { status: profile.status, headers });
  const target = await accountApi(coursePaths(workspace, course, lecture).api, {}, handle);
  if (!target.ok) return new Response(null, { status: target.status, headers });
  return Response.json({ account: (await profile.json()).id }, { headers });
}
