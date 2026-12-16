const API_BASE_URL = "https://jsonplaceholder.typicode.com"

export type JsonPlaceholderUser = {
  id: number
  name: string
  username: string
  email: string
  address: {
    city: string
  }
  company: {
    name: string
    catchPhrase: string
  }
}

export type JsonPlaceholderPost = {
  userId: number
  id: number
  title: string
  body: string
}

export type JsonPlaceholderComment = {
  postId: number
  id: number
  name: string
  email: string
  body: string
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers)
  if (init?.body) headers.set("Content-Type", "application/json")

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  })

  if (!response.ok) {
    throw new Error(`JSONPlaceholder request failed (${response.status})`)
  }

  return response.json() as Promise<T>
}

export function getUsers() {
  return request<JsonPlaceholderUser[]>("/users")
}

export function getUser(id: number) {
  return request<JsonPlaceholderUser>(`/users/${id}`)
}

export function getPosts() {
  return request<JsonPlaceholderPost[]>("/posts")
}

export function getPost(id: number) {
  return request<JsonPlaceholderPost>(`/posts/${id}`)
}

export function getCommentsByPost(postId: number) {
  return request<JsonPlaceholderComment[]>(`/comments?postId=${postId}`)
}

export function createMockUser() {
  return request<JsonPlaceholderUser>("/users", {
    method: "POST",
    body: JSON.stringify({
      name: "SkillSwap demo user",
      username: "skillswap-demo",
      email: "student@example.test",
      address: { city: "Demo City" },
      company: { name: "SkillSwap", catchPhrase: "Learning through skill exchange" },
    }),
  })
}

export function updateMockUser(id: number) {
  return request<JsonPlaceholderUser>(`/users/${id}`, {
    method: "PUT",
    body: JSON.stringify({
      name: "SkillSwap demo user",
      username: "skillswap-demo",
      email: "student@example.test",
    }),
  })
}

export function createMockPost(input: Pick<JsonPlaceholderPost, "userId" | "title" | "body">) {
  return request<JsonPlaceholderPost>("/posts", {
    method: "POST",
    body: JSON.stringify(input),
  })
}

export function createMockComment(postId: number) {
  return request<JsonPlaceholderComment>("/comments", {
    method: "POST",
    body: JSON.stringify({
      postId,
      name: "SkillSwap demo message",
      email: "student@example.test",
      body: "Mock message sent from SkillSwap",
    }),
  })
}
