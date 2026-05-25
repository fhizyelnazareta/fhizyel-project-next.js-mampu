import type { JsonPlaceholderPost, JsonPlaceholderTodo, JsonPlaceholderUser } from "@/lib/api";

export type EnrichedUser = JsonPlaceholderUser & {
  totalPosts: number;
  completedTodos: number;
  pendingTodos: number;
};

export function enrichUsers(
  users: JsonPlaceholderUser[],
  posts: JsonPlaceholderPost[],
  todos: JsonPlaceholderTodo[],
): EnrichedUser[] {
  const postsByUser = new Map<number, JsonPlaceholderPost[]>();
  for (const p of posts) {
    const arr = postsByUser.get(p.userId) ?? [];
    arr.push(p);
    postsByUser.set(p.userId, arr);
  }

  const todosByUser = new Map<number, JsonPlaceholderTodo[]>();
  for (const t of todos) {
    const arr = todosByUser.get(t.userId) ?? [];
    arr.push(t);
    todosByUser.set(t.userId, arr);
  }

  return users.map((u) => {
    const userPosts = postsByUser.get(u.id) ?? [];
    const userTodos = todosByUser.get(u.id) ?? [];
    const completedTodos = userTodos.filter((t) => t.completed).length;
    const pendingTodos = userTodos.length - completedTodos;

    return {
      ...u,
      totalPosts: userPosts.length,
      completedTodos,
      pendingTodos,
    };
  });
}

