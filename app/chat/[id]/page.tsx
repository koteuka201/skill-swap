import { ChatDetailContent } from "@/components/pages/chat/chat-detail-content"

export default async function ChatDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <ChatDetailContent id={id} />
}
