"use client"

import { use } from "react"
import {
  ConversationHeader,
  ConversationBody,
} from "@/components/pages/chat/conversation-sections"
import {
  useGetCommentsByPost,
  useGetPost,
  useGetUser,
} from "@/hooks/use-skillswap-queries"
import { toChatMessage, toMarketplaceUser } from "@/lib/skillswap-demo"

export default function ChatDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const chatId = Number(id)
  const validChatId = Number.isInteger(chatId) && chatId > 0
  const postQuery = useGetPost(chatId, validChatId)
  const userQuery = useGetUser(postQuery.data?.userId ?? 0, Boolean(postQuery.data))
  const commentsQuery = useGetCommentsByPost(chatId, validChatId)
  const chat = userQuery.data ? toMarketplaceUser(userQuery.data) : null
  const messages = commentsQuery.data?.map(toChatMessage) ?? []
  const isLoading = postQuery.isLoading || userQuery.isLoading || commentsQuery.isLoading
  const queryError = postQuery.error ?? userQuery.error ?? commentsQuery.error
  const errorMessage = validChatId ? queryError?.message : "Некорректный номер чата"

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="flex flex-1 flex-col">
        <ConversationHeader user={chat} fallbackId={id} />
        <ConversationBody
          postId={chatId}
          messages={messages}
          isLoading={isLoading}
          error={errorMessage}
        />
      </div>
    </div>
  )
}
