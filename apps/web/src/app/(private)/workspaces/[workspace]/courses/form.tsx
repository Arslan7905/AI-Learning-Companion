"use client";

import { startTransition, useActionState, useRef } from "react";
import { languageName, learningCopy } from "@/lib/learning-copy";
import type { Course, Language, Lecture } from "@/lib/learning";
import { changeEntry, type Feedback, type Operation, type Target } from "./actions";

const colors = ["indigo", "emerald", "amber"] as const;
const icons = ["book", "bookmark", "school"] as const;
const languages = ["en", "ur"] as const;

export function EntryForm({ locale, operation, target, item, count }: {
  locale: Language; operation: Operation; target: Target; item?: Course | Lecture; count?: number;
}) {
  const copy = learningCopy(locale);
  const [feedback, action, pending] = useActionState(changeEntry.bind(null, operation, target), null as Feedback);
  const request = useRef<{ fields: string; key: string } | null>(null);
  const lecture = operation.endsWith("lecture");
  const creating = operation.startsWith("create");
  const deleting = operation.startsWith("delete");
  const courseData = item && "icon" in item ? item : undefined;
  const lectureData = item && "display_number" in item ? item : undefined;
  const submit = deleting ? copy.confirmDelete :
    creating ? (lecture ? copy.addLecture : copy.addCourse) : copy.save;
  return (
    <form action={action} className="grid gap-4" aria-busy={pending} onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      if (creating) {
        const fields = JSON.stringify([...data.entries()]);
        if (request.current?.fields !== fields) request.current = { fields, key: crypto.randomUUID() };
        data.set("creationKey", request.current.key);
      }
      startTransition(() => action(data));
    }}>
      {deleting ? <>
        <p>{lecture ? copy.removeLectureBody : copy.removeCourseBody}</p>
        {!lecture && <p>{copy.count} <strong>{count}</strong></p>}
        <p className="text-sm text-muted">{copy.recovery}</p>
        <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" name="confirm" value="yes" required /> {copy.confirm}
        </label>
      </> : <>
        <label className="account-label">{copy.title}
          <input className="account-input" name="title" defaultValue={item?.title} required maxLength={120} dir="auto" />
        </label>
        <label className="account-label">{copy.description}
          <textarea className="account-input" name="description" defaultValue={item?.description} maxLength={2000} rows={3} dir="auto" />
        </label>
        {lecture && <div className="grid gap-4 sm:grid-cols-2">
          <label className="account-label">{copy.number}
            <input className="account-input" type="number" name="number" min={1} max={99999} defaultValue={lectureData?.display_number ?? 1} required />
          </label>
          <label className="account-label">{copy.date}
            <input className="account-input" type="date" name="date" defaultValue={lectureData?.lecture_date ?? ""} />
          </label>
        </div>}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="account-label">{lecture ? copy.languages : copy.preferred}
            <select className="account-input" name="preferred" defaultValue={item?.language_tags[0] ?? ""} required={!lecture}>
              <option value="">{lecture ? copy.inheritCourse : copy.optional}</option>
              {languages.map((lang) => <option key={lang} value={lang}>{languageName(lang)}</option>)}
            </select>
          </label>
          <label className="account-label">{lecture ? copy.extraLecture : copy.extra}
            <select className="account-input" name="extra" defaultValue={item?.language_tags[1] ?? ""}>
              <option value="">{copy.optional}</option>
              {languages.map((lang) => <option key={lang} value={lang}>{languageName(lang)}</option>)}
            </select>
          </label>
        </div>
        <label className="account-label">{copy.output}
          <select className="account-input" name="output" defaultValue={item?.output_language ?? ""}>
            <option value="">{copy.inherited}</option>
            {languages.map((lang) => <option key={lang} value={lang}>{languageName(lang)}</option>)}
          </select>
        </label>
        {!lecture && <div className="grid gap-4 sm:grid-cols-2">
          <label className="account-label">{copy.icon}
            <select className="account-input" name="icon" defaultValue={courseData?.icon ?? "book"}>
              {icons.map((icon) => <option key={icon} value={icon}>{copy[icon]}</option>)}
            </select>
          </label>
          <label className="account-label">{copy.color}
            <select className="account-input" name="color" defaultValue={courseData?.color ?? "indigo"}>
              {colors.map((color) => <option key={color} value={color}>{copy[color]}</option>)}
            </select>
          </label>
        </div>}
        {courseData && <label className="flex items-center gap-3 text-sm">
          <input type="checkbox" name="archived" value="true" defaultChecked={Boolean(courseData.archived_at)} />
          {copy.archive}
        </label>}
      </>}
      <button className={deleting ? "min-h-11 w-fit rounded-lg bg-red-700 px-4 text-sm font-semibold text-white disabled:opacity-60" : "account-button"} disabled={pending}>
        {pending ? copy.saving : submit}
      </button>
      {feedback && <p role="alert" className="text-sm text-red-800">{copy[feedback]}</p>}
    </form>
  );
}
