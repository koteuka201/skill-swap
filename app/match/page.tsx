import { Coins, Sparkles } from "lucide-react"
import { MatchExplainer, MatchSuggestionList } from "@/components/pages/match/match-card"

export default function MatchPage() {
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
            <span className="font-semibold">120 монет</span>
          </div>
        </div>

        <MatchExplainer />

        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="font-semibold">Предложения для тебя</h2>
        </div>

        <MatchSuggestionList />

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
