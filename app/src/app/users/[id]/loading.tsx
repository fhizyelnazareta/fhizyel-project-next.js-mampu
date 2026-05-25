export default function UserDetailsLoading() {
  return (
    <div className="mx-auto w-full max-w-5xl p-4">
      <div className="h-10 w-56 animate-pulse rounded bg-zinc-200" />
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="h-64 animate-pulse rounded-xl border bg-white" />
        <div className="h-64 animate-pulse rounded-xl border bg-white md:col-span-2" />
      </div>
      <div className="mt-4 h-48 animate-pulse rounded-xl border bg-white" />
    </div>
  );
}

