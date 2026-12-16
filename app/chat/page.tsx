"use client"

import { ChatListContent } from "@/components/pages/chat/chat-list-content"
import { useGetPosts, useGetUsers } from "@/hooks/use-skillswap-queries"
import { toChatSummary, type ChatSummary } from "@/lib/skillswap-demo"

export default function ChatListPage() {
  const postsQuery = useGetPosts()
  const usersQuery = useGetUsers()
  const usersById = new Map((usersQuery.data ?? []).map((user) => [user.id, user]))
  const postsByUser = (postsQuery.data ?? []).filter(
    (post, index, posts) =>
      posts.findIndex((candidate) => candidate.userId === post.userId) === index,
  )
  const chats: ChatSummary[] = postsByUser.slice(0, 4).flatMap((post) => {
    const user = usersById.get(post.userId)
    return user ? [toChatSummary(post, user)] : []
  })

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-3xl px-4 py-6 md:py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold md:text-3xl">Сообщения</h1>
          <p className="mt-1 text-muted-foreground">
            Ваши активные обмены и переписки
          </p>
        </div>

        {postsQuery.isLoading || usersQuery.isLoading ? (
          <p className="py-12 text-center text-muted-foreground">Загружаем чаты...</p>
        ) : postsQuery.error || usersQuery.error ? (
          <p role="alert" className="py-12 text-center text-destructive">
            {(postsQuery.error ?? usersQuery.error)?.message}
          </p>
        ) : (
          <ChatListContent chats={chats} />
        )}
      </main>
    </div>
  )
}
