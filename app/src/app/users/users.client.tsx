"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { UsersControls, type UsersFilterKey, type UsersSortKey } from "./components/UsersControls";
import { UsersTable, UsersCards } from "./components/UsersTable";
import type { EnrichedUser } from "@/lib/derived";

function qsFrom(search: string, sort: UsersSortKey, filter: UsersFilterKey) {
  const params = new URLSearchParams();
  if (search) params.set("q", search);
  if (sort) params.set("sort", sort);
  if (filter) params.set("filter", filter);
  const s = params.toString();
  return `/users${s ? `?${s}` : ""}`;
}

export default function UsersClient({

  initial,
  users,
}: {
  initial: { search: string; sort: UsersSortKey; filter: UsersFilterKey };
  users: EnrichedUser[];
}) {
  const router = useRouter();

  const [search, setSearch] = useState(initial.search);
  const [sort, setSort] = useState<UsersSortKey>(initial.sort);
  const [filter, setFilter] = useState<UsersFilterKey>(initial.filter);

  const qs = useMemo(() => {
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    if (sort) params.set("sort", sort);
    if (filter) params.set("filter", filter);
    const s = params.toString();
    return s ? `?${s}` : "";
  }, [search, sort, filter]);

  return (
    <div className="mx-auto w-full max-w-5xl p-4">
      <div className="mb-4">
        <h1 className="text-2xl font-semibold text-[color:var(--foreground)]">Users</h1>
        <p className="mt-1 text-sm text-[color:var(--muted)]">Activity enriched from posts & todos.</p>
      </div>

      <UsersControls
        initialSearch={initial.search}
        initialSort={initial.sort}
        initialFilter={initial.filter}
        users={users}
        onChange={(next) => {
          setSearch(next.search);
          setSort(next.sort);
          setFilter(next.filter);
          // Update URL so back navigation preserves state
router.replace(qsFrom(next.search, next.sort, next.filter));
        }}
      />

      <div className="mt-4 hidden md:block">
        <UsersTable users={users} search={search} sort={sort} filter={filter} />
      </div>
      <div className="mt-4 md:hidden">
        <UsersCards users={users} search={search} sort={sort} filter={filter} />
      </div>

      <div className="sr-only">Current query: {qs}</div>
    </div>
  );
}

