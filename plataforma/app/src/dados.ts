import { useEffect } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from './supabase'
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

export const useCatalogo = () =>
  useQuery({ queryKey: ['catalogo'], queryFn: () => paginar<ItemCatalogo>(() => supabase.from('catalogo').select('*').order('id')) })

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

/** Baixa a prévia inteira para a memória (blob:): trocar de item mostra na hora, sem esperar a rede. */
async function local(url: string): Promise<string> {
  try {
    const r = await fetch(url)
    return r.ok ? URL.createObjectURL(await r.blob()) : url
  } catch { return url }   // sem rede ou CORS: usa o link direto
}
/** Prévia (link de 1 h do bucket privado 'catalogo', já baixada). Mesma chave do pré-carregamento (`prefetchPrevia`). */
const opcoesPrevia = (path: string | null) => ({
  queryKey: ['previa', path],
  staleTime: 50 * 60_000,
  gcTime: 20 * 60_000,
  queryFn: async () => {
    const { data, error } = await supabase.storage.from('catalogo').createSignedUrl(path!, 3600)
    if (error) throw new Error(error.message)
    return local(data.signedUrl)
  },
})
export const usePrevia = (path: string | null) => useQuery({ ...opcoesPrevia(path), enabled: !!path, refetchOnWindowFocus: false })

/** Pré-carrega as prévias dos próximos itens, uma de cada vez e na ordem (a mais próxima primeiro). Devolve o cancelamento. */
export function usePrecarregarPrevias(paths: (string | null | undefined)[]) {
  const qc = useQueryClient()
  const chave = paths.join('|')
  useEffect(() => {
    let vivo = true
    ;(async () => {
      for (const p of paths) {
        if (!vivo) return
        if (p) await qc.prefetchQuery(opcoesPrevia(p)).catch(() => {})
      }
    })()
    return () => { vivo = false }
  }, [chave])   // eslint-disable-line react-hooks/exhaustive-deps
}

/** Prévia da versão anterior: o --previas guarda a que sai em anteriores/<id>_v<N>_<hash>.<ext> (só uma por item). */
export const usePreviaAnterior = (itemId: string | null) =>
  useQuery({
    queryKey: ['previa-anterior', itemId],
    enabled: !!itemId,
    staleTime: 50 * 60_000,
    queryFn: async () => {
      const b = supabase.storage.from('catalogo')
      const { data, error } = await b.list('anteriores', { search: `${itemId}_v`, limit: 10 })
      if (error) throw new Error(error.message)
      const f = (data ?? []).find((x) => x.name.startsWith(`${itemId}_v`))
      if (!f) return null
      const m = f.name.slice(itemId!.length).match(/^_v(\d+)_([^.]*)\./)
      const s = await b.createSignedUrl(`anteriores/${f.name}`, 3600)
      if (s.error) throw new Error(s.error.message)
      return { url: s.data.signedUrl, versao: m ? Number(m[1]) || null : null, hash: m?.[2] ?? null }
    },
  })

/** Anotações abertas de todos os itens (texto curto): filtro da lista por erro comum / etiqueta. */
export const useNotasAbertas = () =>
  useQuery({
    queryKey: ['catalogo-notas', 'abertas'],
    queryFn: () => paginar<Pick<NotaCatalogo, 'item_id' | 'nota'>>(() => supabase.from('catalogo_notas').select('item_id, nota').neq('estado', 'resolvida').order('id')),
  })

export const useNotas = (itemId: string | null) =>
  useQuery({
    queryKey: ['catalogo-notas', itemId],
    enabled: !!itemId,
    queryFn: () => ou<NotaCatalogo[]>(supabase.from('catalogo_notas').select('*').eq('item_id', itemId!).order('criado_em', { ascending: false })),
  })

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

/** Anotar, resolver/reabrir, apagar anotação e aprovar um item. Tudo invalida a lista e as anotações. */
export function useAcoesCatalogo(membro: number, sessao: string | null = null) {
  const qc = useQueryClient()
  const pronto = () => Promise.all([qc.invalidateQueries({ queryKey: ['catalogo'] }), qc.invalidateQueries({ queryKey: ['catalogo-notas'] })])
  const feito = async (p: PromiseLike<{ error: { message: string } | null }>) => { const { error } = await p; if (error) throw new Error(error.message) }
  const rev = () => supabase.from('catalogo_revisoes')
  return {
    anotar: useMutation({
      mutationFn: (a: { item: ItemCatalogo; nota: string; tempo: number | null; ponto?: PontoMapa | null }) =>
        feito(rev().insert({ item_id: a.item.id, hash: a.item.hash, versao: a.item.versao, decisao: 'corrigir', nota: a.nota.trim(), tempo: a.tempo, ponto: a.ponto ?? null, autor: membro, sessao_id: sessao })),
      onSuccess: pronto,
    }),
    resolver: useMutation({
      mutationFn: (a: { id: string; resolvida: boolean }) =>
        feito(rev().update(a.resolvida ? { resolvida: true, resolvida_em: new Date().toISOString(), resolvida_por: membro } : { resolvida: false, resolvida_em: null, resolvida_por: null }).eq('id', a.id)),
      onSuccess: pronto,
    }),
    apagar: useMutation({ mutationFn: (id: string) => feito(rev().delete().eq('id', id)), onSuccess: pronto }),
    /** Aprovar a versão atual e dar como resolvidas as anotações abertas do item. */
    aprovar: useMutation({
      mutationFn: async (item: ItemCatalogo) => {
        await feito(rev().update({ resolvida: true, resolvida_em: new Date().toISOString(), resolvida_por: membro })
          .eq('item_id', item.id).eq('decisao', 'corrigir').eq('resolvida', false))
        await feito(rev().insert({ item_id: item.id, hash: item.hash, versao: item.versao, decisao: 'aprovado', nota: '', autor: membro, sessao_id: sessao }))
      },
      onSuccess: pronto,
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

/** Mudou no banco (sync do repo, aviso do Slack)? Atualiza a tela sozinha. */
export function useAoVivo() {
  const qc = useQueryClient()
  useEffect(() => {
    const canal = supabase
      .channel('central')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'episodios' }, () => qc.invalidateQueries({ queryKey: ['episodios'] }))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'entregas' }, () => qc.invalidateQueries({ queryKey: ['entregas'] }))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'catalogo_itens' }, () => { qc.invalidateQueries({ queryKey: ['catalogo'] }); qc.invalidateQueries({ queryKey: ['previa-anterior'] }) })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'catalogo_revisoes' }, () => { qc.invalidateQueries({ queryKey: ['catalogo'] }); qc.invalidateQueries({ queryKey: ['catalogo-notas'] }) })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'cenario_nichos' }, () => qc.invalidateQueries({ queryKey: ['cenario-nichos'] }))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'catalogo_sessoes' }, () => qc.invalidateQueries({ queryKey: ['catalogo-sessoes'] }))
      .subscribe()
    return () => { supabase.removeChannel(canal) }
  }, [qc])
}
