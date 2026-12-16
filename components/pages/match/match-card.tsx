import { ArrowRight, Coins, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import type { MatchSuggestion } from "@/lib/skillswap-demo"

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
