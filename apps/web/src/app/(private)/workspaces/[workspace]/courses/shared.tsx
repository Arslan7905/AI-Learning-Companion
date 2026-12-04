import Link from "next/link";
import { learningCopy } from "@/lib/learning-copy";
import type { Filters, Language } from "@/lib/learning";
import { filterQuery } from "@/lib/learning";

export function LibraryFeedback({ locale, value }: { locale: Language; value?: string }) {
  const copy = learningCopy(locale);
  if (value !== "yes" && value !== "deleted") return null;
  return <p role="status" className="text-emerald-800">{value === "yes" ? copy.saved : copy.deleted}</p>;
}

export function LibraryFailure({ locale, path }: { locale: Language; path: string }) {
  const copy = learningCopy(locale);
  return <p role="alert" className="account-card">{copy.error} <Link href={path} className="text-brand underline">{copy.retry}</Link></p>;
}

export function TitleFilters({ locale, current, action, lectures = false }: {
  locale: Language; current: Filters; action: string; lectures?: boolean;
}) {
  const copy = learningCopy(locale);
  return (
    <form action={action} className="flex flex-wrap items-end gap-3">
      <label className="account-label">{copy.search}
        <input className="account-input" name="q" type="search" maxLength={120} defaultValue={current.q} />
      </label>
      {!lectures && <label className="account-label">{copy.sort}
        <select className="account-input" name="sort" defaultValue={current.sort === "recent" ? "recent" : "title"}>
          <option value="title">{copy.alphabetical}</option>
          <option value="recent">{copy.recent}</option>
        </select>
      </label>}
      {!lectures && current.archived === "true" && <input type="hidden" name="archived" value="true" />}
      <button className="account-secondary">{copy.find}</button>
    </form>
  );
}

export function Pages({ locale, path, filters, next, lectures = false }: {
  locale: Language; path: string; filters: Filters; next: string | null; lectures?: boolean;
}) {
  const copy = learningCopy(locale);
  return (
    <div className="flex flex-wrap gap-4">
      {filters.cursor && <Link className="text-brand underline" href={path + filterQuery({ ...filters, cursor: undefined }, lectures)}>{copy.first}</Link>}
      {next && <Link className="text-brand underline" href={path + filterQuery({ ...filters, cursor: next }, lectures)}>{copy.next}</Link>}
    </div>
  );
}
