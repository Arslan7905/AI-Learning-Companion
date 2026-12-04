import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const sessionCookie = "__Host-companion-session";
export const transactionCookie = "__Host-companion-signin";
export { sessionChangeCookie } from "./recording/session";
export const secureCookie = { httpOnly: true, secure: true, sameSite: "lax", path: "/" } as const;

export type Profile = {
  id: string;
  active_workspace_id: string;
  locale: "en" | "ur";
  output_language: "en" | "ur";
  timezone: string;
  created_at: string;
};

export type Workspace = { id: string; name: string; kind: "private" };

function loopbackUrl(value: string | undefined, withPath = false) {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (
      !["localhost", "127.0.0.1"].includes(url.hostname) ||
      !["http:", "https:"].includes(url.protocol) ||
      url.username || url.password || url.search || url.hash ||
      (!withPath && url.pathname !== "/")
    ) return null;
    return value.replace(/\/$/, "");
  } catch {
    return null;
  }
}

export function identitySettings() {
  if (!["local", "test"].includes(process.env.NEXT_PUBLIC_APP_ENV ?? "local")) return null;
  const origin = loopbackUrl(process.env.OIDC_WEB_ORIGIN);
  const api = loopbackUrl(process.env.ACCOUNTS_API_ORIGIN);
  const issuer = loopbackUrl(process.env.OIDC_ISSUER, true);
  const clientId = process.env.OIDC_WEB_CLIENT_ID;
  const gateway = process.env.OIDC_WEB_GATEWAY_SECRET;
  return origin && api && issuer && clientId && gateway
    ? { origin, api, issuer, clientId, gateway }
    : null;
}

export async function accountApi(path: string, options: RequestInit = {}, handle?: string) {
  const settings = identitySettings();
  if (!settings) return new Response(null, { status: 503 });
  const headers = new Headers(options.headers);
  headers.set("X-Web-Gateway", settings.gateway);
  if (handle) headers.set("X-Web-Session", handle);
  if (options.body) headers.set("Content-Type", "application/json");
  try {
    return await fetch(settings.api + path, {
      ...options,
      headers,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    return new Response(null, { status: 503 });
  }
}

export async function currentProfile(): Promise<{ handle: string; profile: Profile | null }> {
  const handle = (await cookies()).get(sessionCookie)?.value;
  if (!handle) redirect("/sign-in");
  const response = await accountApi("/v1/me", {}, handle);
  if (response.status === 401) redirect("/sign-in?notice=expired");
  return { handle, profile: response.ok ? await response.json() as Profile : null };
}
