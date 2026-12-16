import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, MessageCircle, Calendar, ImageIcon } from "lucide-react"
import type { MarketplaceUser, UserReview } from "@/lib/skillswap-demo"

export function UserProfileSummary({ user }: { user: MarketplaceUser & { chatId: number } }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-primary/10 text-2xl font-semibold text-primary">
            {user.avatar}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{user.name}</h1>
            <p className="text-muted-foreground">{user.faculty}, {user.course} курс</p>
            <div className="mt-2 flex items-center gap-1">
              <Star className="h-4 w-4 fill-chart-4 text-chart-4" />
              <span className="font-medium">{user.rating}</span>
              <span className="text-muted-foreground">({user.reviews} отзывов)</span>
            </div>
          </div>
        </div>

        <p className="mt-4 leading-relaxed text-muted-foreground">{user.bio}</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href={`/chat/${user.chatId}`} className="flex-1">
            <Button variant="outline" className="w-full">
              <MessageCircle className="mr-2 h-4 w-4" />
              Написать
            </Button>
          </Link>
          <Link href={`/chat/${user.chatId}`} className="flex-1">
            <Button className="w-full">
              <Calendar className="mr-2 h-4 w-4" />
              Договориться об обмене
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}

export function UserSkills({ teaches, wants }: { teaches: string[]; wants: string[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <SkillCard title="Предлагаю" skills={teaches} variant="primary" />
      <SkillCard title="Ищу" skills={wants} variant="accent" />
    </div>
  )
}

function SkillCard({
  title,
  skills,
  variant,
}: {
  title: string
  skills: string[]
  variant: "primary" | "accent"
}) {
  const titleClass = variant === "primary" ? "text-primary" : "text-accent-foreground"
  const tagClass =
    variant === "primary"
      ? "bg-primary/10 text-primary"
      : "bg-accent/10 text-accent-foreground"

  return (
    <Card className={variant === "primary" ? "border-primary/20 bg-primary/5" : "border-accent/20 bg-accent/5"}>
      <CardContent className="p-5">
        <h3 className={`font-semibold ${titleClass}`}>{title}</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className={`inline-flex rounded-full px-3 py-1 text-sm ${tagClass}`}>
              {skill}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function UserReviews({ reviews }: { reviews: UserReview[] }) {
  return (
    <Card>
      <CardContent className="p-6">
        <h3 className="mb-4 font-semibold">Отзывы</h3>
        <div className="space-y-4">
          {reviews.map((review, index) => (
            <div key={`${review.author}-${index}`} className="border-b border-border pb-4 last:border-0 last:pb-0">
              <div className="flex items-center justify-between">
                <span className="font-medium">{review.author}</span>
                <div className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 fill-chart-4 text-chart-4" />
                  <span className="text-sm">{review.rating}</span>
                </div>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{review.text}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function UserGallery({ items }: { items: string[] }) {
  return (
    <Card>
      <CardContent className="p-5">
        <h3 className="mb-3 flex items-center gap-2 font-semibold">
          <ImageIcon className="h-4 w-4" />
          Результаты обменов
        </h3>
        <div className="space-y-2">
          {items.map((item, index) => (
            <div key={`${item}-${index}`} className="rounded-lg bg-muted p-3">
              <p className="text-sm">{item}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
