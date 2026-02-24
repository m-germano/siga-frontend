// src/config/roles.ts
export const ROLES = {
  ADMIN: 'ADMIN',
  SECRETARIA: 'SECRETARIA',
  COORDENADOR: 'COORDENADOR',
  PROFESSOR: 'PROFESSOR',
  ALUNO: 'ALUNO',
} as const

export type UserRole = (typeof ROLES)[keyof typeof ROLES]