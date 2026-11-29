import Link from "next/link";
import { redirect } from "next/navigation";
import { accountApi, currentProfile, type Workspace } from "@/lib/accounts";
import { accountCopy } from "@/lib/account-copy";
import { AccountForm } from "../account/form";
import { AccountNavigation, AccountUnavailable } from "../account/navigation";

type Page = { items: Workspace[]; next_cursor: string | null };

export default async function Workspaces({ searchParams }: { searchParams: Promise<{ cursor?: string; created?: string }> }) {
  const { handle, profile } = await currentProfile();
  if (!profile) return <AccountUnavailable />;
  const copy = accountCopy(profile.locale);
  const { cursor, created } = await searchParams;
  const query = cursor ? "?cursor=" + encodeURIComponent(cursor) : "";
  const response = await accountApi("/v1/workspaces" + query, {}, handle);
  if (response.status === 401) redirect("/sign-in?notice=expired");
  if (response.status === 422 && cursor) redirect("/workspaces");
  if (!response.ok) return <AccountUnavailable />;
  const page: Page = await response.json();
  let active = page.items.find((workspace) => workspace.id === profile.active_workspace_id);
  if (!active) {
    const activeResponse = await accountApi("/v1/workspaces/" + profile.active_workspace_id, {}, handle);
    if (activeResponse.status === 401) redirect("/sign-in?notice=expired");
    if (activeResponse.ok) active = await activeResponse.json() as Workspace;
  }
  const showCreated = typeof created === "string" && /^[0-9a-f-]{36}$/.test(created);
  return (
    <main id="main" lang={profile.locale} dir={profile.locale === "ur" ? "rtl" : "ltr"} className="grid gap-7 py-10 sm:py-14">
      <AccountNavigation locale={profile.locale} />
      <div>
        <h1 className="text-4xl font-semibold tracking-tight">{copy.workspaces}</h1>
        <p className="mt-2 text-muted">{copy.activeWorkspace} <strong className="text-slate-900"><bdi>{active?.name ?? copy.unavailable}</bdi></strong></p>
        {showCreated && <p role="status" className="mt-3 text-emerald-800">{copy.workspaceCreated}</p>}
      </div>
      <div className="grid items-start gap-6 md:grid-cols-[3fr_2fr]">
        <section aria-label={copy.privateList} className="grid gap-4">
          {page.items.length === 0 && <p>{copy.noWorkspaces}</p>}
          {page.items.map((workspace) => (
            <article key={workspace.id} className="account-card grid gap-3">
              <h2 className="break-words text-lg font-semibold" dir="auto">{workspace.name}</h2>
              {workspace.id === profile.active_workspace_id
                ? <p className="text-sm font-medium text-brand">{copy.activeWorkspace}</p>
                : <AccountForm operation="select" id={workspace.id} label={copy.activate} locale={profile.locale} />}
              <details>
                <summary className="cursor-pointer py-2 text-sm font-semibold text-brand">{copy.rename}</summary>
                <AccountForm operation="rename" id={workspace.id} label={copy.saveName} locale={profile.locale}>
                  <label className="account-label">{copy.workspaceName}
                    <input className="account-input" name="name" required maxLength={100} defaultValue={workspace.name} dir="auto" />
                  </label>
                </AccountForm>
              </details>
            </article>
          ))}
          <div className="flex flex-wrap gap-4">
            {cursor && <Link className="text-brand underline" href="/workspaces">{copy.firstPage}</Link>}
            {page.next_cursor && <Link className="text-brand underline" href={"/workspaces?cursor=" + page.next_cursor}>{copy.nextPage}</Link>}
          </div>
        </section>
        <section className="account-card">
          <h2 className="mb-5 text-xl font-semibold">{copy.createPrivate}</h2>
          <AccountForm key={created} operation="create" label={copy.createWorkspace} locale={profile.locale}>
            <label className="account-label">{copy.workspaceName}
              <input className="account-input" name="name" required maxLength={100} dir="auto" />
            </label>
          </AccountForm>
        </section>
      </div>
    </main>
  );
}
