import { z } from 'zod'

const alunoStatusValues = ['ATIVO', 'INATIVO'] as const

export const alunoSchema = z.object({
  nome: z.string().trim().min(2, 'Informe o nome do aluno'),
  email: z
    .string()
    .trim()
    .optional()
    .or(z.literal(''))
    .refine((value) => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {
      message: 'E-mail inválido',
    }),
  cpf: z.string().optional().or(z.literal('')),
  rg: z.string().optional().or(z.literal('')),
  telefone: z.string().optional().or(z.literal('')),
  endereco: z.string().optional().or(z.literal('')),
  dataNascimento: z.string().optional().or(z.literal('')),
  status: z.enum(alunoStatusValues, {
    message: 'Informe o status',
  }),
})

export type AlunoSchemaValues = z.infer<typeof alunoSchema>