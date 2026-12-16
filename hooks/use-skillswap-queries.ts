"use client"

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query"
import {
  createMockComment,
  createMockPost,
  createMockUser,
  getCommentsByPost,
  getPost,
  getPosts,
  getUser,
  getUsers,
  updateMockUser,
  type JsonPlaceholderComment,
  type JsonPlaceholderPost,
  type JsonPlaceholderUser,
} from "@/lib/jsonplaceholder"

export const skillswapQueryKeys = {
  users: ["jsonplaceholder", "users"] as const,
  user: (id: number) => ["jsonplaceholder", "users", id] as const,
  posts: ["jsonplaceholder", "posts"] as const,
  post: (id: number) => ["jsonplaceholder", "posts", id] as const,
  comments: (postId: number) => ["jsonplaceholder", "comments", postId] as const,
}

export function useGetUsers() {
  return useQuery({
    queryKey: skillswapQueryKeys.users,
    queryFn: getUsers,
  })
}

export function useGetUser(id: number, enabled = true) {
  const queryClient = useQueryClient()

  return useQuery({
    queryKey: skillswapQueryKeys.user(id),
    queryFn: () => getUser(id),
    enabled: enabled && Number.isInteger(id) && id > 0,
    initialData: () =>
      queryClient
        .getQueryData<Awaited<ReturnType<typeof getUsers>>>(skillswapQueryKeys.users)
        ?.find((user) => user.id === id),
    initialDataUpdatedAt: () =>
      queryClient.getQueryState(skillswapQueryKeys.users)?.dataUpdatedAt,
  })
}

export function useGetPosts() {
  return useQuery({
    queryKey: skillswapQueryKeys.posts,
    queryFn: getPosts,
  })
}

export function useGetPost(id: number, enabled = true) {
  const queryClient = useQueryClient()

  return useQuery({
    queryKey: skillswapQueryKeys.post(id),
    queryFn: () => getPost(id),
    enabled: enabled && Number.isInteger(id) && id > 0,
    initialData: () =>
      queryClient
        .getQueryData<JsonPlaceholderPost[]>(skillswapQueryKeys.posts)
        ?.find((post) => post.id === id),
    initialDataUpdatedAt: () =>
      queryClient.getQueryState(skillswapQueryKeys.posts)?.dataUpdatedAt,
  })
}

export function useGetCommentsByPost(postId: number, enabled = true) {
  return useQuery({
    queryKey: skillswapQueryKeys.comments(postId),
    queryFn: () => getCommentsByPost(postId),
    enabled: enabled && Number.isInteger(postId) && postId > 0,
  })
}

export function usePostMockUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createMockUser,
    onSuccess: (user) => {
      queryClient.setQueryData<JsonPlaceholderUser[]>(
        skillswapQueryKeys.users,
        (current) => current
          ? [...current.filter((item) => item.id !== user.id), user]
          : current,
      )
      queryClient.setQueryData(skillswapQueryKeys.user(user.id), user)
    },
  })
}

export function usePostMockPost() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createMockPost,
    onSuccess: (post) => {
      queryClient.setQueryData<JsonPlaceholderPost[]>(
        skillswapQueryKeys.posts,
        (current) => current
          ? [post, ...current.filter((item) => item.id !== post.id)]
          : current,
      )
      queryClient.setQueryData(skillswapQueryKeys.post(post.id), post)
    },
  })
}

export function usePutMockUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id }: { id: number; profile: ProfileUpdate }) => updateMockUser(id),
    onSuccess: (_user, { id, profile }) => {
      const updateProfile = (user: JsonPlaceholderUser): JsonPlaceholderUser => ({
        ...user,
        name: profile.name,
        email: profile.email,
        company: {
          ...user.company,
          name: profile.faculty,
          catchPhrase: profile.bio,
        },
      })

      queryClient.setQueryData<JsonPlaceholderUser>(
        skillswapQueryKeys.user(id),
        (current) => current ? updateProfile(current) : current,
      )
      queryClient.setQueryData<JsonPlaceholderUser[]>(
        skillswapQueryKeys.users,
        (current) => current?.map((user) => user.id === id ? updateProfile(user) : user),
      )
    },
  })
}

type ProfileUpdate = {
  name: string
  email: string
  faculty: string
  bio: string
}

export function usePostChatMessage() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ postId, text }: { postId: number; text: string }) => {
      const comment = await createMockComment(postId)
      return { ...comment, body: text, name: "You" }
    },
    onSuccess: (comment, { postId }) => {
      queryClient.setQueryData<JsonPlaceholderComment[]>(
        skillswapQueryKeys.comments(postId),
        (current) => current ? [...current, comment] : [comment],
      )
    },
  })
}
