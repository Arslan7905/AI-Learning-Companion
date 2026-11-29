import Link from "next/link";
import { parsePublicEnvironment } from "@/lib/environment";

const components = [
  { title: "Web", description: "Responsive overview and foundation notes.", accent: "border-t-indigo-300" },
  { title: "Android", description: "Native Kotlin and Compose application.", accent: "border-t-emerald-300" },
  { title: "Backend", description: "FastAPI foundation with health and database readiness checks.", accent: "border-t-amber-300" },
];

export default function Home() {
  const environment = parsePublicEnvironment(process.env.NEXT_PUBLIC_APP_ENV);
  return (
    <main id="main" className="pb-16 pt-14 sm:pt-20">
      <div className="mb-9 flex flex-wrap items-center gap-3 text-xs font-bold tracking-widest text-brand uppercase">
        <span>Foundation preview · {environment}</span>
      </div>
      <section aria-labelledby="intro" className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div>
          <h1 id="intro" className="max-w-2xl text-5xl leading-[1.1] font-semibold tracking-tight sm:text-6xl">
            AI Learning <span className="text-brand">Companion</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
            A companion for capturing lectures and meetings, making sense of the material and returning to it later.
          </p>
          <Link href="/foundation" className="mt-8 inline-flex min-h-12 items-center gap-4 rounded-xl bg-brand px-6 py-3 font-semibold text-white hover:bg-indigo-800">
            Read foundation notes <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <aside aria-label="Scope of this preview" className="self-center rounded-3xl border border-indigo-100 bg-gradient-to-br from-white to-indigo-50 p-8">
          <h2 className="font-semibold">What’s available</h2>
          <div className="mt-4">
            <p className="mt-2 text-sm leading-6 text-muted">Provisioned test accounts can sign in and manage private workspaces. Public browsing requires no account.</p>
          </div>
          <p lang="ur" dir="rtl" className="mt-6 border-t border-indigo-100 pt-4 text-lg leading-loose">یہ منصوبے کا ابتدائی نمونہ ہے۔</p>
        </aside>
      </section>
      <section aria-labelledby="components" className="mt-20">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 id="components" className="text-2xl font-semibold tracking-tight">Project components</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {components.map((component) => (
            <article key={component.title} className={`rounded-2xl border border-t-4 border-slate-200 bg-white p-7 ${component.accent}`}>
              <h3 className="text-xl font-semibold">{component.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{component.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
