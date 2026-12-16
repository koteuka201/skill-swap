"use client"

import { useState } from "react"
import {
  ProfileActivity,
  type CompletedExchange,
  type Exchange,
  type GalleryItem,
} from "@/components/pages/profile/profile-activity"
import {
  AddResultDialog,
  EditProfileDialog,
  type EditableProfile,
  type NewResult,
} from "@/components/pages/profile/profile-dialogs"
import { ProfileSummary } from "@/components/pages/profile/profile-summary"
import {
  useGetPosts,
  useGetUsers,
  usePostMockPost,
  usePutMockUser,
} from "@/hooks/use-skillswap-queries"
import { toMarketplaceUser, type MarketplaceUser } from "@/lib/skillswap-demo"

type ProfileTab = "active" | "history" | "gallery"
type ProfileFields = Pick<MarketplaceUser, "name" | "email" | "faculty" | "course" | "bio">

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("active")
  const [isAddResultOpen, setIsAddResultOpen] = useState(false)
  const [newResult, setNewResult] = useState<NewResult>({ title: "", description: "" })
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false)
  const [profileOverrides, setProfileOverrides] = useState<Partial<ProfileFields>>({})
  const [editProfileChanges, setEditProfileChanges] = useState<Partial<ProfileFields>>({})
  const usersQuery = useGetUsers()
  const postsQuery = useGetPosts()
  const createPost = usePostMockPost()
  const updateProfile = usePutMockUser()
  const usersById = new Map(
    (usersQuery.data ?? []).map((user) => [user.id, toMarketplaceUser(user)]),
  )
  const profileBase = usersById.get(1)
  const profile = profileBase ? { ...profileBase, ...profileOverrides } : null
  const posts = postsQuery.data ?? []
  const firstPostByUser = posts.filter(
    (post, index) => posts.findIndex((candidate) => candidate.userId === post.userId) === index,
  )
  const partnerPosts = firstPostByUser.filter((post) => post.userId !== 1)

  const makeExchange = (post: (typeof partnerPosts)[number]): Exchange | null => {
    const partner = usersById.get(post.userId)
    if (!partner) return null
    return {
      id: post.id,
      partner: partner.name,
      partnerAvatar: partner.avatar,
      skill: `${partner.teaches[0]} / ${partner.wants[0]}`,
      status: post.id % 2 === 0 ? "pending" : "active",
      nextSession: post.id % 2 === 0 ? "Ожидает подтверждения" : "Демо-расписание",
      sessions: post.id % 2 === 0 ? 0 : post.id % 5,
    }
  }

  const activeExchanges = partnerPosts.slice(0, 2).flatMap((post) => {
    const exchange = makeExchange(post)
    return exchange ? [exchange] : []
  })
  const completedExchanges: CompletedExchange[] = partnerPosts.slice(2, 4).flatMap((post) => {
    const partner = usersById.get(post.userId)
    return partner
      ? [{
          id: post.id,
          partner: partner.name,
          skill: partner.teaches[0],
          sessions: post.id % 8,
          rating: 4 + (post.id % 2),
        }]
      : []
  })
  const gallery: GalleryItem[] = posts
    .filter((post) => post.userId === 1)
    .slice(0, 3)
    .map((post) => ({ id: post.id, title: post.title, description: post.body }))
  const editProfile: EditableProfile = {
    name: editProfileChanges.name ?? profile?.name ?? "",
    email: editProfileChanges.email ?? profile?.email ?? "",
    faculty: editProfileChanges.faculty ?? profile?.faculty ?? "",
    course: editProfileChanges.course ?? profile?.course ?? 1,
    bio: editProfileChanges.bio ?? profile?.bio ?? "",
  }
  const isLoading = usersQuery.isLoading || postsQuery.isLoading
  const error = usersQuery.error ?? postsQuery.error
  const actionError = createPost.error ?? updateProfile.error

  function handleSaveProfile() {
    updateProfile.mutate(
      { id: 1, profile: editProfile },
      {
        onSuccess: () => {
          setProfileOverrides(editProfile)
          setEditProfileChanges(editProfile)
          setIsEditProfileOpen(false)
        },
      },
    )
  }

  function handleAddResult() {
    createPost.mutate(
      { userId: 1, title: "SkillSwap demo result", body: "Mock gallery result" },
      {
        onSuccess: () => {
          setNewResult({ title: "", description: "" })
          setIsAddResultOpen(false)
        },
      },
    )
  }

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
        {actionError && (
          <p role="alert" className="mb-4 text-sm text-destructive">{actionError.message}</p>
        )}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <ProfileSummary profile={profile} onEdit={() => setIsEditProfileOpen(true)} />
          </div>
          <div className="space-y-6 lg:col-span-2">
            <ProfileActivity
              activeTab={activeTab}
              onTabChange={setActiveTab}
              activeExchanges={activeExchanges}
              completedExchanges={completedExchanges}
              gallery={gallery}
              onAddResult={() => setIsAddResultOpen(true)}
            />
          </div>
        </div>
      </main>

      <EditProfileDialog
        open={isEditProfileOpen}
        value={editProfile}
        isPending={updateProfile.isPending}
        onChange={setEditProfileChanges}
        onClose={() => setIsEditProfileOpen(false)}
        onSave={handleSaveProfile}
      />
      <AddResultDialog
        open={isAddResultOpen}
        value={newResult}
        isPending={createPost.isPending}
        onChange={setNewResult}
        onClose={() => setIsAddResultOpen(false)}
        onSave={handleAddResult}
      />
    </div>
  )
}
