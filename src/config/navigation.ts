// src/config/navigation.ts
import { ROLES, type UserRole } from '@/config/roles'
import {
  BookOpen,
  CalendarDays,
  ClipboardList,
  DoorOpen,
  GraduationCap,
  Home,
  LayoutList,
  School,
  Users,
  UserCog,
} from 'lucide-react'

export type NavItem = {
  label: string
  path: string
  icon: any
  roles: UserRole[]
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Dashboard',
    path: '/',
    icon: Home,
    roles: [ROLES.ADMIN, ROLES.SECRETARIA, ROLES.COORDENADOR, ROLES.PROFESSOR, ROLES.ALUNO],
  },
  {
  label: 'Meu Perfil',
  path: '/me',
  icon: Users, 
  roles: [ROLES.ADMIN, ROLES.SECRETARIA, ROLES.COORDENADOR, ROLES.PROFESSOR, ROLES.ALUNO],
},
  {
    label: 'Alunos',
    path: '/alunos',
    icon: Users,
    roles: [ROLES.ADMIN, ROLES.SECRETARIA, ROLES.COORDENADOR],
  },
  {
    label: 'Professores',
    path: '/professores',
    icon: GraduationCap,
    roles: [ROLES.ADMIN, ROLES.SECRETARIA, ROLES.COORDENADOR],
  },
  {
    label: 'Cursos',
    path: '/cursos',
    icon: School,
    roles: [ROLES.ADMIN, ROLES.COORDENADOR],
  },
  {
    label: 'Disciplinas',
    path: '/disciplinas',
    icon: BookOpen,
    roles: [ROLES.ADMIN, ROLES.COORDENADOR],
  },
  {
    label: 'Turmas',
    path: '/turmas',
    icon: LayoutList,
    roles: [ROLES.ADMIN, ROLES.SECRETARIA, ROLES.COORDENADOR],
  },
  {
    label: 'Ofertas',
    path: '/ofertas',
    icon: CalendarDays,
    roles: [ROLES.ADMIN, ROLES.SECRETARIA, ROLES.COORDENADOR, ROLES.PROFESSOR],
  },
  {
    label: 'Matrículas',
    path: '/matriculas',
    icon: ClipboardList,
    roles: [ROLES.ADMIN, ROLES.SECRETARIA, ROLES.COORDENADOR],
  },
  {
    label: 'Salas',
    path: '/salas',
    icon: DoorOpen,
    roles: [ROLES.ADMIN, ROLES.SECRETARIA],
  },
  {
    label: 'Usuários',
    path: '/usuarios',
    icon: UserCog,
    roles: [ROLES.ADMIN],
  },
]