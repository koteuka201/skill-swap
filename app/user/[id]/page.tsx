"use client"

import { use } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import {
  UserGallery,
  UserProfileSummary,
  UserReviews,
  UserSkills,
} from "@/components/pages/user-profile/user-profile-sections"
import {
  useGetCommentsByPost,
  useGetPosts,
  useGetUser,
} from "@/hooks/use-skillswap-queries"
import {
  toMarketplaceUser,
  toUserReview,
  type MarketplaceUser,
  type UserReview,
} from "@/lib/skillswap-demo"

type UserDetail = MarketplaceUser & {
  chatId: number
  reviewItems: UserReview[]
  gallery: string[]
}

export default function UserProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const userId = Number(id)
  const userQuery = useGetUser(userId)
  const postsQuery = useGetPosts()
  const userPosts = postsQuery.data?.filter((post) => post.userId === userId) ?? []
  const commentsQuery = useGetCommentsByPost(userPosts[0]?.id ?? 0, Boolean(userPosts[0]))
  const user: UserDetail | null = userQuery.data
    ? {
        ...toMarketplaceUser(userQuery.data),
        chatId: userPosts[0]?.id ?? userId,
        reviewItems: (commentsQuery.data ?? []).map(toUserReview),
        gallery: userPosts.slice(0, 3).map((post) => post.title),
      }
    : null
  const isLoading =
    userQuery.isLoading ||
    postsQuery.isLoading ||
    (Boolean(userPosts[0]) && commentsQuery.isLoading)
  const error = userQuery.error ?? postsQuery.error ?? commentsQuery.error

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <main className="mx-auto max-w-4xl px-4 py-12 text-center text-muted-foreground">
          Загружаем профиль...
        </main>
      </div>
    )
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-background">
        <main className="mx-auto max-w-4xl px-4 py-12 text-center text-destructive" role="alert">
          {error?.message ?? "Профиль не найден"}
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-4xl px-4 py-6 md:py-8">
        <Link
          href="/home"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Назад к поиску
        </Link>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <UserProfileSummary user={user} />
            <UserSkills teaches={user.teaches} wants={user.wants} />
            <UserReviews reviews={user.reviewItems} />
          </div>
          <div className="space-y-6">
            <UserGallery items={user.gallery} />
          </div>
        </div>
      </main>
    </div>
  )
}
