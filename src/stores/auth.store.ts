// src/stores/auth.store.ts
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { AUTH_STORAGE_KEY } from '@/lib/auth-session'
import { client, type LoginPayload } from '@/lib/client'

type AuthUser = {
  id: string
  nome?: string
  email?: string
  perfil: string
}

type AuthState = {
  token: string | null
  user: AuthUser | null
  hydrated: boolean

  isAuthenticated: () => boolean

  setSession: (token: string, user: AuthUser | null) => void
  clearSession: () => void
  setHydrated: (value: boolean) => void

  login: (payload: LoginPayload) => Promise<void>
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      hydrated: false,

      isAuthenticated: () => Boolean(get().token),

      setSession: (token, user) => set({ token, user }),

      clearSession: () => set({ token: null, user: null }),

      setHydrated: (value) => set({ hydrated: value }),

      login: async (payload) => {
        const result = await client.auth.login(payload)
        set({
          token: result.token,
          user: result.user,
        })
      },

      logout: () => {
        set({ token: null, user: null })
      },
    }),
    {
      name: AUTH_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        token: state.token,
        user: state.user,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true)
      },
    }
  )
)