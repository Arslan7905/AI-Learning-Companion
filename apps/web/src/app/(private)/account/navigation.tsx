import Link from "next/link";
import { accountCopy, type AccountLocale } from "@/lib/account-copy";
import { learningCopy } from "@/lib/learning-copy";

export function AccountNavigation({ locale = "en" }: { locale?: AccountLocale }) {
  const copy = accountCopy(locale);
  return (
    <nav aria-label={copy.navigation} className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-semibold">
      <Link href="/courses" className="text-brand underline">{learningCopy(locale).courses}</Link>
      <Link href="/workspaces" className="text-brand underline">{copy.workspaces}</Link>
      <Link href="/account" className="text-brand underline">{copy.account}</Link>
      <form action="/auth/sign-out" method="post">
        <button className="min-h-11 text-slate-700 underline" type="submit">{copy.signOut}</button>
      </form>
    </nav>
  );
}

export function AccountUnavailable() {
  return (
    <main id="main" className="py-12">
      <AccountNavigation />
      <h1 className="mt-6 text-3xl font-semibold">Account service unavailable</h1>
      <p className="mt-3 text-muted">Try again in a moment.</p>
    </main>
  );
}
