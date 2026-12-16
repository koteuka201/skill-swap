"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  PersonalInfoStep,
  RegistrationProgress,
  SkillSelectionStep,
  type RegistrationFormData,
} from "@/components/pages/register/registration-steps"
import { usePostMockUser } from "@/hooks/use-skillswap-queries"

export default function RegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const createUser = usePostMockUser()
  const [formData, setFormData] = useState<RegistrationFormData>({
    name: "",
    email: "",
    password: "",
    university: "",
    bio: "",
    teachSkills: [],
    learnSkills: [],
  })
  const [activeCategory, setActiveCategory] = useState("Языки")

  function toggleSkill(skill: string, type: "teach" | "learn") {
    const key = type === "teach" ? "teachSkills" : "learnSkills"
    setFormData((previous) => ({
      ...previous,
      [key]: previous[key].includes(skill)
        ? previous[key].filter((selected) => selected !== skill)
        : [...previous[key], skill],
    }))
  }

  function handleRegister() {
    createUser.mutate(undefined, { onSuccess: () => router.push("/home") })
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-2xl px-4 py-8 md:py-12">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">Создание профиля</h1>
          <p className="mt-2 text-muted-foreground">Шаг {step} из 3</p>
        </div>

        <RegistrationProgress step={step} />

        <Card>
          <CardContent className="p-6 md:p-8">
            {createUser.error && (
              <p role="alert" className="mb-4 text-sm text-destructive">
                {createUser.error.message}
              </p>
            )}

            {step === 1 && (
              <PersonalInfoStep
                values={formData}
                onChange={(field, value) =>
                  setFormData((previous) => ({ ...previous, [field]: value }))
                }
              />
            )}
            {step === 2 && (
              <SkillSelectionStep
                title="Чему вы можете научить?"
                description="Выберите навыки, которыми готовы поделиться"
                selectedSkills={formData.teachSkills}
                activeCategory={activeCategory}
                variant="primary"
                onCategoryChange={setActiveCategory}
                onToggleSkill={(skill) => toggleSkill(skill, "teach")}
              />
            )}
            {step === 3 && (
              <SkillSelectionStep
                title="Чему хотите научиться?"
                description="Выберите навыки, которые хотите освоить"
                selectedSkills={formData.learnSkills}
                activeCategory={activeCategory}
                variant="accent"
                onCategoryChange={setActiveCategory}
                onToggleSkill={(skill) => toggleSkill(skill, "learn")}
              />
            )}

            <div className="mt-8 flex justify-between">
              <Button
                variant="outline"
                onClick={() => setStep((current) => current - 1)}
                disabled={step === 1}
              >
                <ChevronLeft className="mr-1 h-4 w-4" />
                Назад
              </Button>

              {step < 3 ? (
                <Button onClick={() => setStep((current) => current + 1)}>
                  Далее
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              ) : (
                <Button onClick={handleRegister} disabled={createUser.isPending}>
                  {createUser.isPending ? "Создаём профиль..." : "Завершить регистрацию"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
