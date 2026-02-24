// src/features/auth/pages/forbidden-page.tsx
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function ForbiddenPage() {
  return (
    <div className="min-h-[60vh] grid place-items-center">
      <div className="text-center space-y-3">
        <h1 className="text-2xl font-semibold">Acesso negado</h1>
        <p className="text-sm text-slate-600">
          Você não tem permissão para acessar esta área.
        </p>
        <Button asChild>
          <Link to="/">Voltar ao dashboard</Link>
        </Button>
      </div>
    </div>
  )
}