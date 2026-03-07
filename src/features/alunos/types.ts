export type AlunoStatus = 'ATIVO' | 'INATIVO'

export type PessoaTelefone = {
  id?: string
  tipo?: string | null
  ddd?: string | null
  numero: string
  principal?: boolean
  observacao?: string | null
}

export type PessoaEndereco = {
  id?: string
  cep?: string | null
  logradouro?: string | null
  numero?: string | null
  complemento?: string | null
  bairro?: string | null
  cidade?: string | null
  uf?: string | null
  principal?: boolean
}

export type PessoaEntity = {
  id?: string
  nome?: string
  cpf?: string | null
  rg?: string | null
  dataNascimento?: string | null
  email?: string | null
  telefones?: PessoaTelefone[]
  enderecos?: PessoaEndereco[]
}

export type AlunoEntity = {
  id: string
  pessoaId?: string
  ativo?: boolean
  pessoa?: PessoaEntity | null

  nome?: string
  cpf?: string | null
  rg?: string | null
  email?: string | null
  telefone?: string | null
  endereco?: string | null
  dataNascimento?: string | null

  _count?: {
    matriculasCurso?: number
  }
}

export type AlunoListItem = {
  id: string
  nome: string
  email: string
  cpf: string
  telefone: string
  status: AlunoStatus
}

export type AlunoFormValues = {
  nome: string
  email: string
  cpf: string
  rg: string
  telefone: string
  endereco: string
  dataNascimento: string
  status: AlunoStatus
}

export type AlunoCreatePayload = {
  ativo: boolean
  pessoa: {
    nome: string
    cpf: string | null
    rg: string | null
    dataNascimento: string | null
    email: string | null
    telefones: Array<{
      tipo: string | null
      ddd: string | null
      numero: string
      principal: boolean
      observacao: string | null
    }>
    enderecos: Array<{
      cep: string | null
      logradouro: string | null
      numero: string | null
      complemento: string | null
      bairro: string | null
      cidade: string | null
      uf: string | null
      principal: boolean
    }>
  }
}

export type AlunoUpdatePayload = {
  ativo?: boolean
  pessoa?: {
    nome?: string
    cpf?: string | null
    rg?: string | null
    dataNascimento?: string | null
    email?: string | null
    telefones?: Array<{
      tipo?: string | null
      ddd?: string | null
      numero: string
      principal?: boolean
      observacao?: string | null
    }>
    enderecos?: Array<{
      cep?: string | null
      logradouro?: string | null
      numero?: string | null
      complemento?: string | null
      bairro?: string | null
      cidade?: string | null
      uf?: string | null
      principal?: boolean
    }>
  }
}
