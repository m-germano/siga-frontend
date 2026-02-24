// src/components/layout/app-header.tsx
import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/stores/auth.store'

export function AppHeader() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)

  return (
    <header className="h-14 border-b bg-white px-4 flex items-center justify-between">
      <div className="text-sm font-medium">Painel</div>

      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-sm font-medium">{user?.nome ?? user?.email ?? 'Usuário'}</p>
          <p className="text-xs text-slate-500">{user?.perfil ?? '-'}</p>
        </div>
        <Button variant="outline" onClick={logout}>
          Sair
        </Button>
      </div>
    </header>
  )
}