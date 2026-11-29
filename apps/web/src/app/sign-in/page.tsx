import Link from "next/link";
import { identitySettings } from "@/lib/accounts";

const messages: Record<string, string> = {
  expired: "Your session has expired. Sign in again to continue.",
  failed: "Sign-in could not be completed. Start again from this page.",
  "signed-out": "You signed out.",
  "local-sign-out": "You signed out in this browser. Server sign-out could not be confirmed.",
};

export default async function SignIn({ searchParams }: { searchParams: Promise<{ notice?: string }> }) {
  const { notice } = await searchParams;
  return (
    <main id="main" className="mx-auto max-w-xl py-12 sm:py-20">
      <section className="rounded-3xl border border-indigo-100 bg-white p-6 sm:p-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Sign in</h1>
        <p className="mt-4 text-muted">Use a provisioned Keycloak test account. Ask the project maintainer for access.</p>
        {notice && Object.hasOwn(messages, notice) && <p role="status" className="mt-4 rounded-lg bg-indigo-50 p-3">{messages[notice]}</p>}
        {identitySettings() ? (
          <form action="/auth/sign-in" method="post" className="mt-6">
            <button className="account-button" type="submit">Continue to Keycloak</button>
          </form>
        ) : <p role="status" className="mt-6">Local test sign-in is unavailable.</p>}
        <Link href="/" className="mt-5 inline-block font-semibold text-brand underline">Return to overview</Link>
      </section>
    </main>
  );
}
