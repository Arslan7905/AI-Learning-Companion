"use client";

export default function PageError({ reset }: { reset: () => void }) {
  return (
    <main id="main" className="py-20">
      <h1 className="text-3xl font-semibold">This page could not be loaded</h1>
      <p className="mt-4 text-muted">You can retry. No learning material was submitted by this preview.</p>
      <button onClick={reset} className="mt-6 min-h-12 rounded-xl bg-brand px-6 text-white">Try again</button>
    </main>
  );
}
