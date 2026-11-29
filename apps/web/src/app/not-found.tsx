import Link from "next/link";

export default function NotFound() {
  return <main id="main" className="py-20"><h1 className="text-3xl font-semibold">Page not found</h1><Link href="/" className="mt-6 inline-flex min-h-12 items-center font-semibold text-brand underline">Return to overview</Link></main>;
}
