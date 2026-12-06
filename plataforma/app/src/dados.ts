import { useEffect } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from './supabase'
import type { Entrega, Episodio, Fato, ItemCatalogo, NotaCatalogo, PontoMapa, SessaoRevisao } from './tipos'

async function ou<T>(p: PromiseLike<{ data: T | null; error: { message: string } | null }>): Promise<T> {
  const { data, error } = await p
  if (error) throw new Error(error.message)
  return data as T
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
  useQuery({ queryKey: ['catalogo'], queryFn: () => ou<ItemCatalogo[]>(supabase.from('catalogo').select('*').order('id')) })

/** Link temporário (1 h) da prévia no bucket privado 'catalogo'. */
export const usePrevia = (path: string | null) =>
  useQuery({
    queryKey: ['previa', path],
    enabled: !!path,
    staleTime: 50 * 60_000,
    queryFn: async () => {
      const { data, error } = await supabase.storage.from('catalogo').createSignedUrl(path!, 3600)
      if (error) throw new Error(error.message)
      return data.signedUrl
    },
  })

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
    queryFn: () => ou<Pick<NotaCatalogo, 'item_id' | 'nota'>[]>(supabase.from('catalogo_notas').select('item_id, nota').neq('estado', 'resolvida')),
  })

export const useNotas = (itemId: string | null) =>
  useQuery({
    queryKey: ['catalogo-notas', itemId],
    enabled: !!itemId,
    queryFn: () => ou<NotaCatalogo[]>(supabase.from('catalogo_notas').select('*').eq('item_id', itemId!).order('criado_em', { ascending: false })),
  })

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
    queryFn: () => ou<Pick<NotaCatalogo, 'item_id' | 'sessao_id' | 'estado'>[]>(supabase.from('catalogo_notas').select('item_id, sessao_id, estado').not('sessao_id', 'is', null)),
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
  const notas = await ou<NotaCatalogo[]>(q)
  const aprovados = 'sessao' in filtro
    ? await ou<{ item_id: string; versao: number }[]>(supabase.from('catalogo_revisoes').select('item_id, versao').eq('sessao_id', filtro.sessao).eq('decisao', 'aprovado'))
    : []
  const ids = [...new Set([...notas.map((n) => n.item_id), ...aprovados.map((a) => a.item_id)])]
  const itens = ids.length ? await ou<ItemCatalogo[]>(supabase.from('catalogo').select('*').in('id', ids)) : []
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
      .on('postgres_changes', { event: '*', schema: 'public', table: 'catalogo_sessoes' }, () => qc.invalidateQueries({ queryKey: ['catalogo-sessoes'] }))
      .subscribe()
    return () => { supabase.removeChannel(canal) }
  }, [qc])
}
