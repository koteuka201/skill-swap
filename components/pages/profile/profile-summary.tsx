"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Coins,
  Edit2,
  LogOut,
  Settings,
  Star,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { EditProfileDialog, type EditableProfile } from "@/components/pages/profile/profile-dialogs"
import type { MarketplaceUser } from "@/lib/skillswap-demo"

export function ProfileSummary({
  profile,
  onProfileSaved,
}: {
  profile: MarketplaceUser
  onProfileSaved: (profile: EditableProfile) => void
}) {
  const [isEditOpen, setIsEditOpen] = useState(false)

  return (
    <>
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-semibold text-primary">
              {profile.avatar}
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Редактировать профиль"
              onClick={() => setIsEditOpen(true)}
            >
              <Edit2 className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-4">
            <h1 className="text-xl font-bold">{profile.name}</h1>
            <p className="text-sm text-muted-foreground">{profile.email}</p>
            <p className="mt-1 text-sm text-muted-foreground">
              {profile.faculty}, {profile.course} курс
            </p>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-chart-4 text-chart-4" />
              <span className="font-medium">{profile.rating}</span>
              <span className="text-sm text-muted-foreground">({profile.reviews})</span>
            </div>
            <div className="flex items-center gap-1 text-chart-4">
              <Coins className="h-4 w-4" />
              <span className="font-medium">{profile.coins}</span>
            </div>
          </div>

          <div className="mt-6 space-y-4 border-t border-border pt-4">
            <SkillList label="ПРЕДЛАГАЮ" skills={profile.teaches} variant="primary" />
            <SkillList label="ИЩУ" skills={profile.wants} variant="accent" />
          </div>

          <div className="mt-6 space-y-2 border-t border-border pt-4">
            <Button variant="outline" className="w-full justify-start">
              <Settings className="mr-2 h-4 w-4" />
              Настройки
            </Button>
            <Link href="/">
              <Button variant="ghost" className="w-full justify-start text-muted-foreground">
                <LogOut className="mr-2 h-4 w-4" />
                Выйти
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
      <EditProfileDialog
        open={isEditOpen}
        value={profile}
        onClose={() => setIsEditOpen(false)}
        onSaved={onProfileSaved}
      />
    </>
  )
}

function SkillList({
  label,
  skills,
  variant,
}: {
  label: string
  skills: string[]
  variant: "primary" | "accent"
}) {
  const labelClass = variant === "primary" ? "text-primary" : "text-accent-foreground"
  const tagClass =
    variant === "primary"
      ? "bg-primary/10 text-primary"
      : "bg-accent/10 text-accent-foreground"

  return (
    <div>
      <span className={`text-xs font-medium ${labelClass}`}>{label}</span>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {skills.map((skill) => (
          <span key={skill} className={`rounded-full px-2.5 py-1 text-xs ${tagClass}`}>
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}
