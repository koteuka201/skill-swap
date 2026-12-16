import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export const skillCategories = ["Все", "Языки", "IT", "Дизайн", "Музыка", "Наука", "Бизнес"]

export const categorySkills: Record<string, string[]> = {
  Языки: ["Английский", "Французский", "Немецкий"],
  IT: ["Python", "JavaScript", "React", "SQL"],
  Дизайн: ["Figma", "UI/UX", "Illustrator", "Photoshop"],
  Музыка: ["Гитара", "Вокал", "Теория музыки", "Фортепиано"],
  Наука: ["Математика", "Физика", "Статистика", "Химия"],
  Бизнес: ["Excel", "Финансы", "Презентации", "Маркетинг"],
}

type UserFiltersProps = {
  search: string
  activeCategory: string
  onSearchChange: (value: string) => void
  onCategoryChange: (category: string) => void
}

export function UserFilters({
  search,
  activeCategory,
  onSearchChange,
  onCategoryChange,
}: UserFiltersProps) {
  return (
    <>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Поиск по навыкам или имени..."
            className="pl-10"
          />
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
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
    </>
  )
}
