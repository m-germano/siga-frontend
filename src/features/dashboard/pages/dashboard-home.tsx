// src/features/dashboard/pages/dashboard-home-page.tsx
import { useMemo } from 'react'
import { useAuthStore } from '@/stores/auth.store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { NAV_ITEMS } from '@/config/navigation'

export function DashboardHomePage() {
  const user = useAuthStore((s) => s.user)

  const visibleModules = useMemo(() => {
    if (!user?.perfil) return []
    return NAV_ITEMS.filter((item) => item.roles.includes(user.perfil as any))
  }, [user?.perfil])

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <p className="text-sm text-slate-600 mt-1">
          Bem-vindo{user?.nome ? `, ${user.nome}` : ''}. Perfil atual: {user?.perfil ?? '-'}.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Resumo de acesso</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-700">
          Você possui acesso a <strong>{visibleModules.length}</strong> módulo(s).
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {visibleModules.map((item) => {
          const Icon = item.icon
          return (
            <Card key={item.path}>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-600">
                Módulo disponível para o perfil {user?.perfil}.
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}