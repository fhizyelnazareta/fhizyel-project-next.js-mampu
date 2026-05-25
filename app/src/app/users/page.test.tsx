import { enrichUsers } from "@/lib/derived";
import type { JsonPlaceholderPost, JsonPlaceholderTodo, JsonPlaceholderUser } from "@/lib/api";

describe("enrichUsers", () => {
  it("computes total posts and todo completion signals", () => {
    const users: JsonPlaceholderUser[] = [
      {
        id: 1,
        name: "A",
        username: "a",
        email: "a@test.com",
        phone: "1",
        website: "site.com",
        company: { name: "c", catchPhrase: "cp", bs: "b" },
        address: { street: "s", suite: "su", city: "c", zipcode: "z" },
      },
    ];

    const posts: JsonPlaceholderPost[] = [
      { userId: 1, id: 1, title: "t", body: "b" },
      { userId: 1, id: 2, title: "t2", body: "b2" },
    ];

    const todos: JsonPlaceholderTodo[] = [
      { userId: 1, id: 1, title: "td1", completed: true },
      { userId: 1, id: 2, title: "td2", completed: false },
      { userId: 1, id: 3, title: "td3", completed: false },
    ];

    const enriched = enrichUsers(users, posts, todos);
    expect(enriched).toHaveLength(1);
    expect(enriched[0].totalPosts).toBe(2);
    expect(enriched[0].completedTodos).toBe(1);
    expect(enriched[0].pendingTodos).toBe(2);
  });
});

