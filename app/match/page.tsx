"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Coins, Sparkles } from "lucide-react"
import { MatchCard, MatchExplainer } from "@/components/pages/match/match-card"
import { useGetPosts, useGetUsers, usePostMockPost } from "@/hooks/use-skillswap-queries"
import { toMatchSuggestion, type MatchSuggestion } from "@/lib/skillswap-demo"

export default function MatchPage() {
  const router = useRouter()
  const [userCoins] = useState(120)
  const [actionError, setActionError] = useState<string | null>(null)
  const postsQuery = useGetPosts()
  const usersQuery = useGetUsers()
  const createPost = usePostMockPost()
  const usersById = new Map((usersQuery.data ?? []).map((user) => [user.id, user]))
  const firstPostByUser = (postsQuery.data ?? []).filter(
    (post, index, posts) =>
      posts.findIndex((candidate) => candidate.userId === post.userId) === index,
  )
  const matchSuggestions: MatchSuggestion[] = firstPostByUser
    .slice(0, 6)
    .flatMap((post) => {
      const user = usersById.get(post.userId)
      return user ? [toMatchSuggestion(post, user)] : []
    })

  async function handleHelp(match: MatchSuggestion) {
    setActionError(null)
    try {
      const post = await createPost.mutateAsync({
        userId: match.requester.id,
        title: "SkillSwap exchange request",
        body: "Demo request created from the matching page",
      })
      router.push(`/chat/${post.id}`)
    } catch (cause) {
      setActionError(cause instanceof Error ? cause.message : "Не удалось отправить запрос")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-4xl px-4 py-6 md:py-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold md:text-3xl">Подбор</h1>
            <p className="mt-1 text-muted-foreground">
              Персональные предложения для обмена навыками
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-chart-4/10 px-4 py-2 text-chart-4">
            <Coins className="h-5 w-5" />
            <span className="font-semibold">{userCoins} монет</span>
          </div>
        </div>

        <MatchExplainer />

        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="font-semibold">Предложения для тебя</h2>
        </div>

        {actionError && (
          <p role="alert" className="mb-4 text-sm text-destructive">{actionError}</p>
        )}

        {postsQuery.isLoading || usersQuery.isLoading ? (
          <p className="py-12 text-center text-muted-foreground">Загружаем предложения...</p>
        ) : postsQuery.error || usersQuery.error ? (
          <p role="alert" className="py-12 text-center text-destructive">
            {(postsQuery.error ?? usersQuery.error)?.message}
          </p>
        ) : matchSuggestions.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {matchSuggestions.map((match) => (
              <MatchCard
                key={match.id}
                match={match}
                pending={createPost.isPending}
                onHelp={() => handleHelp(match)}
              />
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-muted-foreground">
            Пока нет подходящих предложений
          </p>
        )}

        <div className="mt-8 rounded-lg border border-dashed border-border p-6 text-center">
          <p className="text-muted-foreground">Нет подходящих тьюторов по твоим интересам?</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Помогай другим и копи монеты до появления нужного человека
          </p>
        </div>
      </main>
    </div>
  )
}
