"use client"

import { useState } from "react"
import { ProfileActivity } from "@/components/pages/profile/profile-activity"
import { ProfileSummary } from "@/components/pages/profile/profile-summary"
import { useGetPosts, useGetUsers } from "@/hooks/use-skillswap-queries"
import { toMarketplaceUser, type MarketplaceUser } from "@/lib/skillswap-demo"

type ProfileFields = Pick<MarketplaceUser, "name" | "email" | "faculty" | "course" | "bio">

export default function ProfilePage() {
  const [profileOverrides, setProfileOverrides] = useState<Partial<ProfileFields>>({})
  const usersQuery = useGetUsers()
  const postsQuery = useGetPosts()
  const usersById = new Map(
    (usersQuery.data ?? []).map((user) => [user.id, toMarketplaceUser(user)]),
  )
  const profileBase = usersById.get(1)
  const profile = profileBase ? { ...profileBase, ...profileOverrides } : null
  const isLoading = usersQuery.isLoading || postsQuery.isLoading
  const error = usersQuery.error ?? postsQuery.error

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <main className="mx-auto max-w-4xl px-4 py-12 text-center text-muted-foreground">
          Загружаем профиль...
        </main>
      </div>
    )
  }

  if (error || !profile) {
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
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <ProfileSummary
              profile={profile}
              onProfileSaved={(value) => setProfileOverrides(value)}
            />
          </div>
          <div className="space-y-6 lg:col-span-2">
            <ProfileActivity
              posts={postsQuery.data ?? []}
              users={usersQuery.data ?? []}
            />
          </div>
        </div>
      </main>
    </div>
  )
}
