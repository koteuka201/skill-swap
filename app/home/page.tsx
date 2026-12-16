"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { UserCard } from "@/components/pages/home/user-card"
import { UserFilters, categorySkills } from "@/components/pages/home/user-filters"
import { useGetUsers } from "@/hooks/use-skillswap-queries"
import { toMarketplaceUser } from "@/lib/skillswap-demo"

export default function HomePage() {
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("Все")
  const usersQuery = useGetUsers()
  const users = usersQuery.data?.map(toMarketplaceUser) ?? []

  const filteredUsers = users.filter((user) => {
    const normalizedSearch = search.toLowerCase()
    const matchesSearch =
      normalizedSearch === "" ||
      user.name.toLowerCase().includes(normalizedSearch) ||
      user.teaches.some((skill) => skill.toLowerCase().includes(normalizedSearch)) ||
      user.wants.some((skill) => skill.toLowerCase().includes(normalizedSearch))

    if (activeCategory === "Все") return matchesSearch

    const skills = categorySkills[activeCategory] ?? []
    return (
      matchesSearch &&
      user.teaches.some((skill) =>
        skills.some((categorySkill) =>
          skill.toLowerCase().includes(categorySkill.toLowerCase()),
        ),
      )
    )
  })

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-6xl px-4 py-6 md:py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold md:text-3xl">Найти навык</h1>
          <p className="mt-1 text-muted-foreground">
            Найди человека с нужными навыками для обмена
          </p>
        </div>

        <UserFilters
          search={search}
          activeCategory={activeCategory}
          onSearchChange={setSearch}
          onCategoryChange={setActiveCategory}
        />

        {usersQuery.isLoading ? (
          <p className="py-12 text-center text-muted-foreground">Загружаем профили...</p>
        ) : usersQuery.error ? (
          <p role="alert" className="py-12 text-center text-destructive">
            {usersQuery.error.message}
          </p>
        ) : filteredUsers.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredUsers.map((user) => <UserCard key={user.id} user={user} />)}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">Ничего не найдено</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Попробуйте изменить параметры поиска
              </p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}
