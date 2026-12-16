import Link from "next/link"
import { CheckCircle, Clock, ImageIcon, Plus, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export type Exchange = {
  id: number
  partner: string
  partnerAvatar: string
  skill: string
  status: "active" | "pending"
  nextSession: string
  sessions: number
}

export type CompletedExchange = {
  id: number
  partner: string
  skill: string
  sessions: number
  rating: number
}

export type GalleryItem = {
  id: number
  title: string
  description: string
}

type ProfileTab = "active" | "history" | "gallery"

export function ProfileActivity({
  activeTab,
  onTabChange,
  activeExchanges,
  completedExchanges,
  gallery,
  onAddResult,
}: {
  activeTab: ProfileTab
  onTabChange: (tab: ProfileTab) => void
  activeExchanges: Exchange[]
  completedExchanges: CompletedExchange[]
  gallery: GalleryItem[]
  onAddResult: () => void
}) {
  return (
    <div className="space-y-6">
      <div className="flex gap-1 rounded-lg bg-muted p-1">
        <ProfileTabButton active={activeTab === "active"} onClick={() => onTabChange("active")}>
          Активные обмены
        </ProfileTabButton>
        <ProfileTabButton active={activeTab === "history"} onClick={() => onTabChange("history")}>
          История
        </ProfileTabButton>
        <ProfileTabButton active={activeTab === "gallery"} onClick={() => onTabChange("gallery")}>
          Галерея
        </ProfileTabButton>
      </div>

      {activeTab === "active" && (
        <ActiveExchangeList exchanges={activeExchanges} />
      )}
      {activeTab === "history" && (
        <ExchangeHistory exchanges={completedExchanges} />
      )}
      {activeTab === "gallery" && (
        <ProfileGallery items={gallery} onAddResult={onAddResult} />
      )}
    </div>
  )
}

function ProfileTabButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
        active
          ? "bg-background text-foreground shadow-sm"
          : "text-muted-foreground hover:text-foreground"
      }`}
    >
      {children}
    </button>
  )
}

function ActiveExchangeList({ exchanges }: { exchanges: Exchange[] }) {
  if (exchanges.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center">
          <p className="text-muted-foreground">Нет активных обменов</p>
          <Link href="/home" className="mt-2 inline-block text-sm text-primary hover:underline">
            Найти партнера для обмена
          </Link>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {exchanges.map((exchange) => (
        <Link key={exchange.id} href={`/chat/${exchange.id}`}>
          <Card className="transition-colors hover:border-primary/30">
            <CardContent className="p-5">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
                  {exchange.partnerAvatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{exchange.partner}</span>
                    {exchange.status === "active" && (
                      <span className="h-2 w-2 rounded-full bg-accent" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{exchange.skill}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{exchange.nextSession}</span>
                  </div>
                  {exchange.sessions > 0 && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {exchange.sessions} занятий проведено
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}

function ExchangeHistory({ exchanges }: { exchanges: CompletedExchange[] }) {
  if (exchanges.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          История обменов пока пуста
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {exchanges.map((exchange) => (
        <Card key={exchange.id}>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-accent" />
                <div>
                  <span className="font-semibold">{exchange.partner}</span>
                  <p className="text-sm text-muted-foreground">
                    {exchange.skill} - {exchange.sessions} занятий
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-chart-4 text-chart-4" />
                <span className="font-medium">{exchange.rating}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function ProfileGallery({
  items,
  onAddResult,
}: {
  items: GalleryItem[]
  onAddResult: () => void
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <Card key={item.id}>
          <CardContent className="p-5">
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                <ImageIcon className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
      <button
        type="button"
        onClick={onAddResult}
        className="flex h-[100px] items-center justify-center gap-2 rounded-lg border border-dashed border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
      >
        <Plus className="h-4 w-4" />
        <span className="text-sm">Добавить результат</span>
      </button>
    </div>
  )
}
