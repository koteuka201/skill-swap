"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, Coins, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useGetPosts, useGetUsers, usePostMockPost } from "@/hooks/use-skillswap-queries"
import { toMatchSuggestion, type MatchSuggestion } from "@/lib/skillswap-demo"

export function MatchExplainer() {
  return (
    <Card className="mb-6 border-primary/20 bg-primary/5">
      <CardContent className="p-5">
        <div className="flex gap-4">
          <HelpCircle className="h-5 w-5 shrink-0 text-primary" />
          <div>
            <h3 className="font-semibold">Как это работает?</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Помогай другим студентам и зарабатывай внутреннюю валюту или получай навыки взамен.
              Когда появится человек с нужным тебе навыком, ты сможешь предложить обмен или использовать монеты.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export function MatchSuggestionList() {
  const router = useRouter()
  const [actionError, setActionError] = useState<string | null>(null)
  const postsQuery = useGetPosts()
  const usersQuery = useGetUsers()
  const createPost = usePostMockPost()
  const actionErrorMessage = actionError ? (
    <p role="alert" className="mb-4 text-sm text-destructive">{actionError}</p>
  ) : null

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

  if (postsQuery.isLoading || usersQuery.isLoading) {
    return (
      <>
        {actionErrorMessage}
        <p className="py-12 text-center text-muted-foreground">Загружаем предложения...</p>
      </>
    )
  }

  if (postsQuery.error || usersQuery.error) {
    return (
      <>
        {actionErrorMessage}
        <p role="alert" className="py-12 text-center text-destructive">
          {(postsQuery.error ?? usersQuery.error)?.message}
        </p>
      </>
    )
  }

  const posts = postsQuery.data ?? []
  const users = usersQuery.data ?? []
  const usersById = new Map(users.map((user) => [user.id, user]))
  const firstPostByUser = posts.filter(
    (post, index) =>
      posts.findIndex((candidate) => candidate.userId === post.userId) === index,
  )
  const matches = firstPostByUser.slice(0, 6).flatMap((post) => {
    const user = usersById.get(post.userId)
    return user ? [toMatchSuggestion(post, user)] : []
  })

  return (
    <>
      {actionErrorMessage}
      {matches.length === 0 ? (
        <p className="py-12 text-center text-muted-foreground">
          Пока нет подходящих предложений
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {matches.map((match) => (
            <MatchCard
              key={match.id}
              match={match}
              pending={createPost.isPending}
              onHelp={() => handleHelp(match)}
            />
          ))}
        </div>
      )}
    </>
  )
}

export function MatchCard({
  match,
  pending,
  onHelp,
}: {
  match: MatchSuggestion
  pending: boolean
  onHelp: () => void
}) {
  return (
    <Card className="flex flex-col">
      <CardContent className="flex flex-1 flex-col p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
            {match.requester.avatar}
          </div>
          <div className="flex-1">
            <h3 className="font-semibold">{match.requester.name}</h3>
            <p className="text-sm text-muted-foreground">{match.requester.faculty}</p>
          </div>
          <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent-foreground">
            {match.match}% match
          </span>
        </div>

        <div className="mt-4 rounded-lg bg-muted p-3">
          <p className="text-xs text-muted-foreground">Нужна помощь с:</p>
          <p className="font-medium">{match.needs}</p>
          <p className="mt-1 text-sm text-muted-foreground">{match.description}</p>
        </div>

        <div className="mt-3 rounded-lg border border-accent/20 bg-accent/5 p-3">
          <p className="text-xs text-muted-foreground">Взамен ты получишь:</p>
          <div className="flex items-center justify-between">
            <p className="font-medium">{match.rewardDescription}</p>
            {match.rewardType === "coins" && (
              <div className="flex items-center gap-1 text-chart-4">
                <Coins className="h-4 w-4" />
                <span className="font-semibold">+{match.coins}</span>
              </div>
            )}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{match.rewardDetails}</p>
        </div>

        <div className="mt-auto pt-4">
          <Button className="w-full" disabled={pending} onClick={onHelp}>
            {pending ? "Отправляем..." : `Помочь ${match.requester.name.split(" ")[0]}`}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
