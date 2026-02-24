// src/app/router.tsx
import { createBrowserRouter } from 'react-router-dom'

import { ProtectedRoute } from '@/components/auth/protected-route'
import { RoleRoute } from '@/components/auth/role-route'
import { AppShell } from '@/components/layout/app-shell'
import { PagePlaceholder } from '@/components/common/page-placeholder'
import { NotFoundPage } from '@/components/common/not-found-page'

import { LoginPage } from '@/features/auth/pages/login-page'
import { ForbiddenPage } from '@/features/auth/pages/forbidden-page'
import { ProfilePage } from '@/features/auth/pages/profile-page'
import { DashboardHomePage } from '@/features/dashboard/pages/dashboard-home'
import { AlunosPage } from '@/features/alunos/pages/alunos-page'

import { ROLES } from '@/config/roles'

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },

  {
    element: <ProtectedRoute />,
    children: [
      { path: '/403', element: <ForbiddenPage /> },

      {
        path: '/',
        element: <AppShell />,
        children: [
          { index: true, element: <DashboardHomePage /> },
          { path: 'me', element: <ProfilePage /> },

          {
            element: (
              <RoleRoute
                allowedRoles={[ROLES.ADMIN, ROLES.SECRETARIA, ROLES.COORDENADOR]}
              />
            ),
            children: [
              { path: 'alunos', element: <AlunosPage /> },
              { path: 'professores', element: <PagePlaceholder title="Professores" /> },
              { path: 'cursos', element: <PagePlaceholder title="Cursos" /> },
              { path: 'disciplinas', element: <PagePlaceholder title="Disciplinas" /> },
              { path: 'turmas', element: <PagePlaceholder title="Turmas" /> },
              { path: 'usuarios', element: <PagePlaceholder title="Usuários" /> },
            ],
          },

          {
            element: (
              <RoleRoute
                allowedRoles={[ROLES.ADMIN, ROLES.SECRETARIA, ROLES.COORDENADOR, ROLES.PROFESSOR]}
              />
            ),
            children: [
              { path: 'ofertas', element: <PagePlaceholder title="Ofertas" /> },
            ],
          },

          {
            element: <RoleRoute allowedRoles={[ROLES.ADMIN, ROLES.SECRETARIA]} />,
            children: [{ path: 'salas', element: <PagePlaceholder title="Salas" /> }],
          },
          {
            element: <RoleRoute allowedRoles={[ROLES.ADMIN, ROLES.SECRETARIA]} />,
            children: [{ path: 'matriculas', element: <PagePlaceholder title="Matriculas" /> }],
          },
        ],
      },

      { path: '*', element: <NotFoundPage /> },
    ],
  },
])