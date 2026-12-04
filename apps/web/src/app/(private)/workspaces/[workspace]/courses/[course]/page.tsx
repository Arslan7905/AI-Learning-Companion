import Link from "next/link";
import { notFound } from "next/navigation";
import { currentProfile } from "@/lib/accounts";
import { coursePaths, filterQuery, learningGet, validId, type Course, type Filters, type Lecture, type Page } from "@/lib/learning";
import { languageName, learningCopy } from "@/lib/learning-copy";
import { AccountNavigation, AccountUnavailable } from "../../../../account/navigation";
import { EntryForm } from "../form";
import { LibraryFailure, LibraryFeedback, Pages, TitleFilters } from "../shared";

export default async function CourseDetails({ params, searchParams }: {
  params: Promise<{ workspace: string; course: string }>; searchParams: Promise<Filters>;
}) {
  const { handle, profile } = await currentProfile();
  if (!profile) return <AccountUnavailable />;
  const { workspace, course } = await params;
  if (!validId(workspace) || !validId(course)) notFound();
  const filters = await searchParams;
  const path = coursePaths(workspace, course);
  const item = await learningGet<Course>(path.api, handle);
  const lectures = item && await learningGet<Page<Lecture>>(path.api + "/lectures" + filterQuery(filters, true), handle);
  const copy = learningCopy(profile.locale);
  const target = { workspace, course, revision: item?.revision };
  return (
    <main id="main" lang={profile.locale} dir={profile.locale === "ur" ? "rtl" : "ltr"} className="grid gap-7 py-10 sm:py-14">
      <AccountNavigation locale={profile.locale} />
      <Link className="w-fit text-brand underline" href={path.base + (item?.archived_at ? "?archived=true" : "")}>{copy.backCourses}</Link>
      {!item || !lectures ? <LibraryFailure locale={profile.locale} path={path.course} /> : <>
        <header>
          {item.archived_at && <p className="mb-2 text-sm font-semibold text-muted">{copy.archivedLabel}</p>}
          <h1 className="break-words text-4xl font-semibold tracking-tight" dir="auto">{item.title}</h1>
          {item.description && <p dir="auto" className="mt-3 break-words whitespace-pre-wrap text-muted">{item.description}</p>}
          <p className="mt-3 text-sm">{copy.language} {item.language_tags.map(languageName).join(" · ")} · {copy.count} {item.lecture_count}</p>
          <p className="mt-2 text-sm text-muted">{copy.output} {item.output_language ? languageName(item.output_language) : copy.inherited}</p>
          <a href="#lecture-list" className="account-secondary mt-4 inline-flex items-center">
            {profile.locale === "ur" ? "ریکارڈنگ کے لیے لیکچر منتخب کریں" : "Choose a lecture to record"}
          </a>
        </header>
        <LibraryFeedback locale={profile.locale} value={filters.saved} />
        <div className="grid items-start gap-8 lg:grid-cols-[3fr_2fr]">
          <section id="lecture-list" className="grid min-w-0 gap-4">
            <h2 className="text-2xl font-semibold">{copy.lectures}</h2>
            <TitleFilters locale={profile.locale} current={filters} action={path.course} lectures />
            {!lectures.items.length && <p className="account-card text-muted">{filters.q ? copy.noMatches : copy.noLectures}</p>}
            {lectures.items.map((lecture) => (
              <article key={lecture.id} className="account-card grid gap-2">
                <h3 className="break-words text-lg font-semibold">
                  <Link className="text-brand underline" href={coursePaths(workspace, course, lecture.id).page}>
                    <bdi>{lecture.display_number}. {lecture.title}</bdi>
                  </Link>
                  <Link className="ms-4 text-sm text-brand underline" href={coursePaths(workspace, course, lecture.id).page + "#recordings"}>
                    {profile.locale === "ur" ? "ریکارڈنگز" : "Recordings"}
                  </Link>
                </h3>
                <p className="text-sm text-muted">{lecture.effective_language_tags.map(languageName).join(" · ")}
                  {lecture.lecture_date && <> · <time dateTime={lecture.lecture_date} dir="ltr">{lecture.lecture_date}</time></>}</p>
                {lecture.duplicate_number && <p className="text-sm text-amber-900">{copy.duplicate}</p>}
              </article>
            ))}
            <Pages locale={profile.locale} path={path.course} filters={filters} next={lectures.next_cursor} lectures />
          </section>
          <div className="grid gap-4">
            <section className="account-card">
              <h2 className="mb-5 text-xl font-semibold">{copy.addLecture}</h2>
              <EntryForm locale={profile.locale} operation="create-lecture" target={{ workspace, course }} />
            </section>
            <details className="account-card">
              <summary className="cursor-pointer font-semibold text-brand">{copy.editCourse}</summary>
              <div className="mt-5"><EntryForm key={item.revision} locale={profile.locale} operation="edit-course" target={target} item={item} /></div>
            </details>
            <details className="account-card">
              <summary className="cursor-pointer font-semibold text-red-800">{copy.removeCourse}</summary>
              <div className="mt-5"><EntryForm key={item.revision} locale={profile.locale} operation="delete-course" target={target} count={item.lecture_count} /></div>
            </details>
          </div>
        </div>
      </>}
    </main>
  );
}
