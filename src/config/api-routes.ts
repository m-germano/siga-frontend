// src/config/api-routes.ts
export const API_ROUTES = {
  auth: {
    login: '/auth/login',
    me: '/auth/me', // opcional, se existir
  },

  alunos: '/alunos',
  cursos: '/cursos',
  departamentos: '/departamentos',
  disciplinas: '/disciplinas',
  grades: '/grades',
  matriculasCurso: '/matriculas-curso',
  matriculasDisciplina: '/matriculas-disciplina',
  ofertas: '/ofertas',
  periodosLetivos: '/periodos-letivos',
  pessoas: '/pessoas',
  professores: '/professores',
  salas: '/salas',
  turmas: '/turmas',
  usuarios: '/usuarios',
} as const