import { currentProfile } from "@/lib/accounts";
import { accountCopy } from "@/lib/account-copy";
import { AccountForm } from "./form";
import { AccountNavigation, AccountUnavailable } from "./navigation";

export default async function Account() {
  const { profile } = await currentProfile();
  if (!profile) return <AccountUnavailable />;
  const copy = accountCopy(profile.locale);
  return (
    <main id="main" lang={profile.locale} dir={profile.locale === "ur" ? "rtl" : "ltr"} className="grid gap-7 py-10 sm:py-14">
      <AccountNavigation locale={profile.locale} />
      <div>
        <h1 className="text-4xl font-semibold tracking-tight">{copy.account}</h1>
        <p className="mt-2 text-muted">{copy.preferencesIntro}</p>
      </div>
      <div className="grid gap-6 md:grid-cols-[3fr_2fr]">
        <section className="account-card">
          <h2 className="mb-5 text-xl font-semibold">{copy.languageTime}</h2>
          <AccountForm operation="preferences" label={copy.savePreferences} locale={profile.locale}>
            <label className="account-label">{copy.appLanguage}
              <select className="account-input" name="locale" defaultValue={profile.locale}>
                <option value="en">English</option><option value="ur">اردو</option>
              </select>
            </label>
            <label className="account-label">{copy.outputLanguage}
              <select className="account-input" name="output" defaultValue={profile.output_language}>
                <option value="en">English</option><option value="ur">اردو</option>
              </select>
            </label>
            <label className="account-label">{copy.timezone}
              <input className="account-input" name="timezone" dir="ltr" defaultValue={profile.timezone} required maxLength={63} aria-describedby="timezone-format" />
            </label>
            <small id="timezone-format" className="text-muted">{copy.timezoneExample}</small>
          </AccountForm>
        </section>
        <section className="account-card">
          <h2 className="text-xl font-semibold">{copy.details}</h2>
          <dl className="mt-4 grid gap-2 text-sm">
            <dt className="font-semibold">{copy.accountId}</dt>
            <dd className="break-all font-mono text-muted"><bdi>{profile.id}</bdi></dd>
            <dt className="mt-2 font-semibold">{copy.created}</dt>
            <dd className="text-muted"><time dateTime={profile.created_at}>{profile.created_at.slice(0, 10)}</time></dd>
            <dt className="mt-2 font-semibold">{copy.usage}</dt>
            <dd className="text-muted">{copy.unavailableUsage}</dd>
          </dl>
        </section>
      </div>
    </main>
  );
}
