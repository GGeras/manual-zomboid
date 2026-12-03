import { useEffect } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from './supabase'
import type { Entrega, Episodio, Fato, ItemCatalogo, NotaCatalogo } from './tipos'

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

export const useNotas = (itemId: string | null) =>
  useQuery({
    queryKey: ['catalogo-notas', itemId],
    enabled: !!itemId,
    queryFn: () => ou<NotaCatalogo[]>(supabase.from('catalogo_notas').select('*').eq('item_id', itemId!).order('criado_em', { ascending: false })),
  })

/** Anotar, resolver/reabrir, apagar anotação e aprovar um item. Tudo invalida a lista e as anotações. */
export function useAcoesCatalogo(membro: number) {
  const qc = useQueryClient()
  const pronto = () => Promise.all([qc.invalidateQueries({ queryKey: ['catalogo'] }), qc.invalidateQueries({ queryKey: ['catalogo-notas'] })])
  const feito = async (p: PromiseLike<{ error: { message: string } | null }>) => { const { error } = await p; if (error) throw new Error(error.message) }
  const rev = () => supabase.from('catalogo_revisoes')
  return {
    anotar: useMutation({
      mutationFn: (a: { item: ItemCatalogo; nota: string; tempo: number | null }) =>
        feito(rev().insert({ item_id: a.item.id, hash: a.item.hash, versao: a.item.versao, decisao: 'corrigir', nota: a.nota.trim(), tempo: a.tempo, autor: membro })),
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
        await feito(rev().insert({ item_id: item.id, hash: item.hash, versao: item.versao, decisao: 'aprovado', nota: '', autor: membro }))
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
      .on('postgres_changes', { event: '*', schema: 'public', table: 'catalogo_itens' }, () => qc.invalidateQueries({ queryKey: ['catalogo'] }))
      .on('postgres_changes', { event: '*', schema: 'public', table: 'catalogo_revisoes' }, () => { qc.invalidateQueries({ queryKey: ['catalogo'] }); qc.invalidateQueries({ queryKey: ['catalogo-notas'] }) })
      .subscribe()
    return () => { supabase.removeChannel(canal) }
  }, [qc])
}
