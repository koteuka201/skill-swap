import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Award, ChevronLeft, ChevronRight, Repeat, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useGetUsers } from "@/hooks/use-skillswap-queries"
import { toMarketplaceUser } from "@/lib/skillswap-demo"

const slides = [
  {
    icon: Users,
    title: "Найди напарника для обмена",
    description: "Подбери человека с нужными навыками и предложи свои взамен. Учись тому, что всегда хотел освоить.",
  },
  {
    icon: Repeat,
    title: "Обменивайся знаниями честно",
    description: "Ты учишь английскому, тебя учат программированию. Без денег, только навыки.",
  },
  {
    icon: Award,
    title: "Расти вместе с сообществом",
    description: "Получай отзывы, зарабатывай внутреннюю валюту, открывай новые возможности.",
  },
]

export function LandingHero({ onLogin }: { onLogin: () => void }) {
  return (
    <div className="flex flex-col justify-center">
      <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
        Обменивай навыки,{" "}
        <span className="text-primary">учись бесплатно</span>
      </h1>
      <p className="mt-6 text-pretty text-lg text-muted-foreground">
        SkillSwap соединяет студентов для взаимного обучения. Ты преподаешь то, что знаешь, и учишься тому, что хочешь.
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/register">
          <Button size="lg" className="w-full gap-2 sm:w-auto">
            Начать обмен
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
        <Button size="lg" variant="outline" className="w-full sm:w-auto" onClick={onLogin}>
          У меня есть аккаунт
        </Button>
      </div>

      <FeatureCarousel />
    </div>
  )
}

function FeatureCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const slide = slides[currentSlide]
  const Icon = slide.icon

  function moveSlide(direction: number) {
    setCurrentSlide((current) => (current + direction + slides.length) % slides.length)
  }

  return (
    <div className="mt-12">
      <Card className="border-border/50 bg-muted/30">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <Icon className="h-6 w-6 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">{slide.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{slide.description}</p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex gap-1.5">
              {slides.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  aria-label={`Слайд ${index + 1}`}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-1.5 rounded-full transition-all ${
                    index === currentSlide ? "w-6 bg-primary" : "w-1.5 bg-border"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-1">
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => moveSlide(-1)}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => moveSlide(1)}>
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export function LandingPanel({
  showLogin,
  onCloseLogin,
}: {
  showLogin: boolean
  onCloseLogin: () => void
}) {
  return (
    <div className="flex items-center justify-center lg:justify-end">
      {showLogin ? <LoginPanel onBack={onCloseLogin} /> : <FeaturedUsers />}
    </div>
  )
}

function LoginPanel({ onBack }: { onBack: () => void }) {
  return (
    <Card className="w-full max-w-md">
      <CardContent className="p-6">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-semibold">Вход в аккаунт</h2>
          <p className="mt-1 text-sm text-muted-foreground">Введите данные для входа</p>
        </div>

        <form className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="student@university.edu" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Пароль</Label>
            <Input id="password" type="password" placeholder="********" />
          </div>
          <Link href="/home">
            <Button className="w-full">Войти</Button>
          </Link>
        </form>

        <div className="mt-4 text-center">
          <button
            type="button"
            className="text-sm text-muted-foreground hover:text-primary"
            onClick={onBack}
          >
            Назад
          </button>
        </div>
      </CardContent>
    </Card>
  )
}

function FeaturedUsers() {
  const usersQuery = useGetUsers()
  const users = usersQuery.data?.slice(0, 3).map(toMarketplaceUser) ?? []

  if (usersQuery.error) {
    return <p role="alert" className="text-sm text-destructive">{usersQuery.error.message}</p>
  }

  if (usersQuery.isLoading) {
    return <p className="text-sm text-muted-foreground">Загружаем профили...</p>
  }

  return (
    <div className="grid w-full max-w-md gap-4">
      {users.map((user, index) => (
        <Card
          key={user.id}
          className={
            index === 0
              ? "border-primary/20 bg-primary/5"
              : index === 1
                ? "border-accent/20 bg-accent/5"
                : ""
          }
        >
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-medium text-primary">
                {user.avatar}
              </div>
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-muted-foreground">Учит {user.teaches[0]}</p>
              </div>
            </div>
            <p className="mt-3 text-sm">{user.bio}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
