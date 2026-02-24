// src/features/auth/pages/profile-page.tsx
import { useAuthStore } from '@/stores/auth.store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function ProfilePage() {
  const user = useAuthStore((s) => s.user)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold">Meu perfil</h1>
        <p className="text-sm text-slate-600">
          Informações do usuário autenticado.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Dados da sessão</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div><strong>ID:</strong> {user?.id ?? '-'}</div>
          <div><strong>Nome:</strong> {user?.nome ?? '-'}</div>
          <div><strong>E-mail:</strong> {user?.email ?? '-'}</div>
          <div><strong>Perfil:</strong> {user?.perfil ?? '-'}</div>
        </CardContent>
      </Card>
    </div>
  )
}