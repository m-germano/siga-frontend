// src/components/common/not-found-page.tsx
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <div className="min-h-[60vh] grid place-items-center">
      <div className="text-center space-y-3">
        <h1 className="text-2xl font-semibold">Página não encontrada</h1>
        <p className="text-sm text-slate-600">
          A rota acessada não existe.
        </p>
        <Button asChild>
          <Link to="/">Ir para o dashboard</Link>
        </Button>
      </div>
    </div>
  )
}