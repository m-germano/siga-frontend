// src/features/alunos/components/aluno-form.tsx
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { alunoSchema, type AlunoSchemaValues } from '@/features/alunos/schemas/aluno.schema'
import type { AlunoFormValues } from '@/features/alunos/types'

// shadcn
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

type AlunoFormProps = {
  mode: 'create' | 'edit'
  initialValues: AlunoFormValues
  onSubmit: (values: AlunoFormValues) => Promise<void> | void
  onCancel?: () => void
  isSubmitting?: boolean
  submitLabel?: string
}

export function AlunoForm({
  mode,
  initialValues,
  onSubmit,
  onCancel,
  isSubmitting = false,
  submitLabel,
}: AlunoFormProps) {
  const form = useForm<AlunoSchemaValues>({
    resolver: zodResolver(alunoSchema),
    defaultValues: initialValues,
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = form

  useEffect(() => {
    reset(initialValues)
  }, [initialValues, reset])

  return (
        <form
        className="space-y-4"
        onSubmit={handleSubmit(async (values) =>
            onSubmit({
            ...values,
            email: values.email ?? '',
            cpf: values.cpf ?? '',
            rg: values.rg ?? '',
            telefone: values.telefone ?? '',
            endereco: values.endereco ?? '',
            dataNascimento: values.dataNascimento ?? '',
            } as AlunoFormValues)
        )}
        >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <Label htmlFor="nome">Nome *</Label>
          <Input id="nome" {...register('nome')} />
          {errors.nome && <p className="text-sm text-red-600">{errors.nome.message}</p>}
        </div>

        <div className="space-y-1">
          <Label htmlFor="email">E-mail</Label>
          <Input id="email" type="email" {...register('email')} />
          {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
        </div>

        <div className="space-y-1">
          <Label htmlFor="cpf">CPF</Label>
          <Input id="cpf" {...register('cpf')} />
          {errors.cpf && <p className="text-sm text-red-600">{errors.cpf.message}</p>}
        </div>

        <div className="space-y-1">
          <Label htmlFor="rg">RG</Label>
          <Input id="rg" {...register('rg')} />
          {errors.rg && <p className="text-sm text-red-600">{errors.rg.message}</p>}
        </div>

        <div className="space-y-1">
          <Label htmlFor="telefone">Telefone</Label>
          <Input id="telefone" {...register('telefone')} />
          {errors.telefone && <p className="text-sm text-red-600">{errors.telefone.message}</p>}
        </div>

        <div className="space-y-1">
          <Label htmlFor="dataNascimento">Data de nascimento</Label>
          <Input id="dataNascimento" type="date" {...register('dataNascimento')} />
          {errors.dataNascimento && (
            <p className="text-sm text-red-600">{errors.dataNascimento.message}</p>
          )}
        </div>

        <div className="space-y-1 md:col-span-2">
          <Label htmlFor="endereco">Endereço</Label>
          <Input id="endereco" {...register('endereco')} />
          {errors.endereco && <p className="text-sm text-red-600">{errors.endereco.message}</p>}
        </div>

        <div className="space-y-1">
          <Label htmlFor="status">Status</Label>
          <select
            id="status"
            {...register('status')}
            className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="ATIVO">ATIVO</option>
            <option value="INATIVO">INATIVO</option>
            <option value="TRANCADO">TRANCADO</option>
            <option value="FORMADO">FORMADO</option>
          </select>
          {errors.status && <p className="text-sm text-red-600">{errors.status.message}</p>}
        </div>
      </div>

      <div className="flex items-center gap-2 pt-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? 'Salvando...'
            : submitLabel ?? (mode === 'create' ? 'Criar aluno' : 'Salvar alterações')}
        </Button>

        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  )
}