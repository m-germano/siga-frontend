// src/components/common/page-placeholder.tsx
type Props = { title: string }

export function PagePlaceholder({ title }: Props) {
  return (
    <div className="space-y-2">
      <h1 className="text-xl font-semibold">{title}</h1>
      <p className="text-sm text-slate-600">Página em construção.</p>
    </div>
  )
}