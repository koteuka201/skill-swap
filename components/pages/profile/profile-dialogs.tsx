import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { X } from "lucide-react"

export type EditableProfile = {
  name: string
  email: string
  faculty: string
  course: number
  bio: string
}

export type NewResult = {
  title: string
  description: string
}

export function EditProfileDialog({
  open,
  value,
  isPending,
  onChange,
  onClose,
  onSave,
}: {
  open: boolean
  value: EditableProfile
  isPending: boolean
  onChange: (value: EditableProfile) => void
  onClose: () => void
  onSave: () => void
}) {
  if (!open) return null

  return (
    <DialogFrame title="Редактировать профиль" onClose={onClose}>
      <FieldGroup>
        <Field>
          <FieldLabel>Имя</FieldLabel>
          <Input value={value.name} onChange={(event) => onChange({ ...value, name: event.target.value })} />
        </Field>
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input type="email" value={value.email} onChange={(event) => onChange({ ...value, email: event.target.value })} />
        </Field>
        <Field>
          <FieldLabel>Факультет</FieldLabel>
          <Input value={value.faculty} onChange={(event) => onChange({ ...value, faculty: event.target.value })} />
        </Field>
        <Field>
          <FieldLabel>Курс</FieldLabel>
          <Input
            type="number"
            min={1}
            max={6}
            value={value.course}
            onChange={(event) => onChange({ ...value, course: Number(event.target.value) })}
          />
        </Field>
        <Field>
          <FieldLabel>О себе</FieldLabel>
          <Textarea rows={3} value={value.bio} onChange={(event) => onChange({ ...value, bio: event.target.value })} />
        </Field>
      </FieldGroup>
      <div className="mt-6 flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onClose}>Отмена</Button>
        <Button className="flex-1" onClick={onSave} disabled={isPending}>
          {isPending ? "Сохраняем..." : "Сохранить"}
        </Button>
      </div>
    </DialogFrame>
  )
}

export function AddResultDialog({
  open,
  value,
  isPending,
  onChange,
  onClose,
  onSave,
}: {
  open: boolean
  value: NewResult
  isPending: boolean
  onChange: (value: NewResult) => void
  onClose: () => void
  onSave: () => void
}) {
  if (!open) return null

  return (
    <DialogFrame title="Добавить результат" onClose={onClose}>
      <FieldGroup>
        <Field>
          <FieldLabel>Название работы</FieldLabel>
          <Input
            placeholder="Например: Мой первый сайт"
            value={value.title}
            onChange={(event) => onChange({ ...value, title: event.target.value })}
          />
        </Field>
        <Field>
          <FieldLabel>Комментарий</FieldLabel>
          <Textarea
            placeholder="Расскажите, как появился этот результат..."
            rows={3}
            value={value.description}
            onChange={(event) => onChange({ ...value, description: event.target.value })}
          />
        </Field>
      </FieldGroup>
      <div className="mt-6 flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onClose}>Отмена</Button>
        <Button className="flex-1" onClick={onSave} disabled={isPending || !value.title.trim()}>
          {isPending ? "Добавляем..." : "Добавить"}
        </Button>
      </div>
    </DialogFrame>
  )
}

function DialogFrame({
  title,
  onClose,
  children,
}: {
  title: string
  onClose: () => void
  children: React.ReactNode
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <button
        type="button"
        aria-label="Закрыть диалог"
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 mx-4 w-full max-w-md rounded-xl bg-card p-6 shadow-lg">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            type="button"
            aria-label="Закрыть диалог"
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}
