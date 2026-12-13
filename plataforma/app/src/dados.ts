import { useEffect } from 'react'
import { useMutation, useQuery, useQueryClient, type QueryClient } from '@tanstack/react-query'
import { supabase } from './supabase'
import { baixarLocal } from './memoria'
import type { Entrega, Episodio, Fato, ItemCatalogo, NotaCatalogo, PontoMapa, SessaoRevisao } from './tipos'

async function ou<T>(p: PromiseLike<{ data: T | null; error: { message: string } | null }>): Promise<T> {
  const { data, error } = await p
  if (error) throw new Error(error.message)
  return data as T
}

/** O Supabase devolve no máximo 1000 linhas por pedido: lê em páginas até acabar (o catálogo já passa de 2000 itens). `mk` precisa ter ordem fixa. */
async function paginar<T>(mk: () => { range: (de: number, ate: number) => PromiseLike<{ data: unknown[] | null; error: { message: string } | null }> }): Promise<T[]> {
  const todos: T[] = []
  for (let i = 0; ; i += 1000) {
    const { data, error } = await mk().range(i, i + 999)
    if (error) throw new Error(error.message)
    todos.push(...((data ?? []) as T[]))
    if ((data ?? []).length < 1000) return todos
  }
}

export const useEpisodios = () =>
  useQuery({ queryKey: ['episodios'], queryFn: () => ou<Episodio[]>(supabase.from('episodios').select('*')) })

export const useFatos = (ids: string[]) =>
  useQuery({
    queryKey: ['fatos', ids],
    enabled: ids.length > 0,
    queryFn: () => ou<Fato[]>(supabase.from('fatos').select('*').in('id', ids)),
  })

/** Quantos fatos validados existem no banco (0 = o sync automático ainda não rodou). */
export const useTotalFatos = () =>
  useQuery({
    queryKey: ['fatos-total'],
    queryFn: async () => {
      const { count, error } = await supabase.from('fatos').select('id', { count: 'exact', head: true })
      if (error) throw new Error(error.message)
      return count ?? 0
    },
  })

export const useEntregas = (slug: string) =>
  useQuery({
    queryKey: ['entregas', slug],
    queryFn: () => ou<Entrega[]>(supabase.from('entregas').select('*').eq('slug', slug).order('criado_em', { ascending: false })),
  })

/** Catálogo inteiro: 1ª página já diz o total; as outras vêm juntas (antes eram 3+ pedidos em fila). */
async function lerCatalogo(): Promise<ItemCatalogo[]> {
  const { data, error, count } = await supabase.from('catalogo').select('*', { count: 'exact' }).order('id').range(0, 999)
  if (error) throw new Error(error.message)
  const todos = (data ?? []) as ItemCatalogo[]
  if (count == null) return todos.length < 1000 ? todos : paginar<ItemCatalogo>(() => supabase.from('catalogo').select('*').order('id'))
  const resto = await Promise.all(Array.from({ length: Math.ceil(count / 1000) - 1 }, (_, k) =>
    ou<ItemCatalogo[]>(supabase.from('catalogo').select('*').order('id').range((k + 1) * 1000, (k + 2) * 1000 - 1))))
  return todos.concat(...resto)
}
export const useCatalogo = () => useQuery({ queryKey: ['catalogo'], queryFn: lerCatalogo })

/** Atualiza só estes itens na lista (aprovar/anotar mexe em 1 item: não precisa baixar os 2000+ de novo). */
export async function atualizarItens(qc: QueryClient, ids: string[]) {
  const atuais = qc.getQueryData<ItemCatalogo[]>(['catalogo'])
  const unicos = [...new Set(ids)]
  if (!atuais || !unicos.length || unicos.length > 300) return qc.invalidateQueries({ queryKey: ['catalogo'] })
  const novos: ItemCatalogo[] = []
  try {
    for (let i = 0; i < unicos.length; i += 100) novos.push(...await ou<ItemCatalogo[]>(supabase.from('catalogo').select('*').in('id', unicos.slice(i, i + 100))))
  } catch { return qc.invalidateQueries({ queryKey: ['catalogo'] }) }
  const porId = new Map(novos.map((i) => [i.id, i]))
  qc.setQueryData<ItemCatalogo[]>(['catalogo'], (velha) => {
    if (!velha) return velha
    const fora = new Set(unicos.filter((id) => !porId.has(id)))   // não veio: saiu do banco
    const lista = velha.filter((i) => !fora.has(i.id)).map((i) => porId.get(i.id) ?? i)
    const tem = new Set(lista.map((i) => i.id))
    const entram = novos.filter((i) => !tem.has(i.id))
    return entram.length ? [...lista, ...entram].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)) : lista
  })
}

