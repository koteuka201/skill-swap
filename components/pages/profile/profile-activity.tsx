"use client"

import { useState } from "react"
import Link from "next/link"
import { CheckCircle, Clock, ImageIcon, Plus, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { AddResultDialog } from "@/components/pages/profile/profile-dialogs"
import type { JsonPlaceholderPost, JsonPlaceholderUser } from "@/lib/jsonplaceholder"
import { toMarketplaceUser } from "@/lib/skillswap-demo"

type Exchange = {
  id: number
  partner: string
  partnerAvatar: string
  skill: string
  status: "active" | "pending"
  nextSession: string
  sessions: number
}

type CompletedExchange = {
  id: number
  partner: string
  skill: string
  sessions: number
  rating: number
}

type GalleryItem = {
  id: number
  title: string
  description: string
}

type ProfileTab = "active" | "history" | "gallery"

export function ProfileActivity({
  posts,
  users,
}: {
  posts: JsonPlaceholderPost[]
  users: JsonPlaceholderUser[]
}) {
  const [activeTab, setActiveTab] = useState<ProfileTab>("active")
  const [isAddResultOpen, setIsAddResultOpen] = useState(false)
  const usersById = new Map(users.map((user) => [user.id, toMarketplaceUser(user)]))
  const firstPostByUser = posts.filter(
    (post, index) =>
      posts.findIndex((candidate) => candidate.userId === post.userId) === index,
  )
  const partnerPosts = firstPostByUser.filter((post) => post.userId !== 1)
  const makeExchange = (post: (typeof partnerPosts)[number]): Exchange | null => {
    const partner = usersById.get(post.userId)
    if (!partner) return null
    return {
      id: post.id,
      partner: partner.name,
      partnerAvatar: partner.avatar,
      skill: `${partner.teaches[0]} / ${partner.wants[0]}`,
      status: post.id % 2 === 0 ? "pending" : "active",
      nextSession: post.id % 2 === 0 ? "Ожидает подтверждения" : "Демо-расписание",
      sessions: post.id % 2 === 0 ? 0 : post.id % 5,
    }
  }
  const activeExchanges = partnerPosts.slice(0, 2).flatMap((post) => {
    const exchange = makeExchange(post)
    return exchange ? [exchange] : []
  })
  const completedExchanges: CompletedExchange[] = partnerPosts.slice(2, 4).flatMap((post) => {
    const partner = usersById.get(post.userId)
    return partner
      ? [{
          id: post.id,
          partner: partner.name,
          skill: partner.teaches[0],
          sessions: post.id % 8,
          rating: 4 + (post.id % 2),
        }]
      : []
  })
  const gallery: GalleryItem[] = posts
    .filter((post) => post.userId === 1)
    .slice(0, 3)
    .map((post) => ({ id: post.id, title: post.title, description: post.body }))

  return (
    <div className="space-y-6">
      <div className="flex gap-1 rounded-lg bg-muted p-1">
        <ProfileTabButton active={activeTab === "active"} onClick={() => setActiveTab("active")}>
          Активные обмены
        </ProfileTabButton>
        <ProfileTabButton active={activeTab === "history"} onClick={() => setActiveTab("history")}>
          История
        </ProfileTabButton>
        <ProfileTabButton active={activeTab === "gallery"} onClick={() => setActiveTab("gallery")}>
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
        <ProfileGallery
          items={gallery}
          onAddResult={() => setIsAddResultOpen(true)}
        />
      )}
      <AddResultDialog
        open={isAddResultOpen}
        onClose={() => setIsAddResultOpen(false)}
      />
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
