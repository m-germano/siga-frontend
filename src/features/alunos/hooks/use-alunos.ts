// src/features/alunos/hooks/use-alunos.ts
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { client } from '@/lib/client'
import type {
  AlunoEntity,
  AlunoFormValues,
  AlunoListItem,
  AlunoUpsertPayload,
} from '@/features/alunos/types'

type ListParams = {
  page?: number
  limit?: number
  q?: string
  status?: string
}

type ListResponseMeta = {
  page: number
  limit: number
  total: number
  totalPages: number
}

type NormalizedList = {
  items: AlunoListItem[]
  meta?: ListResponseMeta
  rawItems: AlunoEntity[]
}

export const alunosKeys = {
  all: ['alunos'] as const,
  list: (params: ListParams) => ['alunos', 'list', params] as const,
  detail: (id: string) => ['alunos', 'detail', id] as const,
}

function toAlunoListItem(entity: AlunoEntity): AlunoListItem {
  const nome = entity.nome ?? entity.pessoa?.nome ?? '-'
  const email = entity.email ?? entity.pessoa?.email ?? '-'
  const cpf = entity.cpf ?? entity.pessoa?.cpf ?? '-'
  const telefone = entity.telefone ?? entity.pessoa?.telefone ?? '-'

  return {
    id: entity.id,
    nome,
    email,
    cpf,
    telefone,
    status: entity.status ?? '-',
  }
}

function normalizeListResponse(data: unknown): NormalizedList {
  if (Array.isArray(data)) {
    const rawItems = data as AlunoEntity[]
    return {
      rawItems,
      items: rawItems.map(toAlunoListItem),
    }
  }

  const maybeObject = data as { items?: AlunoEntity[]; meta?: ListResponseMeta } | undefined
  const rawItems = Array.isArray(maybeObject?.items) ? maybeObject!.items! : []

  return {
    rawItems,
    items: rawItems.map(toAlunoListItem),
    meta: maybeObject?.meta,
  }
}

function normalizeAlunoDetail(data: any): AlunoEntity {
  // Suporta resposta { data: {...} } ou direto {...}
  return (data?.data ?? data) as AlunoEntity
}

function emptyToNull(value: string | undefined): string | null {
  const v = (value ?? '').trim()
  return v === '' ? null : v
}

/**
 * Se seu backend /alunos esperar payload diferente (ex.: { pessoa: {...}, status }),
 * ajuste SOMENTE esta função.
 */
export function buildAlunoPayload(values: AlunoFormValues): AlunoUpsertPayload {
  return {
    nome: values.nome.trim(),
    email: emptyToNull(values.email),
    cpf: emptyToNull(values.cpf),
    rg: emptyToNull(values.rg),
    telefone: emptyToNull(values.telefone),
    endereco: emptyToNull(values.endereco),
    dataNascimento: emptyToNull(values.dataNascimento),
    status: values.status || 'ATIVO',
  }
}

export function alunoToFormValues(entity?: AlunoEntity | null): AlunoFormValues {
  if (!entity) {
    return {
      nome: '',
      email: '',
      cpf: '',
      rg: '',
      telefone: '',
      endereco: '',
      dataNascimento: '',
      status: 'ATIVO',
    }
  }

  const source = entity.pessoa ? { ...entity, ...entity.pessoa } : entity

  return {
    nome: source.nome ?? '',
    email: source.email ?? '',
    cpf: source.cpf ?? '',
    rg: source.rg ?? '',
    telefone: source.telefone ?? '',
    endereco: source.endereco ?? '',
    dataNascimento: source.dataNascimento
      ? String(source.dataNascimento).slice(0, 10)
      : '',
    status: entity.status ?? 'ATIVO',
  }
}

export function useAlunosList(params: ListParams) {
  return useQuery({
    queryKey: alunosKeys.list(params),
    queryFn: async () => {
      const response = await client.alunos.list(params)
      return normalizeListResponse(response)
    },
  })
}

export function useAlunoById(id?: string) {
  return useQuery({
    queryKey: alunosKeys.detail(id ?? ''),
    enabled: Boolean(id),
    queryFn: async () => {
      const response = await client.alunos.getById(id!)
      return normalizeAlunoDetail(response)
    },
  })
}

export function useCreateAluno() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (values: AlunoFormValues) => {
      const payload = buildAlunoPayload(values)
      return client.alunos.create(payload)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: alunosKeys.all })
    },
  })
}

export function useUpdateAluno() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (args: { id: string; values: AlunoFormValues }) => {
      const payload = buildAlunoPayload(args.values)
      return client.alunos.update(args.id, payload)
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: alunosKeys.all })
      queryClient.invalidateQueries({ queryKey: alunosKeys.detail(variables.id) })
    },
  })
}

export function useDeleteAluno() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => client.alunos.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: alunosKeys.all })
    },
  })
}