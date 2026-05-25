import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPosts, getTodos, getUserById } from "@/lib/api";
import { toDisplayAddress } from "@/lib/format";

type Props = {
  params: Promise<{ id: string }>;
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

function parseId(raw: string) {
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0 || !Number.isInteger(n)) return null;
  return n;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const userId = parseId((await params).id);
  if (!userId) {
    return {
      title: "User not found",
    };
  }

  try {
    const user = await getUserById(userId);
    return {
      title: `${user.name} (${user.username})`,
      description: `User details for ${user.name}`,
    };
  } catch {
    return { title: "User not found" };
  }
}

export default async function UserDetailsPage({ params, searchParams }: Props) {
  const userId = parseId((await params).id);
  if (!userId) {
    notFound();
  }

  // Preserve list query state when clicking back
  const q = new URLSearchParams();
  const allowedKeys = ["q", "sort", "filter"];
  const sp = searchParams ? await searchParams : undefined;
  for (const key of allowedKeys) {
    const v = sp?.[key];
    if (typeof v === "string") q.set(key, v);
  }
  const backHref = `/users${q.toString() ? `?${q.toString()}` : ""}`;

  const [user, posts, todos] = await Promise.all([
    getUserById(userId),
    getPosts(),
    getTodos(),
  ]);

  const userPosts = posts.filter((p) => p.userId === userId).slice(0, 10);
  const userTodos = todos.filter((t) => t.userId === userId);
  const completedTodos = userTodos.filter((t) => t.completed).length;
  const pendingTodos = userTodos.length - completedTodos;

  return (
    <div className="mx-auto w-full max-w-5xl p-4">
      <div className="flex items-center gap-3">
        <Link
          href={backHref}
          className="rounded-md border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-2 text-sm font-medium text-[color:var(--foreground)] hover:bg-[color:var(--surface-2)] focus:outline-none focus:ring-2 focus:ring-[color:var(--primary)]"
        >
          ← Back to list
        </Link>
        <div className="hidden sm:block">
          <p className="text-sm text-[color:var(--muted)]">User activity</p>
          <p className="text-xs text-[color:var(--muted)]/80">Posts & todos signals</p>
        </div>

      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <section className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 md:col-span-1">
          <h1 className="text-xl font-semibold text-[color:var(--foreground)]">{user.name}</h1>
          <p className="mt-1 text-sm text-[color:var(--muted)]">@{user.username}</p>


          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-xs font-medium text-[color:var(--foreground)]/80">Email</dt>
              <dd className="text-[color:var(--foreground)]">{user.email}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[color:var(--foreground)]/80">Phone</dt>
              <dd className="text-[color:var(--foreground)]">{user.phone}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[color:var(--foreground)]/80">Website</dt>
              <dd className="break-all text-[color:var(--foreground)]">{user.website}</dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[color:var(--foreground)]/80">Company</dt>
              <dd className="text-[color:var(--foreground)]">
                <div className="font-medium">{user.company.name}</div>
                <div className="mt-0.5 text-xs text-[color:var(--muted)]">{user.company.catchPhrase}</div>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-[color:var(--foreground)]/80">Address</dt>
              <dd className="text-[color:var(--foreground)]">{toDisplayAddress(user.address)}</dd>
            </div>
          </dl>
        </section>

        <section className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 md:col-span-2">
          <h2 className="text-base font-semibold text-[color:var(--foreground)]">Todos overview</h2>
          <p className="mt-1 text-sm text-[color:var(--muted)]">{pendingTodos} pending / {completedTodos} completed</p>

          {userTodos.length === 0 ? (
            <div className="mt-4 text-sm text-[color:var(--muted)]">No todos found.</div>
          ) : (
            <div className="mt-4 flex flex-wrap gap-2">
              {userTodos.slice(0, 8).map((t) => (
                <span
                  key={t.id}
                  className={
                    t.completed
                      ? "rounded-full border border-[color:var(--success-weak)] bg-[color:var(--success-weak)]/0 px-2.5 py-1 text-xs font-medium text-[color:var(--success)]"
                      : "rounded-full border border-[color:var(--danger-weak)] bg-[color:var(--danger-weak)]/0 px-2.5 py-1 text-xs font-medium text-[color:var(--danger)]"
                  }
                  title={t.title}
                >
                  {t.completed ? "✓" : "•"} {t.title.length > 26 ? t.title.slice(0, 26) + "…" : t.title}
                </span>
              ))}
              {userTodos.length > 8 ? (
                <span className="rounded-full border border-[color:var(--border)] bg-[color:var(--surface-2)] px-2.5 py-1 text-xs font-medium text-[color:var(--muted)]">
                  +{userTodos.length - 8} more
                </span>
              ) : null}
            </div>
          )}
        </section>
      </div>

      <section className="mt-4 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
        <h2 className="text-base font-semibold text-[color:var(--foreground)]">Recent posts</h2>
        <p className="mt-1 text-sm text-[color:var(--muted)]">Showing up to 10 posts for this user.</p>

        {userPosts.length === 0 ? (
          <div className="mt-4 text-sm text-[color:var(--muted)]">No posts found.</div>
        ) : (
          <div className="mt-4 space-y-4">
            {userPosts.map((p) => (
              <article key={p.id} className="rounded-lg border border-[color:var(--border)] bg-[color:var(--surface-2)] p-4">
                <h3 className="text-sm font-semibold text-[color:var(--foreground)]">{p.title}</h3>
                <p className="mt-2 line-clamp-4 text-sm text-[color:var(--muted)]">{p.body}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

