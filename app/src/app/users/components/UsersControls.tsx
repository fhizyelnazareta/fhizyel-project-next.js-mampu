"use client";

import { useMemo, useState } from "react";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import type { EnrichedUser } from "@/lib/derived";

export type UsersSortKey = "name_asc" | "pending_desc";
export type UsersFilterKey = "all" | "has_pending" | "no_completed";

export function UsersControls({
  initialSearch,
  initialSort,
  initialFilter,
  users,
  onChange,
}: {
  initialSearch: string;
  initialSort: UsersSortKey;
  initialFilter: UsersFilterKey;
  users: EnrichedUser[];
  onChange: (next: {
    search: string;
    sort: UsersSortKey;
    filter: UsersFilterKey;
  }) => void;
}) {
  const [search, setSearch] = useState(initialSearch);
  const debouncedSearch = useDebouncedValue(search, 200);
  const [sort, setSort] = useState<UsersSortKey>(initialSort);
  const [filter, setFilter] = useState<UsersFilterKey>(initialFilter);

  const availableDomains = useMemo(() => {
    // placeholder for potential future filter expansion
    return users.length;
  }, [users.length]);

  void availableDomains;

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-2 sm:w-1/2">

        <label className="text-sm font-medium text-[color:var(--foreground)]" htmlFor="search">
          Search
        </label>
        <input
          id="search"
          className="h-10 w-full rounded-md border border-[color:var(--border)] bg-[color:var(--surface)] px-3 text-sm outline-none focus:ring-2 focus:ring-[color:var(--primary)]"
          placeholder="Name or email"
          value={search}
          onChange={(e) => {
            const v = e.target.value;
            setSearch(v);
            onChange({ search: v, sort, filter });
          }}
        />

        {/* debounced value is used to avoid frequent updates; state is still immediate */}
        <div className="sr-only" aria-live="polite">
          {debouncedSearch}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:w-1/2 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-[color:var(--foreground)]" htmlFor="sort">
            Sort
          </label>
          <select
            id="sort"
            className="mt-1 h-10 w-full rounded-md border border-[color:var(--border)] bg-[color:var(--surface)] px-3 text-sm outline-none focus:ring-2 focus:ring-[color:var(--primary)]"
            value={sort}
            onChange={(e) => {
              const nextSort = e.target.value as UsersSortKey;
              setSort(nextSort);
              onChange({ search, sort: nextSort, filter });
            }}
          >

            <option value="name_asc">Name (A → Z)</option>
            <option value="pending_desc">Most pending todos</option>
          </select>
        </div>

        <div>
          <label className="text-sm font-medium text-[color:var(--foreground)]" htmlFor="filter">
            Filter
          </label>
          <select
            id="filter"
            className="mt-1 h-10 w-full rounded-md border border-[color:var(--border)] bg-[color:var(--surface)] px-3 text-sm outline-none focus:ring-2 focus:ring-[color:var(--primary)]"
            value={filter}
            onChange={(e) => {
              const nextFilter = e.target.value as UsersFilterKey;
              setFilter(nextFilter);
              onChange({ search, sort, filter: nextFilter });
            }}
          >

            <option value="all">All users</option>
            <option value="has_pending">Has pending todos</option>
            <option value="no_completed">No completed todos</option>
          </select>
        </div>
      </div>
    </div>
  );
}

