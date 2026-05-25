"use client";

import Link from "next/link";
import { useMemo } from "react";
import type { EnrichedUser } from "@/lib/derived";
import type { UsersFilterKey, UsersSortKey } from "./UsersControls";

export function UsersTable({
  users,
  search,
  sort,
  filter,
}: {
  users: EnrichedUser[];
  search: string;
  sort: UsersSortKey;
  filter: UsersFilterKey;
}) {
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    let out = users.filter((u) => {
      if (filter === "has_pending") return u.pendingTodos > 0;
      if (filter === "no_completed") return u.completedTodos === 0;
      return true;
    });

    if (q) {
      out = out.filter((u) => {
        const name = u.name.toLowerCase();
        const email = u.email.toLowerCase();
        return name.includes(q) || email.includes(q);
      });
    }

    if (sort === "name_asc") {
      out = [...out].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "pending_desc") {
      out = [...out].sort((a, b) => b.pendingTodos - a.pendingTodos || a.name.localeCompare(b.name));
    }

    return out;
  }, [users, search, sort, filter]);

  if (filtered.length === 0) {
    return (
      <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 text-center">
        <p className="text-sm font-medium text-[color:var(--foreground)]">No users match your search/filter.</p>
        <p className="mt-1 text-sm text-[color:var(--muted)]">Try clearing the filters or changing the sort.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] shadow-sm">
      <div className="overflow-x-auto">
        <table className="min-w-[720px] w-full border-separate border-spacing-0">
          <thead className="bg-[color:var(--surface-2)]">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[color:var(--muted)]">Name</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[color:var(--muted)]">Email</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-[color:var(--muted)]">Website</th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-[color:var(--muted)]">Posts</th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-[color:var(--muted)]">Pending</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((u) => (
              <tr key={u.id} className="border-t border-[color:var(--border)] last:border-b hover:bg-[color:var(--surface-2)]">
                <td className="px-4 py-3">
                  <Link
                    href={`/users/${u.id}`}
                    className="text-sm font-medium text-[color:var(--foreground)] underline-offset-2 hover:underline focus:outline-none focus:ring-2 focus:ring-[color:var(--primary)] rounded"
                  >
                    {u.name}
                  </Link>
                </td>
                <td className="px-4 py-3 text-sm text-[color:var(--muted)]">{u.email}</td>
                <td className="px-4 py-3 text-sm text-[color:var(--muted)]">{u.website}</td>
                <td className="px-4 py-3 text-right text-sm font-medium text-[color:var(--foreground)]">{u.totalPosts}</td>
                <td className="px-4 py-3 text-right text-sm">
                  <span
                    className={
                      u.pendingTodos > 0
                        ? "font-semibold text-[color:var(--danger)]"
                        : "font-semibold text-[color:var(--success)]"
                    }
                  >
                    {u.pendingTodos}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

}

export function UsersCards({
  users,
  search,
  sort,
  filter,
}: {
  users: EnrichedUser[];
  search: string;
  sort: UsersSortKey;
  filter: UsersFilterKey;
}) {
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    let out = users.filter((u) => {
      if (filter === "has_pending") return u.pendingTodos > 0;
      if (filter === "no_completed") return u.completedTodos === 0;
      return true;
    });

    if (q) {
      out = out.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
    }

    if (sort === "name_asc") {
      out = [...out].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "pending_desc") {
      out = [...out].sort((a, b) => b.pendingTodos - a.pendingTodos || a.name.localeCompare(b.name));
    }

    return out;
  }, [users, search, sort, filter]);

  if (filtered.length === 0) {
    return (
      <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 text-center">
        <p className="text-sm font-medium text-[color:var(--foreground)]">No users match your search/filter.</p>
        <p className="mt-1 text-sm text-[color:var(--muted)]">Try clearing the filters or changing the sort.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-3 md:hidden">
      {filtered.map((u) => (
        <Link
          key={u.id}
          href={`/users/${u.id}`}
          className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 shadow-sm transition-colors hover:bg-[color:var(--surface-2)] focus:outline-none focus:ring-2 focus:ring-[color:var(--primary)]"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-[color:var(--foreground)]">{u.name}</p>
              <p className="mt-1 text-xs text-[color:var(--muted)]">{u.email}</p>
              <p className="mt-1 text-xs text-[color:var(--muted)]">{u.website}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-medium text-[color:var(--muted)]">Posts</p>
              <p className="text-sm font-semibold text-[color:var(--foreground)]">{u.totalPosts}</p>
            </div>
          </div>
            <div className="mt-3 flex items-center justify-between">
            <span className="text-xs text-[color:var(--muted)]">Pending todos</span>
            <span className={u.pendingTodos > 0 ? "text-xs font-bold text-[color:var(--danger)]" : "text-xs font-bold text-[color:var(--success)]"}>
              {u.pendingTodos}
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

