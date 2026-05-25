import type { Metadata } from "next";

import type { UsersFilterKey, UsersSortKey } from "./components/UsersControls";
import UsersClient from "./users.client";

import { enrichUsers } from "@/lib/derived";

import { getPosts, getTodos, getUsers } from "@/lib/api";


export const metadata: Metadata = {
  title: "Users",
  description: "List of users with activity signals from posts and todos",
};

type SearchParams = {
  q?: string;
  sort?: UsersSortKey;
  filter?: UsersFilterKey;
};

function normalizeParams(params: SearchParams) {
  const search = (params.q ?? "").toString();
  const sort = (params.sort ?? "name_asc") as UsersSortKey;
  const filter = (params.filter ?? "all") as UsersFilterKey;

  const allowedSort: UsersSortKey[] = ["name_asc", "pending_desc"];
  const allowedFilter: UsersFilterKey[] = ["all", "has_pending", "no_completed"];

  return {
    search,
    sort: allowedSort.includes(sort) ? sort : "name_asc",
    filter: allowedFilter.includes(filter) ? filter : "all",
  };
}

export default async function UsersPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { search, sort, filter } = normalizeParams(searchParams);

  // Server component: fetch + enrich (fast initial render)
  const [users, posts, todos] = await Promise.all([getUsers(), getPosts(), getTodos()]);
  const enriched = enrichUsers(users, posts, todos);

  const qs = new URLSearchParams();
  if (search) qs.set("q", search);
  if (sort) qs.set("sort", sort);
  if (filter) qs.set("filter", filter);

  return <UsersClient initial={{ search, sort, filter }} users={enriched} />;
}