/** Nichos/usos de cada cenário (tabela `cenario_nichos`): item_id → lista. Cenário sem linha = sem nicho. */
export const useNichos = () =>
  useQuery({
    queryKey: ['cenario-nichos'],
    queryFn: async () => {
      const l = await ou<{ item_id: string; nichos: string[] }[]>(supabase.from('cenario_nichos').select('item_id, nichos'))
      return Object.fromEntries(l.map((r) => [r.item_id, r.nichos])) as Record<string, string[]>
    },
  })

export function useSalvarNichos(membro: number) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (a: { id: string; nichos: string[] }) => {
      const { error } = await supabase.from('cenario_nichos').upsert({ item_id: a.id, nichos: a.nichos, atualizado_em: new Date().toISOString(), atualizado_por: membro })
      if (error) throw new Error(error.message)
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['cenario-nichos'] }),
  })
}

/** Prévia já baixada (blob:): trocar de item mostra na hora. Vem do aparelho (memoria.ts) se já foi vista; senão da rede e guarda. */
async function local(path: string): Promise<string> {
  const b = await baixarLocal(path, { onde: 'previas' })
  if (b) return URL.createObjectURL(b)
  const { data, error } = await supabase.storage.from('catalogo').createSignedUrl(path, 3600)   // sem memória: o link direto
  if (error) throw new Error(error.message)
  return data.signedUrl
}
/** Mesma chave do pré-carregamento (`usePrecarregar`). */
const opcoesPrevia = (path: string | null) => ({
  queryKey: ['previa', path],
  staleTime: Infinity,          // o caminho muda a cada versão: o mesmo caminho é sempre o mesmo arquivo
  gcTime: 20 * 60_000,
  queryFn: () => local(path!),
})
export const usePrevia = (path: string | null) => useQuery({ ...opcoesPrevia(path), enabled: !!path, refetchOnWindowFocus: false })
export const prefetchPrevia = (qc: QueryClient, path: string | null | undefined) => (path ? qc.prefetchQuery(opcoesPrevia(path)).catch(() => {}) : Promise.resolve())

export type PreviaAnterior = { url: string; caminho: string; versao: number | null; hash: string | null }
/** Prévia da versão anterior: o --previas guarda a que sai em anteriores/<id>_v<N>_<hash>.<ext> (só uma por item). */
const opcoesAnterior = (itemId: string | null) => ({
  queryKey: ['previa-anterior', itemId],
  staleTime: 50 * 60_000,
  gcTime: 20 * 60_000,
  queryFn: async (): Promise<PreviaAnterior | null> => {
    const b = supabase.storage.from('catalogo')
    const { data, error } = await b.list('anteriores', { search: `${itemId}_v`, limit: 10 })
    if (error) throw new Error(error.message)
    const f = (data ?? []).find((x) => x.name.startsWith(`${itemId}_v`))
    if (!f) return null
    const m = f.name.slice(itemId!.length).match(/^_v(\d+)_([^.]*)\./)
    const caminho = `anteriores/${f.name}`
    return { url: await local(caminho), caminho, versao: m ? Number(m[1]) || null : null, hash: m?.[2] ?? null }
  },
})
export const usePreviaAnterior = (itemId: string | null) => useQuery({ ...opcoesAnterior(itemId), enabled: !!itemId, refetchOnWindowFocus: false })

/**
 * Deixa prontos os próximos itens da revisão: as prévias (uma de cada vez, a mais próxima primeiro) e, dos `perto` primeiros,
 * as anotações e a prévia anterior. J/K mostra tudo na hora.
 */
export function usePrecarregar(itens: (ItemCatalogo | null | undefined)[], perto = 3) {
  const qc = useQueryClient()
  const chave = itens.map((i) => i ? `${i.id}:${i.previa_path}` : '').join('|')
  useEffect(() => {
    let vivo = true
    const t = window.setTimeout(async () => {   // deixa a prévia atual ir primeiro
      const vizinhos = itens.slice(0, perto).filter((i): i is ItemCatalogo => !!i)
      for (const i of vizinhos) qc.prefetchQuery({ ...opcoesNotas(i.id), staleTime: 30_000 }).catch(() => {})
      for (const i of itens) {
        if (!vivo) return
        if (i?.previa_path) await prefetchPrevia(qc, i.previa_path)
      }
      for (const i of vizinhos) {
        if (!vivo) return
        if (i.previa_path) await qc.prefetchQuery(opcoesAnterior(i.id)).catch(() => {})
      }
    }, 150)
    return () => { vivo = false; clearTimeout(t) }
  }, [chave])   // eslint-disable-line react-hooks/exhaustive-deps
}

