import Link from "next/link";
import { notFound } from "next/navigation";
import { currentProfile, type Workspace } from "@/lib/accounts";
import { AccountNavigation, AccountUnavailable } from "../../../account/navigation";
import { coursePaths, filterQuery, learningGet, validId, type Course, type Filters, type Page } from "@/lib/learning";
import { languageName, learningCopy } from "@/lib/learning-copy";
import { EntryForm } from "./form";
import { LibraryFailure, LibraryFeedback, Pages, TitleFilters } from "./shared";

const accents = { indigo: "border-s-indigo-500", emerald: "border-s-emerald-600", amber: "border-s-amber-500" };
const symbols = { book: "▤", bookmark: "◆", school: "▦" };

export default async function Courses({ params, searchParams }: {
  params: Promise<{ workspace: string }>; searchParams: Promise<Filters>;
}) {
  const { handle, profile } = await currentProfile();
  if (!profile) return <AccountUnavailable />;
  const { workspace } = await params;
  if (!validId(workspace)) notFound();
  const filters = await searchParams;
  const path = coursePaths(workspace);
  const details = await learningGet<Workspace>("/v1/workspaces/" + workspace, handle);
  const courses = await learningGet<Page<Course>>(path.api + filterQuery(filters), handle);
  const copy = learningCopy(profile.locale);
  const archive = filters.archived === "true";
  const localeProps = { lang: profile.locale, dir: profile.locale === "ur" ? "rtl" : "ltr" };
  return (
    <main id="main" {...localeProps} className="grid gap-7 py-10 sm:py-14">
      <AccountNavigation locale={profile.locale} />
      <div>
        <p className="text-sm text-muted">{copy.workspace} <bdi>{details?.name ?? "—"}</bdi></p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">{copy.courses}</h1>
        <Link href="/workspaces" className="mt-3 inline-block text-brand underline">{copy.select}</Link>
      </div>
      <LibraryFeedback locale={profile.locale} value={filters.saved} />
      {!courses || !details ? <LibraryFailure locale={profile.locale} path={path.base} /> : (
        <div className="grid items-start gap-8 lg:grid-cols-[3fr_2fr]">
          <section className="grid gap-4" aria-label={copy.coursesSection}>
            <nav className="flex flex-wrap gap-5 text-sm font-semibold">
              <Link aria-current={!archive ? "page" : undefined} className="text-brand underline" href={path.base}>{copy.active}</Link>
              <Link aria-current={archive ? "page" : undefined} className="text-brand underline" href={path.base + "?archived=true"}>{copy.archived}</Link>
            </nav>
            <TitleFilters locale={profile.locale} current={filters} action={path.base} />
            {!courses.items.length && <p className="account-card text-muted">{filters.q ? copy.noMatches : archive ? copy.noArchived : copy.noCourses}</p>}
            {courses.items.map((course) => (
              <article key={course.id} className={"account-card grid min-w-0 gap-2 border-s-4 " + accents[course.color]}>
                <h2 className="break-words text-xl font-semibold">
                  <span aria-hidden="true" className="me-2 text-brand">{symbols[course.icon]}</span>
                  <Link className="text-brand underline" href={coursePaths(workspace, course.id).page}><bdi>{course.title}</bdi></Link>
                </h2>
                {course.description && <p dir="auto" className="break-words whitespace-pre-wrap text-sm text-muted">{course.description}</p>}
                <p className="text-sm text-muted">{course.language_tags.map(languageName).join(" · ")} · {copy.count} {course.lecture_count}</p>
              </article>
            ))}
            <Pages locale={profile.locale} path={path.base} filters={filters} next={courses.next_cursor} />
          </section>
          {!archive && workspace === profile.active_workspace_id && <section className="account-card">
            <h2 className="mb-5 text-xl font-semibold">{copy.addCourse}</h2>
            <EntryForm locale={profile.locale} operation="create-course" target={{ workspace }} />
          </section>}
        </div>
      )}
    </main>
  );
}
