import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-5xl p-4">
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
        <h1 className="text-xl font-semibold text-[var(--foreground)]">Not found</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">The page you are looking for doesn’t exist.</p>
        <Link
          href="/users"
          className="mt-4 inline-flex rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Back to users
        </Link>
      </div>
    </div>
  );
}

