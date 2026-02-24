// src/features/auth/pages/login-page.tsx
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import type { AxiosError } from 'axios'

import { loginSchema, type LoginSchema } from '@/features/auth/schemas/login.schema'
import { useAuthStore } from '@/stores/auth.store'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function LoginPage() {
  const navigate = useNavigate()
  const auth = useAuthStore()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      login: '',
      senha: '',
    },
  })

  if (auth.isAuthenticated()) {
    return <Navigate to="/" replace />
  }

  async function onSubmit(values: LoginSchema) {
    try {
      setErrorMessage(null)
      await auth.login(values)
      navigate('/', { replace: true })
    } catch (err) {
      const error = err as AxiosError<{ message?: string }>
      setErrorMessage(error.response?.data?.message ?? 'Falha ao realizar login.')
    }
  }

  return (
    <div className="min-h-screen grid place-items-center bg-slate-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Gestão Acadêmica</CardTitle>
          <CardDescription>Entre com seu login para acessar o sistema.</CardDescription>
        </CardHeader>

        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="space-y-1">
              <Label htmlFor="login">Login</Label>
              <Input id="login" autoComplete="username" {...register('login')} />
              {errors.login && (
                <p className="text-sm text-red-600">{errors.login.message}</p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="senha">Senha</Label>
              <Input
                id="senha"
                type="password"
                autoComplete="current-password"
                {...register('senha')}
              />
              {errors.senha && (
                <p className="text-sm text-red-600">{errors.senha.message}</p>
              )}
            </div>

            {errorMessage && (
              <div className="rounded border border-red-200 bg-red-50 p-2 text-sm text-red-700">
                {errorMessage}
              </div>
            )}

            <Button className="w-full" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Entrando...' : 'Entrar'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}