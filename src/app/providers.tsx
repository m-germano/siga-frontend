import { PropsWithChildren, useEffect } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'

import { queryClient } from '@/app/query-client'
import { setUnauthorizedHandler } from '@/lib/client'
import { useAuthStore } from '@/stores/auth.store'

export function AppProviders({ children }: PropsWithChildren) {
  useEffect(() => {
    setUnauthorizedHandler(() => {
      const state = useAuthStore.getState()
      if (state.token) {
        state.clearSession()
        if (window.location.pathname !== '/login') {
          window.location.href = '/login'
        }
      }
    })
  }, [])

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}