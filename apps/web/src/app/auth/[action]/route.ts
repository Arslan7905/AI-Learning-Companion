import { createHash, randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { accountApi, identitySettings, secureCookie, sessionChangeCookie, sessionCookie, transactionCookie } from "@/lib/accounts";

type Context = { params: Promise<{ action: string }> };
type Transaction = { state: string; verifier: string; nonce: string; deadline: number };

function next(origin: string, path: string) {
  const response = NextResponse.redirect(new URL(path, origin), 303);
  response.headers.set("Cache-Control", "no-store");
  response.headers.set("Referrer-Policy", "no-referrer");
  return response;
}

function clear(response: NextResponse, cookie: string) {
  response.cookies.set(cookie, "", { ...secureCookie, maxAge: 0 });
}

function random() {
  return randomBytes(32).toString("base64url");
}

function readTransaction(request: NextRequest): Transaction | null {
  try {
    const value = request.cookies.get(transactionCookie)?.value ?? "";
    const data = JSON.parse(value) as Transaction;
    return data.deadline > Date.now() ? data : null;
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest, context: Context) {
  const settings = identitySettings();
  if (!settings) return new Response("Local test sign-in is unavailable.", { status: 503 });
  if (request.headers.get("origin") !== settings.origin) return new Response(null, { status: 403 });

  const { action } = await context.params;
  if (action === "sign-in") {
    const transaction = { state: random(), verifier: random(), nonce: random(), deadline: Date.now() + 300000 };
    const authorize = new URL(settings.issuer + "/protocol/openid-connect/auth");
    authorize.search = new URLSearchParams({
      client_id: settings.clientId,
      redirect_uri: settings.origin + "/auth/callback",
      response_type: "code",
      scope: "openid",
      state: transaction.state,
      nonce: transaction.nonce,
      code_challenge: createHash("sha256").update(transaction.verifier).digest("base64url"),
      code_challenge_method: "S256",
      prompt: "login",
    }).toString();
    const response = next(settings.origin, authorize.toString());
    response.cookies.set(transactionCookie, JSON.stringify(transaction), { ...secureCookie, maxAge: 300 });
    return response;
  }

  if (action === "sign-out") {
    const handle = request.cookies.get(sessionCookie)?.value;
    let notice = "signed-out";
    if (handle) {
      const result = await accountApi("/v1/auth/web/session", { method: "DELETE" }, handle);
      if (!result.ok || !(await result.json() as { provider_signed_out: boolean }).provider_signed_out) {
        notice = "local-sign-out";
      }
    }
    const response = next(settings.origin, "/sign-in?notice=" + notice);
    clear(response, sessionCookie);
    clear(response, transactionCookie);
    response.cookies.set(sessionChangeCookie, random(), { ...secureCookie, httpOnly: false, maxAge: 300 });
    return response;
  }
  return new Response(null, { status: 404 });
}

export async function GET(request: NextRequest, context: Context) {
  if ((await context.params).action !== "callback") return new Response(null, { status: 404 });
  const settings = identitySettings();
  if (!settings) return new Response("Local test sign-in is unavailable.", { status: 503 });
  const failed = next(settings.origin, "/sign-in?notice=failed");
  clear(failed, transactionCookie);
  const transaction = readTransaction(request);
  const query = request.nextUrl.searchParams;
  const code = query.get("code");
  if (!transaction || !code || query.has("error") ||
      query.get("state") !== transaction.state || query.get("iss") !== settings.issuer) {
    return failed;
  }
  const previous = request.cookies.get(sessionCookie)?.value;
  const result = await accountApi("/v1/auth/web/session", {
    method: "POST",
    body: JSON.stringify({ code, verifier: transaction.verifier, nonce: transaction.nonce }),
  }, previous);
  if (!result.ok) return failed;
  const created: { session: string; max_age: number } = await result.json();
  const response = next(settings.origin, "/workspaces");
  clear(response, transactionCookie);
  response.cookies.set(sessionCookie, created.session, { ...secureCookie, maxAge: created.max_age });
  response.cookies.set(sessionChangeCookie, random(), { ...secureCookie, httpOnly: false, maxAge: created.max_age });
  return response;
}
