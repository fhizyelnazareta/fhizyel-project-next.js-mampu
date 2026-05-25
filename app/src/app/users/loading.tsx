export default function UsersLoading() {
  return (
    <div className="mx-auto w-full max-w-5xl p-4">
      <div className="mb-4 h-8 w-56 animate-pulse rounded bg-zinc-200" />
      <div className="space-y-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-12 animate-pulse rounded bg-zinc-100" />
        ))}
      </div>
    </div>
  );
}

