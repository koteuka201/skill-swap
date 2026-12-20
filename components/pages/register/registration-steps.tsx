import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export type RegistrationFormData = {
  name: string
  email: string
  password: string
  university: string
  bio: string
  teachSkills: string[]
  learnSkills: string[]
}

export const skillCategories = [
  "Языки",
  "Программирование",
  "Дизайн",
  "Музыка",
  "Спорт",
  "Бизнес",
  "Наука",
  "Творчество",
]

export const skillsByCategory: Record<string, string[]> = {
  Языки: ["Английский", "Немецкий", "Французский", "Испанский", "Китайский", "Японский"],
  Программирование: ["Python", "JavaScript", "React", "Java", "C++", "SQL"],
  Дизайн: ["Figma", "Photoshop", "Illustrator", "UI/UX", "3D-моделирование"],
  Музыка: ["Гитара", "Фортепиано", "Вокал", "Барабаны", "Теория музыки"],
  Спорт: ["Йога", "Фитнес", "Плавание", "Теннис", "Шахматы"],
  Бизнес: ["Маркетинг", "Финансы", "Презентации", "Excel", "Переговоры"],
  Наука: ["Математика", "Физика", "Химия", "Биология", "Статистика"],
  Творчество: ["Рисование", "Фотография", "Видеомонтаж", "Копирайтинг", "Публичные выступления"],
}

export function RegistrationProgress({ step }: { step: number }) {
  return (
    <div className="mb-8 flex justify-center gap-2">
      {[1, 2, 3].map((currentStep) => (
        <div
          key={currentStep}
          className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors ${
            currentStep < step
              ? "border-primary bg-primary text-primary-foreground"
              : currentStep === step
                ? "border-primary text-primary"
                : "border-border text-muted-foreground"
          }`}
        >
          {currentStep < step ? <Check className="h-5 w-5" /> : currentStep}
        </div>
      ))}
    </div>
  )
}

export function PersonalInfoStep({
  values,
  onChange,
}: {
  values: RegistrationFormData
  onChange: (field: "name" | "email" | "password" | "university" | "bio", value: string) => void
}) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Личные данные</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Имя и фамилия</Label>
          <Input
            id="name"
            placeholder="Иван Иванов"
            value={values.name}
            onChange={(event) => onChange("name", event.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="university">Университет</Label>
          <Input
            id="university"
            placeholder="МГУ им. Ломоносова"
            value={values.university}
            onChange={(event) => onChange("university", event.target.value)}
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email университета</Label>
        <Input
          id="email"
          type="email"
          placeholder="ivan@university.edu"
          value={values.email}
          onChange={(event) => onChange("email", event.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Пароль</Label>
        <Input
          id="password"
          type="password"
          placeholder="Минимум 8 символов"
          value={values.password}
          onChange={(event) => onChange("password", event.target.value)}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="bio">О себе</Label>
        <Textarea
          id="bio"
          placeholder="Расскажите немного о себе и своих интересах..."
          rows={3}
          value={values.bio}
          onChange={(event) => onChange("bio", event.target.value)}
        />
      </div>
    </div>
  )
}

export function SkillSelectionStep({
  title,
  description,
  selectedSkills,
  activeCategory,
  variant,
  onCategoryChange,
  onSelectedSkillsChange,
}: {
  title: string
  description: string
  selectedSkills: string[]
  activeCategory: string
  variant: "primary" | "accent"
  onCategoryChange: (category: string) => void
  onSelectedSkillsChange: (skills: string[]) => void
}) {
  function toggleSkill(skill: string) {
    onSelectedSkillsChange(
      selectedSkills.includes(skill)
        ? selectedSkills.filter((selected) => selected !== skill)
        : [...selectedSkills, skill],
    )
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {skillCategories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </Button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {skillsByCategory[activeCategory]?.map((skill) => (
          <Button
            key={skill}
            variant={selectedSkills.includes(skill) ? "default" : "outline"}
            size="sm"
            onClick={() => toggleSkill(skill)}
          >
            {selectedSkills.includes(skill) && <Check className="mr-1 h-3 w-3" />}
            {skill}
          </Button>
        ))}
      </div>

      {selectedSkills.length > 0 && (
        <div className="rounded-lg bg-muted p-4">
          <p className="text-sm font-medium">Выбрано: {selectedSkills.length}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {selectedSkills.map((skill) => (
              <span
                key={skill}
                className={`inline-flex items-center rounded-full px-3 py-1 text-xs ${
                  variant === "primary"
                    ? "bg-primary/10 text-primary"
                    : "bg-accent/20 text-accent-foreground"
                }`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
