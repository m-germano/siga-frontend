import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { client } from '@/lib/client'
import type {
  AlunoCreatePayload,
  AlunoEntity,
  AlunoFormValues,
  AlunoListItem,
  AlunoStatus,
  AlunoUpdatePayload,
} from '@/features/alunos/types'

type ListParams = {
  page?: number
  limit?: number
  q?: string
  ativo?: boolean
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

type CreateTelefoneItem = AlunoCreatePayload['pessoa']['telefones'][number]
type CreateEnderecoItem = AlunoCreatePayload['pessoa']['enderecos'][number]

export const alunosKeys = {
  all: ['alunos'] as const,
  list: (params: ListParams) => ['alunos', 'list', params] as const,
  detail: (id: string) => ['alunos', 'detail', id] as const,
}

function emptyToNull(value: string | undefined): string | null {
  const trimmed = (value ?? '').trim()
  return trimmed ? trimmed : null
}

function extractPhone(entity: AlunoEntity) {
  if (entity.telefone) {
    return entity.telefone
  }

  const phone =
    entity.pessoa?.telefones?.find((item) => item.principal) ?? entity.pessoa?.telefones?.[0]

  if (!phone?.numero) {
    return '-'
  }

  return [phone.ddd, phone.numero].filter(Boolean).join(' ')
}

function extractAddress(entity: AlunoEntity) {
  if (entity.endereco) {
    return entity.endereco
  }

  const address =
    entity.pessoa?.enderecos?.find((item) => item.principal) ?? entity.pessoa?.enderecos?.[0]

  return address?.logradouro ?? ''
}

function toStatus(entity: AlunoEntity): AlunoStatus {
  return entity.ativo === false ? 'INATIVO' : 'ATIVO'
}

function toAlunoListItem(entity: AlunoEntity): AlunoListItem {
  const nome = entity.nome ?? entity.pessoa?.nome ?? '-'
  const email = entity.email ?? entity.pessoa?.email ?? '-'
  const cpf = entity.cpf ?? entity.pessoa?.cpf ?? '-'
  const telefone = extractPhone(entity)

  return {
    id: entity.id,
    nome,
    email: email ?? '-',
    cpf: cpf ?? '-',
    telefone,
    status: toStatus(entity),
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
  const rawItems = Array.isArray(maybeObject?.items) ? maybeObject.items : []

  return {
    rawItems,
    items: rawItems.map(toAlunoListItem),
    meta: maybeObject?.meta,
  }
}

function normalizeAlunoDetail(data: unknown): AlunoEntity {
  return ((data as any)?.data ?? data) as AlunoEntity
}

function buildTelefones(values: AlunoFormValues): CreateTelefoneItem[] {
  const numero = emptyToNull(values.telefone)

  if (!numero) {
    return []
  }

  return [
    {
      tipo: null,
      ddd: null,
      numero,
      principal: true,
      observacao: null,
    },
  ]
}

function buildEnderecos(values: AlunoFormValues): CreateEnderecoItem[] {
  const logradouro = emptyToNull(values.endereco)

  if (!logradouro) {
    return []
  }

  return [
    {
      cep: null,
      logradouro,
      numero: null,
      complemento: null,
      bairro: null,
      cidade: null,
      uf: null,
      principal: true,
    },
  ]
}

export function buildAlunoCreatePayload(values: AlunoFormValues): AlunoCreatePayload {
  return {
    ativo: values.status === 'ATIVO',
    pessoa: {
      nome: values.nome.trim(),
      cpf: emptyToNull(values.cpf),
      rg: emptyToNull(values.rg),
      dataNascimento: emptyToNull(values.dataNascimento),
      email: emptyToNull(values.email),
      telefones: buildTelefones(values),
      enderecos: buildEnderecos(values),
    },
  }
}

export function buildAlunoUpdatePayload(values: AlunoFormValues): AlunoUpdatePayload {
  return {
    ativo: values.status === 'ATIVO',
    pessoa: {
      nome: values.nome.trim(),
      cpf: emptyToNull(values.cpf),
      rg: emptyToNull(values.rg),
      dataNascimento: emptyToNull(values.dataNascimento),
      email: emptyToNull(values.email),
      telefones: buildTelefones(values),
      enderecos: buildEnderecos(values),
    },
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
    telefone: extractPhone(entity) === '-' ? '' : extractPhone(entity),
    endereco: extractAddress(entity),
    dataNascimento: source.dataNascimento ? String(source.dataNascimento).slice(0, 10) : '',
    status: toStatus(entity),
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
      const payload = buildAlunoCreatePayload(values)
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
      const payload = buildAlunoUpdatePayload(args.values)
      return client.alunos.patch(args.id, payload)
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