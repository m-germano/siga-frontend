// src/features/alunos/schemas/aluno.schema.ts
import { z } from 'zod'

export const alunoSchema = z.object({
  nome: z.string().min(2, 'Informe o nome do aluno'),
  email: z
    .string()
    .trim()
    .optional()
    .or(z.literal(''))
    .refine((v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
      message: 'E-mail inválido',
    }),
  cpf: z.string().optional().or(z.literal('')),
  rg: z.string().optional().or(z.literal('')),
  telefone: z.string().optional().or(z.literal('')),
  endereco: z.string().optional().or(z.literal('')),
  dataNascimento: z.string().optional().or(z.literal('')),
  status: z.string().min(1, 'Informe o status'),
})

export type AlunoSchemaValues = z.infer<typeof alunoSchema>