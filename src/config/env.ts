export const env = {
  APP_NAME: import.meta.env.VITE_APP_NAME ?? 'Gestao Academica',
  API_URL: import.meta.env.VITE_API_URL ?? '',
  API_TIMEOUT_MS: Number(import.meta.env.VITE_API_TIMEOUT_MS ?? 15000),
  IS_DEV: import.meta.env.DEV,
  IS_PROD: import.meta.env.PROD,
} as const

export function assertEnv() {
  if (env.IS_PROD && !env.API_URL) {
    throw new Error('VITE_API_URL não configurada em produção.')
  }
}