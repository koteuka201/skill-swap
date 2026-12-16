"use client"

import { useState, type FormEvent } from "react"
import { use } from "react"
import {
  ConversationHeader,
  ConversationMessages,
  MessageComposer,
  TimeSlotPicker,
} from "@/components/pages/chat/conversation-sections"
import {
  useGetCommentsByPost,
  useGetPost,
  useGetUser,
  usePostChatMessage,
} from "@/hooks/use-skillswap-queries"
import { toChatMessage, toMarketplaceUser } from "@/lib/skillswap-demo"

const timeSlots = ["10:00", "12:00", "14:00", "15:00", "17:00", "19:00"]

export default function ChatDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const chatId = Number(id)
  const [message, setMessage] = useState("")
  const [showTimeSlots, setShowTimeSlots] = useState(false)
  const validChatId = Number.isInteger(chatId) && chatId > 0
  const postQuery = useGetPost(chatId, validChatId)
  const userQuery = useGetUser(postQuery.data?.userId ?? 0, Boolean(postQuery.data))
  const commentsQuery = useGetCommentsByPost(chatId, validChatId)
  const sendMessage = usePostChatMessage()
  const chat = userQuery.data ? toMarketplaceUser(userQuery.data) : null
  const messages = commentsQuery.data?.map(toChatMessage) ?? []
  const isLoading = postQuery.isLoading || userQuery.isLoading || commentsQuery.isLoading
  const queryError = postQuery.error ?? userQuery.error ?? commentsQuery.error
  const errorMessage = validChatId ? queryError?.message : "Некорректный номер чата"

  function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = message.trim()
    if (!text || sendMessage.isPending) return

    sendMessage.mutate({ postId: chatId, text }, { onSuccess: () => setMessage("") })
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="flex flex-1 flex-col">
        <ConversationHeader user={chat} fallbackId={id} />
        <ConversationMessages
          messages={messages}
          isLoading={isLoading}
          error={errorMessage}
        >
          {showTimeSlots && (
            <TimeSlotPicker slots={timeSlots} onSelect={() => setShowTimeSlots(false)} />
          )}
        </ConversationMessages>
        <MessageComposer
          value={message}
          isPending={sendMessage.isPending}
          error={sendMessage.error?.message}
          onChange={setMessage}
          onSubmit={handleSend}
          onToggleTimeSlots={() => setShowTimeSlots((visible) => !visible)}
        />
      </div>
    </div>
  )
}
