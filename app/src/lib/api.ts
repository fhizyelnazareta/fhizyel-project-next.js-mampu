export const API_BASE_URL = "https://jsonplaceholder.typicode.com";

export type JsonPlaceholderUser = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
};

export type JsonPlaceholderPost = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export type JsonPlaceholderTodo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      Accept: "application/json",
      ...(init?.headers ?? {}),
    },
  });

  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  }

  return (await res.json()) as T;
}

export async function getUsers(): Promise<JsonPlaceholderUser[]> {
  return fetchJson<JsonPlaceholderUser[]>(`${API_BASE_URL}/users`, {
    // keep fresh; can tune later
    // Next.js fetch options are supported in Server Components, but we keep typing flexible.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } as unknown as RequestInit);
}


export async function getUserById(userId: number): Promise<JsonPlaceholderUser> {
  return fetchJson<JsonPlaceholderUser>(`${API_BASE_URL}/users/${userId}`, {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } as unknown as RequestInit);
}


export async function getPosts(): Promise<JsonPlaceholderPost[]> {
  return fetchJson<JsonPlaceholderPost[]>(`${API_BASE_URL}/posts`, {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } as unknown as RequestInit);
}


export async function getTodos(): Promise<JsonPlaceholderTodo[]> {
  return fetchJson<JsonPlaceholderTodo[]>(`${API_BASE_URL}/todos`, {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } as unknown as RequestInit);
}


