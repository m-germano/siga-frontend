// src/components/layout/app-sidebar.tsx
import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '@/config/navigation'
import { useAuthStore } from '@/stores/auth.store'

export function AppSidebar() {
  const user = useAuthStore((s) => s.user)
  const role = user?.perfil

  const items = NAV_ITEMS.filter((item) => role && item.roles.includes(role as any))

  return (
    <aside className="hidden md:block w-64 border-r bg-white h-screen sticky top-0">
      <div className="h-14 border-b px-4 flex items-center font-semibold">
        Gestão Acadêmica
      </div>

      <nav className="p-3 space-y-1">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                [
                  'flex items-center gap-2 rounded px-3 py-2 text-sm',
                  isActive ? 'bg-slate-900 text-white' : 'text-slate-700 hover:bg-slate-100',
                ].join(' ')
              }
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}