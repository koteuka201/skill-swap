"use client"

import { useState } from "react"
import { LandingHero, LandingPanel } from "@/components/pages/landing/landing-sections"

export default function LandingPage() {
  const [showLogin, setShowLogin] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-6xl px-4 py-12 md:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <LandingHero onLogin={() => setShowLogin(true)} />
          <LandingPanel showLogin={showLogin} onCloseLogin={() => setShowLogin(false)} />
        </div>
      </main>
    </div>
  )
}
