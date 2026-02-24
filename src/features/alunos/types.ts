// src/features/alunos/types.ts

export type AlunoStatus = 'ATIVO' | 'INATIVO' | 'TRANCADO' | 'FORMADO' | string

/**
 * Estrutura flexível para suportar variações do backend:
 * - alguns endpoints retornam campos direto em aluno
 * - outros retornam dados dentro de `pessoa`
 */
export type AlunoEntity = {
  id: string
  status?: AlunoStatus
  matricula?: string
  ra?: string
  createdAt?: string
  updatedAt?: string

  nome?: string
  email?: string
  cpf?: string
  rg?: string
  telefone?: string
  endereco?: string
  dataNascimento?: string

  pessoaId?: string
  pessoa?: {
    id?: string
    nome?: string
    email?: string
    cpf?: string
    rg?: string
    telefone?: string
    endereco?: string
    dataNascimento?: string
  }
}

export type AlunoListItem = {
  id: string
  nome: string
  email: string
  cpf: string
  telefone: string
  status: string
}

export type AlunoFormValues = {
  nome: string
  email: string
  cpf: string
  rg: string
  telefone: string
  endereco: string
  dataNascimento: string // yyyy-mm-dd
  status: string
}

/**
 * Payload enviado ao backend.
 * Se o seu endpoint /alunos esperar outro formato (ex.: nested pessoa),
 * ajuste somente a função buildAlunoPayload no arquivo de hooks.
 */
export type AlunoUpsertPayload = {
  nome: string
  email?: string | null
  cpf?: string | null
  rg?: string | null
  telefone?: string | null
  endereco?: string | null
  dataNascimento?: string | null
  status?: string
}