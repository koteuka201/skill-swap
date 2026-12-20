"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { X } from "lucide-react"
import { usePostMockPost, usePutMockUser } from "@/hooks/use-skillswap-queries"

export type EditableProfile = {
  name: string
  email: string
  faculty: string
  course: number
  bio: string
}

type NewResult = {
  title: string
  description: string
}

export function EditProfileDialog({
  open,
  value,
  onClose,
  onSaved,
}: {
  open: boolean
  value: EditableProfile
  onClose: () => void
  onSaved: (value: EditableProfile) => void
}) {
  const [formValue, setFormValue] = useState(value)
  const updateProfile = usePutMockUser()

  function handleSave() {
    updateProfile.mutate(
      { id: 1, profile: formValue },
      {
        onSuccess: () => {
          onSaved(formValue)
          onClose()
        },
      },
    )
  }

  if (!open) return null

  return (
    <DialogFrame title="Редактировать профиль" onClose={onClose}>
      {updateProfile.error && (
        <p role="alert" className="mb-4 text-sm text-destructive">
          {updateProfile.error.message}
        </p>
      )}
      <FieldGroup>
        <Field>
          <FieldLabel>Имя</FieldLabel>
          <Input value={formValue.name} onChange={(event) => setFormValue({ ...formValue, name: event.target.value })} />
        </Field>
        <Field>
          <FieldLabel>Email</FieldLabel>
          <Input type="email" value={formValue.email} onChange={(event) => setFormValue({ ...formValue, email: event.target.value })} />
        </Field>
        <Field>
          <FieldLabel>Факультет</FieldLabel>
          <Input value={formValue.faculty} onChange={(event) => setFormValue({ ...formValue, faculty: event.target.value })} />
        </Field>
        <Field>
          <FieldLabel>Курс</FieldLabel>
          <Input
            type="number"
            min={1}
            max={6}
            value={formValue.course}
            onChange={(event) => setFormValue({ ...formValue, course: Number(event.target.value) })}
          />
        </Field>
        <Field>
          <FieldLabel>О себе</FieldLabel>
          <Textarea rows={3} value={formValue.bio} onChange={(event) => setFormValue({ ...formValue, bio: event.target.value })} />
        </Field>
      </FieldGroup>
      <div className="mt-6 flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onClose}>Отмена</Button>
        <Button className="flex-1" onClick={handleSave} disabled={updateProfile.isPending}>
          {updateProfile.isPending ? "Сохраняем..." : "Сохранить"}
        </Button>
      </div>
    </DialogFrame>
  )
}

export function AddResultDialog({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [value, setValue] = useState<NewResult>({ title: "", description: "" })
  const createPost = usePostMockPost()

  function handleSave() {
    createPost.mutate(
      { userId: 1, title: "SkillSwap demo result", body: "Mock gallery result" },
      {
        onSuccess: () => {
          setValue({ title: "", description: "" })
          onClose()
        },
      },
    )
  }

  if (!open) return null

  return (
    <DialogFrame title="Добавить результат" onClose={onClose}>
      {createPost.error && (
        <p role="alert" className="mb-4 text-sm text-destructive">
          {createPost.error.message}
        </p>
      )}
      <FieldGroup>
        <Field>
          <FieldLabel>Название работы</FieldLabel>
          <Input
            placeholder="Например: Мой первый сайт"
            value={value.title}
            onChange={(event) => setValue({ ...value, title: event.target.value })}
          />
        </Field>
        <Field>
          <FieldLabel>Комментарий</FieldLabel>
          <Textarea
            placeholder="Расскажите, как появился этот результат..."
            rows={3}
            value={value.description}
            onChange={(event) => setValue({ ...value, description: event.target.value })}
          />
        </Field>
      </FieldGroup>
      <div className="mt-6 flex gap-3">
        <Button variant="outline" className="flex-1" onClick={onClose}>Отмена</Button>
        <Button className="flex-1" onClick={handleSave} disabled={createPost.isPending || !value.title.trim()}>
          {createPost.isPending ? "Добавляем..." : "Добавить"}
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
