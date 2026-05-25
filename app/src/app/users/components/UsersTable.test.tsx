import { render, screen } from "@testing-library/react";
import { UsersTable } from "./UsersTable";
import type { EnrichedUser } from "@/lib/derived";

describe("UsersTable", () => {
  const users: EnrichedUser[] = [
    {
      id: 1,
      name: "Charlie",
      username: "c",
      email: "c@test.com",
      phone: "1",
      website: "c.com",
      company: { name: "comp", catchPhrase: "cp", bs: "b" },
      address: { street: "s", suite: "su", city: "ct", zipcode: "z" },
      totalPosts: 3,
      completedTodos: 1,
      pendingTodos: 2,
    },
    {
      id: 2,
      name: "Alice",
      username: "a",
      email: "a@test.com",
      phone: "2",
      website: "a.com",
      company: { name: "comp", catchPhrase: "cp", bs: "b" },
      address: { street: "s", suite: "su", city: "ct", zipcode: "z" },
      totalPosts: 1,
      completedTodos: 0,
      pendingTodos: 1,
    },
  ];

  it("filters by pending todos", () => {
    render(<UsersTable users={users} search={""} sort="name_asc" filter="has_pending" />);
    expect(screen.getByText("Charlie")).toBeInTheDocument();
    expect(screen.getByText("Alice")).toBeInTheDocument();
  });

  it("shows empty state when filter removes all rows", () => {
    render(<UsersTable users={users} search={"nonexistent"} sort="name_asc" filter="all" />);
    expect(screen.getByText(/No users match/i)).toBeInTheDocument();
  });
});

