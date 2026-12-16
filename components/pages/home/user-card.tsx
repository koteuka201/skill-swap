import Link from "next/link"
import { ArrowUpRight, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { MarketplaceUser } from "@/lib/skillswap-demo"

export function UserCard({ user }: { user: MarketplaceUser }) {
  return (
    <Link href={`/user/${user.id}`}>
      <Card className="h-full transition-colors hover:border-primary/30">
        <CardContent className="p-5">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
              {user.avatar}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="truncate font-semibold">{user.name}</h3>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">
                {user.faculty}, {user.course} курс
              </p>
              <div className="mt-1 flex items-center gap-1">
                <Star className="h-3.5 w-3.5 fill-chart-4 text-chart-4" />
                <span className="text-sm font-medium">{user.rating}</span>
                <span className="text-sm text-muted-foreground">({user.reviews})</span>
              </div>
            </div>
          </div>

          <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{user.bio}</p>

          <div className="mt-4 space-y-2">
            <SkillTags label="Учит:" skills={user.teaches} color="primary" />
            <SkillTags label="Ищет:" skills={user.wants} color="accent" />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

function SkillTags({
  label,
  skills,
  color,
}: {
  label: string
  skills: string[]
  color: "primary" | "accent"
}) {
  const labelClass = color === "primary" ? "text-primary" : "text-accent-foreground"
  const tagClass =
    color === "primary"
      ? "bg-primary/10 text-primary"
      : "bg-accent/10 text-accent-foreground"

  return (
    <div>
      <span className={`text-xs font-medium ${labelClass}`}>{label}</span>
      <div className="mt-1 flex flex-wrap gap-1">
        {skills.slice(0, 3).map((skill) => (
          <span key={skill} className={`inline-flex rounded-full px-2 py-0.5 text-xs ${tagClass}`}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}
