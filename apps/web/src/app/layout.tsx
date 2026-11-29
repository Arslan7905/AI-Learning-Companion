import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Learning Companion · Foundation",
  description: "Project foundation preview. Learning and productivity features are not available yet.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <a className="skip-link" href="#main">Skip to content</a>
        <div className="mx-auto max-w-6xl px-6 sm:px-10">
          <header className="flex flex-wrap items-center justify-between gap-6 border-b border-slate-200 py-7">
            <Link href="/" aria-label="AI Learning Companion home" className="flex min-h-12 items-center gap-3 font-bold tracking-tight">
              <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-lg text-white">c.</span>
              <span>AI Learning<br className="sm:hidden" /> Companion</span>
            </Link>
            <nav aria-label="Main navigation" className="flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold text-muted">
              <Link href="/" className="flex min-h-12 items-center hover:text-brand">Overview</Link>
              <Link href="/foundation" className="flex min-h-12 items-center hover:text-brand">Foundation notes</Link>
              <Link href="/workspaces" className="flex min-h-12 items-center text-brand hover:underline">Workspaces</Link>
            </nav>
          </header>
          {children}
          <footer className="flex flex-wrap justify-between gap-4 border-t border-slate-200 py-8 text-sm text-muted">
            <p>Planned for Android and Web in English and <span lang="ur" dir="rtl">اردو</span>.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
