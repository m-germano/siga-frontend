const API_PREFIX = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '')

const withApi = (path: string) => `${API_PREFIX}${path.startsWith('/') ? path : `/${path}`}`

export const API_ROUTES = {
  auth: {
    login: withApi('/auth/login'),
    me: withApi('/auth/me'),
  },

  alunos: withApi('/alunos'),
  cursos: withApi('/cursos'),
  departamentos: withApi('/departamentos'),
  disciplinas: withApi('/disciplinas'),
  grades: withApi('/grades'),
  matriculasCurso: withApi('/matriculas-curso'),
  matriculasDisciplina: withApi('/matriculas-disciplina'),
  ofertas: withApi('/ofertas'),
  periodosLetivos: withApi('/periodos-letivos'),
  pessoas: withApi('/pessoas'),
  professores: withApi('/professores'),
  salas: withApi('/salas'),
  turmas: withApi('/turmas'),
  usuarios: withApi('/usuarios'),
} as const