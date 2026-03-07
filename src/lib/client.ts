import axios, {
  AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
} from 'axios'

import { env } from '@/config/env'
import { API_ROUTES } from '@/config/api-routes'
import { readPersistedAuth } from '@/lib/auth-session'

export type Id = string
export type QueryParams = Record<string, string | number | boolean | null | undefined>

export type ApiListResponse<T> =
  | T[]
  | {
      items: T[]
      meta?: {
        page: number
        limit: number
        total: number
        totalPages: number
      }
    }

export type LoginPayload = {
  login: string
  senha: string
}

export type LoginResult = {
  token: string
  user: {
    id: string
    nome?: string
    email?: string
    perfil: string
  } | null
}

export type ApiErrorPayload = {
  message?: string
  error?: string
  details?: unknown
}

let unauthorizedHandler: (() => void) | null = null

export function setUnauthorizedHandler(handler: () => void) {
  unauthorizedHandler = handler
}

function normalizeBaseUrl(value: string | undefined) {
  const raw = (value ?? '').trim()

  if (!raw) {
    return ''
  }

  const noTrailingSlash = raw.replace(/\/+$/, '')
  return noTrailingSlash.replace(/\/api$/, '')
}

const api: AxiosInstance = axios.create({
  baseURL: normalizeBaseUrl(env.API_URL),
  timeout: env.API_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const { token } = readPersistedAuth()

  if (token) {
    config.headers = config.headers ?? {}
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorPayload>) => {
    if (error.response?.status === 401) {
      unauthorizedHandler?.()
    }

    return Promise.reject(error)
  }
)

function unwrap<T>(response: AxiosResponse<T>): T {
  return response.data
}

async function request<T>(config: AxiosRequestConfig): Promise<T> {
  const response = await api.request<T>(config)
  return unwrap(response)
}

function normalizeLoginResponse(payload: unknown): LoginResult {
  const root = (payload as any)?.data ?? payload

  const token = root?.token ?? root?.accessToken ?? root?.jwt ?? null
  const rawUser = root?.user ?? root?.usuario ?? null

  if (!token || typeof token !== 'string') {
    throw new Error('Token JWT não encontrado na resposta de login.')
  }

  const user = rawUser
    ? {
        id: String(rawUser.id ?? rawUser.userId ?? rawUser.id_usuario ?? ''),
        nome: rawUser.nome ?? rawUser.pessoa?.nome ?? rawUser.name ?? undefined,
        email: rawUser.email ?? rawUser.pessoa?.email ?? undefined,
        perfil: String(rawUser.perfil ?? rawUser.role ?? 'ALUNO'),
      }
    : null

  return { token, user }
}

function createCrudResource<T = unknown, TCreate = Partial<T>, TUpdate = Partial<T>>(path: string) {
  return {
    path,

    list(params?: QueryParams) {
      return request<ApiListResponse<T>>({
        method: 'GET',
        url: path,
        params,
      })
    },

    getById(id: Id, params?: QueryParams) {
      return request<T>({
        method: 'GET',
        url: `${path}/${id}`,
        params,
      })
    },

    create(payload: TCreate) {
      return request<T>({
        method: 'POST',
        url: path,
        data: payload,
      })
    },

    update(id: Id, payload: TUpdate) {
      return request<T>({
        method: 'PUT',
        url: `${path}/${id}`,
        data: payload,
      })
    },

    patch(id: Id, payload: Partial<TUpdate>) {
      return request<T>({
        method: 'PATCH',
        url: `${path}/${id}`,
        data: payload,
      })
    },

    remove(id: Id) {
      return request<{ message?: string }>({
        method: 'DELETE',
        url: `${path}/${id}`,
      })
    },
  }
}

export const client = {
  raw: api,

  auth: {
    async login(payload: LoginPayload) {
      const data = await request<any>({
        method: 'POST',
        url: API_ROUTES.auth.login,
        data: payload,
      })

      return normalizeLoginResponse(data)
    },

    me() {
      return request<any>({
        method: 'GET',
        url: API_ROUTES.auth.me,
      })
    },
  },

  alunos: createCrudResource(API_ROUTES.alunos),
  cursos: createCrudResource(API_ROUTES.cursos),
  departamentos: createCrudResource(API_ROUTES.departamentos),
  disciplinas: createCrudResource(API_ROUTES.disciplinas),
  grades: createCrudResource(API_ROUTES.grades),
  matriculasCurso: createCrudResource(API_ROUTES.matriculasCurso),

  matriculasDisciplina: {
    ...createCrudResource(API_ROUTES.matriculasDisciplina),
    cancelar(id: Id) {
      return request({
        method: 'PATCH',
        url: `${API_ROUTES.matriculasDisciplina}/${id}/cancelar`,
      })
    },
  },

  ofertas: {
    ...createCrudResource(API_ROUTES.ofertas),
    changeStatus(id: Id, status: string) {
      return request({
        method: 'PATCH',
        url: `${API_ROUTES.ofertas}/${id}/status`,
        data: { status },
      })
    },
  },

  periodosLetivos: createCrudResource(API_ROUTES.periodosLetivos),
  pessoas: createCrudResource(API_ROUTES.pessoas),
  professores: createCrudResource(API_ROUTES.professores),
  salas: createCrudResource(API_ROUTES.salas),

  turmas: {
    ...createCrudResource(API_ROUTES.turmas),
    changeStatus(id: Id, status: string) {
      return request({
        method: 'PATCH',
        url: `${API_ROUTES.turmas}/${id}/status`,
        data: { status },
      })
    },
  },

  usuarios: createCrudResource(API_ROUTES.usuarios),
}

export { api }
export type ApiClient = typeof client
