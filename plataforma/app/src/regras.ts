import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { supabase } from './supabase'
import type { Escopo } from './espacos'

// Aba Regras: mapa das regras e processos do projeto (public/regras.json, gerado da main por
// plataforma/scripts/regras.py no build) e notas do Jose (tabela regras_notas). Doc: plataforma/regras.md.

export type Sinal = { tipo: 'caro' | 'repetida' | 'manual' | 'ruido'; texto: string }
export type Secao = { id: string; escopo: Escopo; titulo: string; texto: string; hash: string; tokens: number; sinais: Sinal[] }
export type Leitura = 'sempre' | 'por vídeo' | 'sob demanda' | 'ninguém cita' | 'registro'
export type Doc = {
  id: string; escopo: Escopo; titulo: string; grupo: string; leitura: Leitura; tokens: number
  refs: string[]; citado: string[]; sinais: Sinal[]; secoes: Secao[]; ferramenta: boolean
}
export type Mapa = { gerado_de: string; custo: { sessao: number; video: number; chars_por_token: number }; docs: Doc[] }

export type NotaRegra = {
  id: number; alvo: string; hash: string | null; nota: string; autor: number; autor_nome: string; criado_em: string
  resolvida: boolean; resolvida_em: string | null; resolvida_por_nome: string | null
}

export const LEITURA: Record<Leitura, { cor: string; dica: string }> = {
  sempre: { cor: '#e05252', dica: 'Lido em toda sessão (CLAUDE.md manda)' },
  'por vídeo': { cor: '#e0a040', dica: 'O CLAUDE.md manda ler ao fazer vídeo' },
  'sob demanda': { cor: '#6aa0d8', dica: 'Outro doc cita: lido quando o assunto aparece' },
  'ninguém cita': { cor: '#7b7b7b', dica: 'Nenhuma regra aponta para cá: possível ruído' },
  registro: { cor: '#5fd38a', dica: 'Só se escreve (CHANGELOG): não precisa ler inteiro' },
}
export const SINAL: Record<Sinal['tipo'], { nome: string; cor: string }> = {
  caro: { nome: 'Caro', cor: '#e05252' },
  repetida: { nome: 'Repetida', cor: '#e0a040' },
  manual: { nome: 'Automatizar', cor: '#6aa0d8' },
  ruido: { nome: 'Ruído', cor: '#9a9a9a' },
}

/** Etiquetas das notas (texto começa com "[Nome] "), como no catálogo. */
export const TAGS_REGRA = [
  { id: 'ruido', nome: 'Ruído', dica: 'Regra velha, repetida ou que confunde: tirar' },
  { id: 'caro', nome: 'Caro', dica: 'Gasta token demais: resumir, partir, ler só quando precisa' },
  { id: 'automatizar', nome: 'Automatizar', dica: 'Passo manual que um script ou a Central pode fazer' },
  { id: 'desatualizada', nome: 'Desatualizada', dica: 'Não vale mais: atualizar com o que vale hoje' },
  { id: 'conflito', nome: 'Conflito', dica: 'Diz o contrário de outra regra' },
  { id: 'ajuste', nome: 'Ajuste', dica: 'Mudar o texto da regra' },
] as const

export function lerTagRegra(nota: string) {
  const m = nota.match(/^\[([^\]]{1,24})\]\s*/)
  const tag = m ? TAGS_REGRA.find((t) => t.nome.toLowerCase() === m[1].toLowerCase()) ?? null : null
  return { tag, texto: tag && m ? nota.slice(m[0].length) : nota }
}

/** Estado da nota: resolvida; mudou (a seção mudou desde a nota: conferir); aberta. */
export function estadoNota(n: Pick<NotaRegra, 'resolvida' | 'hash' | 'alvo'>, hashAtual: (alvo: string) => string | undefined): 'resolvida' | 'mudou' | 'aberta' {
  if (n.resolvida) return 'resolvida'
  const h = hashAtual(n.alvo)
  return n.hash && h && h !== n.hash ? 'mudou' : 'aberta'
}

/** Custo de um doc numa sessão de vídeo: lido sempre ou por vídeo conta inteiro; o resto, 0. */
export const custoVideo = (d: Doc) => (d.leitura === 'sempre' || d.leitura === 'por vídeo' ? d.tokens : 0)

export const useMapaRegras = () =>
  useQuery({
    queryKey: ['regras-mapa'],
    staleTime: Infinity,
    queryFn: async () => {
      const r = await fetch('/regras.json', { cache: 'no-cache' })
      if (!r.ok) throw new Error('Mapa das regras ainda não gerado (python plataforma/scripts/regras.py)')
      return (await r.json()) as Mapa
    },
  })

/** null = tabela ainda não criada no banco (aplicar a migration). */
export const useNotasRegras = () =>
  useQuery({
    queryKey: ['regras-notas'],
    queryFn: async () => {
      const { data, error } = await supabase.from('regras_notas_v').select('*').order('criado_em', { ascending: false })
      if (error) { if (/does not exist|not find|404|schema cache/i.test(error.message)) return null; throw new Error(error.message) }
      return data as NotaRegra[]
    },
  })

export function useAcoesRegras(membro: number) {
  const qc = useQueryClient()
  const pronto = () => qc.invalidateQueries({ queryKey: ['regras-notas'] })
  const feito = async (p: PromiseLike<{ error: { message: string } | null }>) => { const { error } = await p; if (error) throw new Error(error.message) }
  const t = () => supabase.from('regras_notas')
  return {
    anotar: useMutation({ mutationFn: (a: { alvo: string; hash: string; nota: string }) => feito(t().insert({ alvo: a.alvo, hash: a.hash, nota: a.nota.trim() })), onSuccess: pronto }),
    resolver: useMutation({
      mutationFn: (a: { id: number; resolvida: boolean }) =>
        feito(t().update(a.resolvida ? { resolvida: true, resolvida_em: new Date().toISOString(), resolvida_por: membro } : { resolvida: false, resolvida_em: null, resolvida_por: null }).eq('id', a.id)),
      onSuccess: pronto,
    }),
    apagar: useMutation({ mutationFn: (id: number) => feito(t().delete().eq('id', id)), onSuccess: pronto }),
  }
}
