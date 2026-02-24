import { useAuthStore } from '@/stores/auth.store'
import { Button } from '@/components/ui/button'

export function AppHeader() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)

  return (
    <header className="h-14 border-b bg-white px-4 flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-800">Painel</p>
      </div>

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