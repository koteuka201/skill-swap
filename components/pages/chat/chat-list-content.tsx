"use client"

import Link from "next/link"
import { MessageCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useGetPosts, useGetUsers } from "@/hooks/use-skillswap-queries"
import { toChatSummary, type ChatSummary } from "@/lib/skillswap-demo"

export function ChatListContent() {
  const postsQuery = useGetPosts()
  const usersQuery = useGetUsers()

  if (postsQuery.isLoading || usersQuery.isLoading) {
    return <p className="py-12 text-center text-muted-foreground">Загружаем чаты...</p>
  }

  if (postsQuery.error || usersQuery.error) {
    return (
      <p role="alert" className="py-12 text-center text-destructive">
        {(postsQuery.error ?? usersQuery.error)?.message}
      </p>
    )
  }

  const posts = postsQuery.data ?? []
  const users = usersQuery.data ?? []
  const usersById = new Map(users.map((user) => [user.id, user]))
  const postsByUser = posts.filter(
    (post, index) =>
      posts.findIndex((candidate) => candidate.userId === post.userId) === index,
  )
  const chats: ChatSummary[] = postsByUser.slice(0, 4).flatMap((post) => {
    const user = usersById.get(post.userId)
    return user ? [toChatSummary(post, user)] : []
  })

  if (chats.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <MessageCircle className="h-12 w-12 text-muted-foreground/50" />
          <p className="mt-4 font-medium">Пока нет сообщений</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Найди кого-то для обмена навыками!
          </p>
          <Link href="/home" className="mt-4 text-sm text-primary hover:underline">
            Перейти к поиску
          </Link>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {chats.map((chat) => (
        <ChatListItem key={chat.id} chat={chat} />
      ))}
    </div>
  )
}

function ChatListItem({ chat }: { chat: ChatSummary }) {
  return (
    <Link href={`/chat/${chat.id}`}>
      <Card className="transition-colors hover:border-primary/30">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
                {chat.avatar}
              </div>
              {chat.unread > 0 && (
                <div className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                  {chat.unread}
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold">{chat.name}</h3>
                <span className="shrink-0 text-xs text-muted-foreground">{chat.time}</span>
              </div>
              <p className="mt-0.5 truncate text-sm text-muted-foreground">{chat.lastMessage}</p>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                  {chat.skill}
                </span>
                {chat.status === "active" && (
                  <span className="flex items-center gap-1 text-xs text-accent-foreground">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    Активный обмен
                  </span>
                )}
                {chat.status === "pending" && (
                  <span className="text-xs text-muted-foreground">Ожидает подтверждения</span>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
