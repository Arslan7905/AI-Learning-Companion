import Link from "next/link";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { currentProfile, sessionChangeCookie } from "@/lib/accounts";
import { coursePaths, learningGet, validId, type Course, type Filters, type Lecture } from "@/lib/learning";
import { languageName, learningCopy } from "@/lib/learning-copy";
import { AccountNavigation, AccountUnavailable } from "../../../../../../account/navigation";
import { EntryForm } from "../../../form";
import { LibraryFailure, LibraryFeedback } from "../../../shared";
import { Recorder } from "./recorder";

export default async function LectureDetails({ params, searchParams }: {
  params: Promise<{ workspace: string; course: string; lecture: string }>; searchParams: Promise<Filters>;
}) {
  const { handle, profile } = await currentProfile();
  if (!profile) return <AccountUnavailable />;
  const { workspace, course, lecture } = await params;
  if (![workspace, course, lecture].every(validId)) notFound();
  const path = coursePaths(workspace, course, lecture);
  const parent = await learningGet<Course>(coursePaths(workspace, course).api, handle);
  const item = parent && await learningGet<Lecture>(path.api, handle);
  const copy = learningCopy(profile.locale);
  const target = { workspace, course, lecture, revision: item?.revision };
  const { saved } = await searchParams;
  const sessionChange = (await cookies()).get(sessionChangeCookie)?.value ?? "";
  return (
    <main id="main" lang={profile.locale} dir={profile.locale === "ur" ? "rtl" : "ltr"} className="grid gap-7 py-10 sm:py-14">
      <AccountNavigation locale={profile.locale} />
      <Link className="w-fit text-brand underline" href={path.course}>{copy.backCourse}</Link>
      {!item || !parent ? <LibraryFailure locale={profile.locale} path={path.page} /> : <>
        <header>
          <p className="mb-2 text-sm text-muted">{copy.course} <bdi>{parent.title}</bdi></p>
          <h1 className="break-words text-4xl font-semibold tracking-tight" dir="auto">{item.title}</h1>
          {item.description && <p dir="auto" className="mt-3 break-words whitespace-pre-wrap text-muted">{item.description}</p>}
        </header>
        <LibraryFeedback locale={profile.locale} value={saved} />
        <div className="grid items-start gap-6 md:grid-cols-2">
          <section className="account-card grid gap-3">
            <p>{copy.number} {item.display_number}</p>
            <p>{item.lecture_date ? <time dateTime={item.lecture_date} dir="ltr">{item.lecture_date}</time> : copy.noDate}</p>
            <p>{copy.languages} {item.effective_language_tags.map(languageName).join(" · ")}</p>
            <p>{copy.output} {languageName(item.effective_output_language)}</p>
            {item.duplicate_number && <p className="text-sm text-amber-900">{copy.duplicate}</p>}
          </section>
          <div className="grid gap-4">
            <details className="account-card">
              <summary className="cursor-pointer font-semibold text-brand">{copy.editLecture}</summary>
              <div className="mt-5"><EntryForm key={item.revision} locale={profile.locale} operation="edit-lecture" target={target} item={item} /></div>
            </details>
            <details className="account-card">
              <summary className="cursor-pointer font-semibold text-red-800">{copy.removeLecture}</summary>
              <div className="mt-5"><EntryForm key={item.revision} locale={profile.locale} operation="delete-lecture" target={target} /></div>
            </details>
          </div>
        </div>
      </>}
      {item && parent && <Recorder key={profile.id + ":" + lecture + ":" + sessionChange} locale={profile.locale}
        lectureTitle={item.title} target={{ account: profile.id, workspace, course, lecture }} sessionChange={sessionChange} />}
    </main>
  );
}
