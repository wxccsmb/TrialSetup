import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-lg px-6 py-16">
      <h1 className="text-3xl font-semibold text-navy">Page not found</h1>
      <p className="mt-3 text-muted">That trial step is not in this portal.</p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-12 items-center rounded-lg bg-teal px-4 font-semibold text-white"
      >
        Back to dashboard
      </Link>
    </main>
  );
}
