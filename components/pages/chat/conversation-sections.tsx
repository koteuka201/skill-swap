"use client"

import { useState, type FormEvent, type ReactNode } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Calendar, MoreVertical, Send, User, Video } from "lucide-react"
import { usePostChatMessage } from "@/hooks/use-skillswap-queries"
import type { ChatMessage, MarketplaceUser } from "@/lib/skillswap-demo"

const timeSlots = ["10:00", "12:00", "14:00", "15:00", "17:00", "19:00"]

export function ConversationHeader({
  user,
  fallbackId,
}: {
  user: MarketplaceUser | null
  fallbackId: string
}) {
  const profileId = user?.id ?? fallbackId

  return (
    <div className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href="/chat">
            <Button variant="ghost" size="icon" className="shrink-0">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <Link href={`/user/${profileId}`} className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
              {user?.avatar}
            </div>
            <div>
              <h2 className="font-semibold">{user?.name ?? "Чат"}</h2>
              <p className="text-xs text-muted-foreground">
                {user ? `${user.teaches[0]} / ${user.wants[0]}` : ""}
              </p>
            </div>
          </Link>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Видеозвонок">
            <Video className="h-5 w-5" />
          </Button>
          <Link href={`/user/${profileId}`}>
            <Button variant="ghost" size="icon" aria-label="Профиль пользователя">
              <User className="h-5 w-5" />
            </Button>
          </Link>
          <Button variant="ghost" size="icon" aria-label="Дополнительные действия">
            <MoreVertical className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}

export function ConversationMessages({
  messages,
  isLoading,
  error,
  children,
}: {
  messages: ChatMessage[]
  isLoading: boolean
  error: string | undefined
  children?: ReactNode
}) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="mx-auto max-w-4xl space-y-3 px-4 py-6">
        {isLoading ? (
          <p className="text-center text-muted-foreground">Загружаем переписку...</p>
        ) : error ? (
          <p role="alert" className="text-center text-destructive">{error}</p>
        ) : messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sent ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                message.sent
                  ? "rounded-br-md bg-primary text-primary-foreground"
                  : "rounded-bl-md bg-muted"
              }`}
            >
              <p className="text-sm">{message.text}</p>
              <p className={`mt-1 text-[10px] ${message.sent ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                {message.time}
              </p>
            </div>
          </div>
        ))}
        {children}
      </div>
    </div>
  )
}

export function ConversationBody({
  postId,
  messages,
  isLoading,
  error,
}: {
  postId: number
  messages: ChatMessage[]
  isLoading: boolean
  error: string | undefined
}) {
  const [showTimeSlots, setShowTimeSlots] = useState(false)

  return (
    <>
      <ConversationMessages messages={messages} isLoading={isLoading} error={error}>
        {showTimeSlots && (
          <TimeSlotPicker onSelect={() => setShowTimeSlots(false)} />
        )}
      </ConversationMessages>
      <MessageComposer
        postId={postId}
        onToggleTimeSlots={() => setShowTimeSlots((visible) => !visible)}
      />
    </>
  )
}

export function TimeSlotPicker({
  onSelect,
}: {
  onSelect: () => void
}) {
  return (
    <Card className="mx-auto max-w-md">
      <CardContent className="p-4">
        <p className="mb-3 text-sm font-medium">Выбери удобное время:</p>
        <div className="grid grid-cols-3 gap-2">
          {timeSlots.map((time) => (
            <Button key={time} variant="outline" size="sm" onClick={onSelect}>
              {time}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function MessageComposer({
  postId,
  onToggleTimeSlots,
}: {
  postId: number
  onToggleTimeSlots: () => void
}) {
  const [value, setValue] = useState("")
  const sendMessage = usePostChatMessage()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = value.trim()
    if (!text || sendMessage.isPending) return

    sendMessage.mutate({ postId, text }, { onSuccess: () => setValue("") })
  }

  return (
    <div className="border-t border-border bg-card">
      <form onSubmit={handleSubmit} className="mx-auto flex max-w-4xl flex-col gap-2 px-4 py-3">
        {sendMessage.error && (
          <p role="alert" className="text-sm text-destructive">{sendMessage.error.message}</p>
        )}
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" type="button" onClick={onToggleTimeSlots}>
            <Calendar className="h-5 w-5" />
          </Button>
          <Input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Сообщение..."
            className="flex-1"
          />
          <Button
            size="icon"
            type="submit"
            disabled={!value.trim() || sendMessage.isPending}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </form>
    </div>
  )
}
