import { ChatListContent } from "@/components/pages/chat/chat-list-content"

export default function ChatListPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-3xl px-4 py-6 md:py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold md:text-3xl">Сообщения</h1>
          <p className="mt-1 text-muted-foreground">
            Ваши активные обмены и переписки
          </p>
        </div>

        <ChatListContent />
      </main>
    </div>
  )
}