/** Anotações abertas de todos os itens (texto curto): filtro da lista por erro comum / etiqueta. */
export const useNotasAbertas = () =>
  useQuery({
    queryKey: ['catalogo-notas', 'abertas'],
    queryFn: () => paginar<Pick<NotaCatalogo, 'item_id' | 'nota'>>(() => supabase.from('catalogo_notas').select('item_id, nota').neq('estado', 'resolvida').order('id')),
  })

const opcoesNotas = (itemId: string | null) => ({
  queryKey: ['catalogo-notas', itemId],
  queryFn: () => ou<NotaCatalogo[]>(supabase.from('catalogo_notas').select('*').eq('item_id', itemId!).order('criado_em', { ascending: false })),
})
export const useNotas = (itemId: string | null) => useQuery({ ...opcoesNotas(itemId), enabled: !!itemId })
/** Anotações de um item antes de abrir (passar o mouse, próximo da lista). */
export const prefetchNotas = (qc: QueryClient, itemId: string) => qc.prefetchQuery({ ...opcoesNotas(itemId), staleTime: 30_000 }).catch(() => {})

/** Itens que já saíram do catalogo.json da main: o sync regrava todos com o mesmo sincronizado_em, quem ficou 10+ min
 *  para trás saiu do repo (a Central apaga sozinha em 7 dias; o botão Apagar adianta). */
export function foraDoCatalogo(itens: ItemCatalogo[]): Set<string> {
  const ultimo = Math.max(0, ...itens.map((i) => Date.parse(i.sincronizado_em) || 0))
  return new Set(itens.filter((i) => (Date.parse(i.sincronizado_em) || 0) < ultimo - 10 * 60_000).map((i) => i.id))
}

/** Apagar de vez um item fora do catálogo (função catalogo_apagar_item: só membro, só item que saiu do repo). */
export function useApagarItem() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.rpc('catalogo_apagar_item', { p_id: id }); if (error) throw new Error(error.message) },
    onSuccess: () => Promise.all([qc.invalidateQueries({ queryKey: ['catalogo'] }), qc.invalidateQueries({ queryKey: ['catalogo-notas'] }), qc.invalidateQueries({ queryKey: ['cenario-nichos'] })]),
  })
}

/** Anotar, resolver/reabrir, apagar anotação e aprovar um item. Atualiza só o item mexido na lista e as anotações. */
export function useAcoesCatalogo(membro: number, sessao: string | null = null) {
  const qc = useQueryClient()
  const pronto = (itemId?: string) => Promise.all([
    itemId ? atualizarItens(qc, [itemId]) : qc.invalidateQueries({ queryKey: ['catalogo'] }),
    qc.invalidateQueries({ queryKey: ['catalogo-notas'] }),
  ])
  const feito = async (p: PromiseLike<{ error: { message: string } | null }>) => { const { error } = await p; if (error) throw new Error(error.message) }
  const rev = () => supabase.from('catalogo_revisoes')
  return {
    anotar: useMutation({
      mutationFn: (a: { item: ItemCatalogo; nota: string; tempo: number | null; ponto?: PontoMapa | null }) =>
        feito(rev().insert({ item_id: a.item.id, hash: a.item.hash, versao: a.item.versao, decisao: 'corrigir', nota: a.nota.trim(), tempo: a.tempo, ponto: a.ponto ?? null, autor: membro, sessao_id: sessao })),
      onSuccess: (_r, a) => pronto(a.item.id),
    }),
    /** itemId (opcional): atualiza só esse item; sem ele, a lista inteira. */
    resolver: useMutation({
      mutationFn: (a: { id: string; resolvida: boolean; itemId?: string }) =>
        feito(rev().update(a.resolvida ? { resolvida: true, resolvida_em: new Date().toISOString(), resolvida_por: membro } : { resolvida: false, resolvida_em: null, resolvida_por: null }).eq('id', a.id)),
      onSuccess: (_r, a) => pronto(a.itemId),
    }),
    apagar: useMutation({
      mutationFn: (a: string | { id: string; itemId?: string }) => feito(rev().delete().eq('id', typeof a === 'string' ? a : a.id)),
      onSuccess: (_r, a) => pronto(typeof a === 'string' ? undefined : a.itemId),
    }),
    /** Aprovar a versão atual e dar como resolvidas as anotações abertas do item. */
    aprovar: useMutation({
      mutationFn: async (item: ItemCatalogo) => {
        await feito(rev().update({ resolvida: true, resolvida_em: new Date().toISOString(), resolvida_por: membro })
          .eq('item_id', item.id).eq('decisao', 'corrigir').eq('resolvida', false))
        await feito(rev().insert({ item_id: item.id, hash: item.hash, versao: item.versao, decisao: 'aprovado', nota: '', autor: membro, sessao_id: sessao }))
      },
      onSuccess: (_r, item) => pronto(item.id),
    }),
  }
}

