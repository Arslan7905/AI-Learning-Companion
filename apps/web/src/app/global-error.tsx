"use client";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en"><body>
      <h1>The foundation preview could not be loaded</h1>
      <p>Please retry or return after restarting the local preview.</p>
      <button onClick={reset}>Try again</button>
    </body></html>
  );
}
