// src/lib/auth-session.ts
export const AUTH_STORAGE_KEY = 'gestao-academica-auth'

export type PersistedAuthUser = {
  id: string
  nome?: string
  email?: string
  perfil: string
}

type PersistedStoreShape = {
  state?: {
    token?: string | null
    user?: PersistedAuthUser | null
  }
}

export function readPersistedAuth() {
  if (typeof window === 'undefined') {
    return { token: null as string | null, user: null as PersistedAuthUser | null }
  }

  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY)
    if (!raw) return { token: null, user: null }

    const parsed = JSON.parse(raw) as PersistedStoreShape
    return {
      token: parsed?.state?.token ?? null,
      user: parsed?.state?.user ?? null,
    }
  } catch {
    return { token: null, user: null }
  }
}