import { useMemo, useState } from 'react'
import type { AxiosError } from 'axios'

import { AlunoForm } from '@/features/alunos/components/aluno-form'
import {
  alunoToFormValues,
  useAlunosList,
  useCreateAluno,
  useDeleteAluno,
  useUpdateAluno,
} from '@/features/alunos/hooks/use-alunos'
import type { AlunoEntity, AlunoFormValues } from '@/features/alunos/types'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'

type Mode = 'list' | 'create' | 'edit'

function getApiErrorMessage(error: unknown, fallback: string) {
  const axiosError = error as AxiosError<{ message?: string }>
  return axiosError.response?.data?.message ?? fallback
}

export function AlunosPage() {
  const [mode, setMode] = useState<Mode>('list')
  const [q, setQ] = useState('')
  const [statusFilter, setStatusFilter] = useState('')
  const [selectedAluno, setSelectedAluno] = useState<AlunoEntity | null>(null)
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)

  const params = useMemo(
    () => ({
      page: 1,
      limit: 20,
      q: q.trim() || undefined,
      ativo:
        statusFilter === 'ATIVO'
          ? true
          : statusFilter === 'INATIVO'
            ? false
            : undefined,
    }),
    [q, statusFilter]
  )

  const alunosQuery = useAlunosList(params)
  const createMutation = useCreateAluno()
  const updateMutation = useUpdateAluno()
  const deleteMutation = useDeleteAluno()

  const listData = alunosQuery.data
  const rows = listData?.rawItems ?? []

  function openCreate() {
    setFeedback(null)
    setSelectedAluno(null)
    setMode('create')
  }

  function openEdit(aluno: AlunoEntity) {
    setFeedback(null)
    setSelectedAluno(aluno)
    setMode('edit')
  }

  function goBackToList() {
    setMode('list')
    setSelectedAluno(null)
  }

  async function handleCreate(values: AlunoFormValues) {
    setFeedback(null)

    try {
      await createMutation.mutateAsync(values)
      setFeedback({ type: 'success', message: 'Aluno criado com sucesso.' })
      setMode('list')
    } catch (error) {
      setFeedback({
        type: 'error',
        message: getApiErrorMessage(error, 'Erro ao criar aluno.'),
      })
    }
  }

  async function handleUpdate(values: AlunoFormValues) {
    if (!selectedAluno?.id) return

    setFeedback(null)

    try {
      await updateMutation.mutateAsync({ id: selectedAluno.id, values })
      setFeedback({ type: 'success', message: 'Aluno atualizado com sucesso.' })
      setMode('list')
      setSelectedAluno(null)
    } catch (error) {
      setFeedback({
        type: 'error',
        message: getApiErrorMessage(error, 'Erro ao atualizar aluno.'),
      })
    }
  }

  async function handleDelete(aluno: AlunoEntity) {
    const nome = aluno.nome ?? aluno.pessoa?.nome ?? 'este aluno'
    const confirmed = window.confirm(`Deseja excluir ${nome}?`)

    if (!confirmed) return

    setFeedback(null)

    try {
      await deleteMutation.mutateAsync(aluno.id)
      setFeedback({ type: 'success', message: 'Aluno removido com sucesso.' })

      if (selectedAluno?.id === aluno.id) {
        setSelectedAluno(null)
      }
    } catch (error) {
      setFeedback({
        type: 'error',
        message: getApiErrorMessage(error, 'Erro ao remover aluno.'),
      })
    }
  }

  const currentFormValues = alunoToFormValues(selectedAluno)

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-semibold">Alunos</h1>
        <p className="text-sm text-slate-600">CRUD de alunos integrado ao backend.</p>
      </div>

      {feedback && (
        <div
          className={[
            'rounded border p-3 text-sm',
            feedback.type === 'success'
              ? 'border-green-200 bg-green-50 text-green-700'
              : 'border-red-200 bg-red-50 text-red-700',
          ].join(' ')}
        >
          {feedback.message}
        </div>
      )}

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Filtros e ações</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_220px_auto_auto]">
            <Input
              placeholder="Buscar por nome, CPF ou e-mail..."
              value={q}
              onChange={(event) => setQ(event.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="h-10 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">Todos os status</option>
              <option value="ATIVO">ATIVO</option>
              <option value="INATIVO">INATIVO</option>
            </select>

            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setQ('')
                setStatusFilter('')
              }}
            >
              Limpar
            </Button>

            <Button type="button" onClick={openCreate}>
              Novo aluno
            </Button>
          </div>
        </CardContent>
      </Card>

      {mode !== 'list' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              {mode === 'create' ? 'Cadastrar aluno' : 'Editar aluno'}
            </CardTitle>
          </CardHeader>

          <CardContent>
            <AlunoForm
              mode={mode}
              initialValues={currentFormValues}
              onSubmit={mode === 'create' ? handleCreate : handleUpdate}
              onCancel={goBackToList}
              isSubmitting={createMutation.isPending || updateMutation.isPending}
            />
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Lista de alunos</CardTitle>
        </CardHeader>

        <CardContent>
          {alunosQuery.isLoading ? (
            <p className="text-sm text-slate-600">Carregando alunos...</p>
          ) : alunosQuery.isError ? (
            <p className="text-sm text-red-600">Erro ao carregar alunos.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="border-b bg-slate-50">
                    <th className="p-3 text-left">Nome</th>
                    <th className="p-3 text-left">E-mail</th>
                    <th className="p-3 text-left">CPF</th>
                    <th className="p-3 text-left">Telefone</th>
                    <th className="p-3 text-left">Status</th>
                    <th className="p-3 text-right">Ações</th>
                  </tr>
                </thead>

                <tbody>
                  {rows.length === 0 ? (
                    <tr>
                      <td className="p-3 text-slate-500" colSpan={6}>
                        Nenhum aluno encontrado.
                      </td>
                    </tr>
                  ) : (
                    rows.map((row) => {
                      const nome = row.nome ?? row.pessoa?.nome ?? '-'
                      const email = row.email ?? row.pessoa?.email ?? '-'
                      const cpf = row.cpf ?? row.pessoa?.cpf ?? '-'
                      const telefone =
                        row.telefone ??
                        row.pessoa?.telefones?.find((item) => item.principal)?.numero ??
                        row.pessoa?.telefones?.[0]?.numero ??
                        '-'
                      const status = row.ativo === false ? 'INATIVO' : 'ATIVO'

                      return (
                        <tr key={row.id} className="border-b last:border-b-0">
                          <td className="p-3">{nome}</td>
                          <td className="p-3">{email}</td>
                          <td className="p-3">{cpf}</td>
                          <td className="p-3">{telefone}</td>
                          <td className="p-3">{status}</td>
                          <td className="p-3">
                            <div className="flex justify-end gap-2">
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() => openEdit(row)}
                              >
                                Editar
                              </Button>

                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                disabled={deleteMutation.isPending}
                                onClick={() => handleDelete(row)}
                              >
                                Excluir
                              </Button>
                            </div>
                          </td>
                        </tr>
                      )
                    })
                  )}
                </tbody>
              </table>
            </div>
          )}

          {listData?.meta && (
            <div className="mt-3 text-xs text-slate-500">
              Página {listData.meta.page} de {listData.meta.totalPages} • Total: {listData.meta.total}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