/** Anotações (não apagadas) de uma sessão: para os contadores da barra de revisão e do histórico. */
export const useNotasDasSessoes = () =>
  useQuery({
    queryKey: ['catalogo-notas', 'sessoes'],
    queryFn: () => paginar<Pick<NotaCatalogo, 'item_id' | 'sessao_id' | 'estado'>>(() => supabase.from('catalogo_notas').select('item_id, sessao_id, estado').not('sessao_id', 'is', null).order('id')),
  })

/** Todas as sessões de revisão (mais novas primeiro), com o nome de quem abriu. */
export const useSessoes = () =>
  useQuery({
    queryKey: ['catalogo-sessoes'],
    queryFn: () => ou<SessaoRevisao[]>(supabase.from('catalogo_sessoes').select('*, membros(nome)').order('iniciada_em', { ascending: false })),
  })

/** Dados para o .txt: anotações (todas ou de uma sessão), aprovações da sessão e os itens envolvidos. */
export async function dadosDoTxt(filtro: { sessao: string } | { autorNome: string }) {
  let q = supabase.from('catalogo_notas').select('*').neq('estado', 'resolvida').order('criado_em')
  q = 'sessao' in filtro ? q.eq('sessao_id', filtro.sessao) : q.eq('autor_nome', filtro.autorNome).eq('estado', 'anotada')
  const notas = await paginar<NotaCatalogo>(() => q.order('id'))
  const aprovados = 'sessao' in filtro
    ? await ou<{ item_id: string; versao: number }[]>(supabase.from('catalogo_revisoes').select('item_id, versao').eq('sessao_id', filtro.sessao).eq('decisao', 'aprovado'))
    : []
  const ids = [...new Set([...notas.map((n) => n.item_id), ...aprovados.map((a) => a.item_id)])]
  const itens: ItemCatalogo[] = []   // em fatias: centenas de ids no .in() estouram o tamanho da URL
  for (let i = 0; i < ids.length; i += 100) itens.push(...await ou<ItemCatalogo[]>(supabase.from('catalogo').select('*').in('id', ids.slice(i, i + 100))))
  return { notas, aprovados, itens }
}

export function useAcoesSessao(membro: number) {
  const qc = useQueryClient()
  const pronto = () => qc.invalidateQueries({ queryKey: ['catalogo-sessoes'] })
  return {
    comecar: useMutation({
      mutationFn: async () => { const { error } = await supabase.from('catalogo_sessoes').insert({ autor: membro }); if (error) throw new Error(error.message) },
      onSuccess: pronto,
    }),
    encerrar: useMutation({
      mutationFn: async (id: string) => {
        const { error } = await supabase.from('catalogo_sessoes').update({ encerrada_em: new Date().toISOString() }).eq('id', id)
        if (error) throw new Error(error.message)
      },
      onSuccess: pronto,
    }),
  }
}

/** Mudou no banco (sync do repo, aviso do Slack, o outro membro revisando)? Atualiza a tela sozinha.
 *  Revisão de um item atualiza só esse item; o resto junta os avisos de um instante num pedido só. */
export function useAoVivo() {
  const qc = useQueryClient()
  useEffect(() => {
    const timers = new Map<string, number>()
    const depois = (nome: string, ms: number, f: () => void) => {
      clearTimeout(timers.get(nome))
      timers.set(nome, window.setTimeout(() => { timers.delete(nome); f() }, ms))
    }
    // refetch sem cancelar o que já está a caminho (a própria ação deste membro já pediu)
    const recarregar = (queryKey: string[]) => () => qc.invalidateQueries({ queryKey }, { cancelRefetch: false })
    let itens = new Set<string>()
    const revisao = (p: { new?: { item_id?: string }; old?: { item_id?: string } }) => {
      const id = p.new?.item_id ?? p.old?.item_id
      if (id) itens.add(id)
      else itens.add('*')
      depois('revisoes', 400, () => {
        const ids = [...itens]
        itens = new Set()
        if (ids.includes('*')) recarregar(['catalogo'])()
        else atualizarItens(qc, ids)
        recarregar(['catalogo-notas'])()
      })
    }
    const canal = supabase
      .channel('central')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'episodios' }, () => depois('episodios', 500, recarregar(['episodios'])))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'entregas' }, () => depois('entregas', 500, recarregar(['entregas'])))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'catalogo_itens' }, () => depois('itens', 1500, () => { recarregar(['catalogo'])(); recarregar(['previa-anterior'])() }))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'catalogo_revisoes' }, (p) => revisao(p as never))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'cenario_nichos' }, () => depois('nichos', 500, recarregar(['cenario-nichos'])))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'catalogo_sessoes' }, () => depois('sessoes', 500, recarregar(['catalogo-sessoes'])))
      .subscribe()
    return () => { timers.forEach((t) => clearTimeout(t)); supabase.removeChannel(canal) }
  }, [qc])
}
