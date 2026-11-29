import Link from "next/link";

export default function FoundationNotes() {
  return (
    <main id="main" className="max-w-3xl py-16 sm:py-24">
      <p className="text-sm font-bold tracking-widest text-brand uppercase">Phase 03</p>
      <h1 className="mt-5 text-4xl font-semibold tracking-tight">Foundation notes</h1>
      <p className="mt-6 text-lg leading-8 text-muted">This is the starting interface for AI Learning Companion. It establishes routing, typography, colors and error boundaries while the product itself remains in development.</p>
      <h2 className="mt-10 text-2xl font-semibold">What comes later</h2>
      <p className="mt-4 leading-7 text-muted">Student and Professional experiences will share one account and universal dashboard. Recording, private learning materials, AI outputs, study tools and collaboration will be implemented only in their approved phases.</p>
      <h2 className="mt-10 text-2xl font-semibold">A careful approach</h2>
      <p className="mt-4 leading-7 text-muted">This public page does not collect learning materials or request microphone access. Provisioned test accounts can use private workspaces in the local development setup.</p>
      <Link href="/" className="mt-10 inline-flex min-h-12 items-center font-semibold text-brand underline underline-offset-4">Return to overview</Link>
    </main>
  );
}
