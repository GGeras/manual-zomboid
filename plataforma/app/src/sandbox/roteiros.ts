/**
 * Roteiros 3D: uma história = uma sequência de mapas (takes) para o Claude implementar (roteiro, animações, sons).
 * Take = linha de `sandbox_cenas` com `roteiro_id` + `ordem`, sempre uma CÓPIA (origem em `origem_id`):
 * mexer no take não muda o cenário de origem. Cenário sem roteiro = cenário base (biblioteca).
 * Tabelas: migração 20261213120000_sandbox_roteiros.sql. Pacote para o Claude: plataforma/scripts/sandbox_roteiro.py.
 */
import { supabase } from '../supabase'
import { novaCena, paraJSON, type Cena } from './cena'

export type StatusRoteiro = 'rascunho' | 'pronto' | 'producao' | 'feito'
/** Etapas na ordem em que acontecem. `quem` = de quem é a vez. */
export const ETAPAS_ROTEIRO: { id: StatusRoteiro; nome: string; quem: string; dica: string }[] = [
  { id: 'rascunho', nome: 'Montando os mapas', quem: 'vocês', dica: 'Ideia e um mapa por take, na ordem do vídeo.' },
  { id: 'pronto', nome: 'Pronto para o Claude', quem: 'Claude', dica: 'Mapas fechados: o Claude baixa o pacote e implementa.' },
  { id: 'producao', nome: 'Em produção', quem: 'Claude', dica: 'Roteiro, animações e sons sendo feitos em cima dos mapas.' },
  { id: 'feito', nome: 'Feito', quem: '—', dica: 'Vídeo montado; os mapas ficam como registro.' },
]
export const nomeStatus = (s: StatusRoteiro) => ETAPAS_ROTEIRO.find((e) => e.id === s)?.nome ?? s

export type Roteiro = { id: string; titulo: string; ideia: string; status: StatusRoteiro; atualizado_em: string; criado_em: string }
export type Take = { id: string; nome: string; ordem: number; nota: string | null; miniatura: string | null; origem_id: string | null; atualizado_em: string }
export type RoteiroComTakes = Roteiro & { takes: Take[] }
export type CenarioBase = { id: string; nome: string; nicho: string | null; miniatura: string | null; atualizado_em: string; roteiro_id: string | null; ordem: number | null }

const TAKE = 'id, nome, ordem, nota, miniatura, origem_id, atualizado_em'
const erro = (e: { message: string } | null) => { if (e) throw new Error(e.message) }
const ordenar = (t: Take[]) => [...t].sort((a, b) => a.ordem - b.ordem)

// ---------- puro (testado em roteiros.test.ts) ----------

/** Lista com o item i trocado de lugar com o vizinho (dir -1 = sobe, +1 = desce). Fora dos limites: igual. */
export function mover<T>(l: readonly T[], i: number, dir: -1 | 1): T[] {
  const j = i + dir
  if (i < 0 || j < 0 || j >= l.length) return [...l]
  const n = [...l]; [n[i], n[j]] = [n[j], n[i]]
  return n
}

/** O que falta fazer neste roteiro, em uma frase (lista e cabeçalho). */
export function proximoPasso(r: Pick<RoteiroComTakes, 'status' | 'takes'>): { texto: string; acao: 'novo-take' | 'nota' | 'pronto' | 'entregar' | 'nada' } {
  if (r.status === 'feito') return { texto: 'Concluído', acao: 'nada' }
  if (r.status === 'producao') return { texto: 'Com o Claude: roteiro, animações e sons', acao: 'nada' }
  if (r.status === 'pronto') return { texto: 'Copiar o pedido e mandar ao Claude', acao: 'entregar' }
  if (!r.takes.length) return { texto: 'Adicionar o take 1', acao: 'novo-take' }
  const i = r.takes.findIndex((t) => !t.nota?.trim())
  if (i >= 0) return { texto: `Escrever o que acontece no take ${i + 1}`, acao: 'nota' }
  return { texto: 'Marcar como pronto para o Claude', acao: 'pronto' }
}

export const numeroTake = (n: number) => String(n).padStart(2, '0')
const slug = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'roteiro'
export const pastaDoRoteiro = (r: Pick<Roteiro, 'titulo'>) => `projeto/roteiros-3d/${slug(r.titulo)}`
export const arquivoDoTake = (t: Pick<Take, 'nome'>, n: number) => `take-${numeroTake(n)}-${slug(t.nome)}.cena.json`
export const comandoPacote = (r: Pick<Roteiro, 'id'>) => `python plataforma/scripts/sandbox_roteiro.py ${r.id}`

/** Briefing do roteiro para o Claude (o mesmo texto que o sandbox_roteiro.py grava em roteiro.md). */
export function briefing(r: Roteiro, takes: readonly Take[], nomeDe: (id: string) => string | undefined = () => undefined): string {
  const l = ordenar([...takes])
  const linhas = [
    `# Roteiro 3D: ${r.titulo}`,
    '',
    `Etapa: ${nomeStatus(r.status)} · ${l.length} take(s) · id ${r.id}`,
    '',
    '## Ideia',
    r.ideia.trim() || '(sem ideia escrita)',
    '',
    '## Sequência de mapas (ordem do vídeo)',
  ]
  l.forEach((t, i) => {
    const origem = t.origem_id ? nomeDe(t.origem_id) : undefined
    linhas.push('', `### Take ${i + 1} — ${t.nome}`, `Arquivo: ${arquivoDoTake(t, i + 1)}${origem ? ` · cópia de "${origem}"` : ''}`, '', t.nota?.trim() || '(sem nota: o que acontece neste take ainda não foi escrito)')
  })
  linhas.push('', '## Para o Claude',
    '- Cada take é um mapa pronto: montar a cena com projeto/cena.js (câmera guardada = take). Não mudar o mapa sem pedir.',
    '- Ordem dos takes = ordem do vídeo. Mapa igual entre takes = mesmo lugar (continuidade).',
    '- Vídeo 3D é cinema (regra 17): canal/processo/16-video-3d-qualidade-e-custo.md e skill cinema-3d.',
    `- Pacote: ${comandoPacote(r)}`)
  return linhas.join('\n') + '\n'
}

// ---------- banco ----------

/** null = ainda não sabemos; false = migração dos roteiros não aplicada. */
let ok: boolean | null = null
export async function temRoteiros(): Promise<boolean> {
  if (ok !== null) return ok
  const { error } = await supabase.from('sandbox_roteiros').select('id', { head: true, count: 'exact' })
  ok = !error
  return ok
}

export async function listarRoteiros(): Promise<RoteiroComTakes[]> {
  const { data, error } = await supabase.from('sandbox_roteiros')
    .select(`id, titulo, ideia, status, atualizado_em, criado_em, takes:sandbox_cenas(${TAKE})`)
    .order('atualizado_em', { ascending: false })
  erro(error)
  return (data ?? []).map((r) => ({ ...(r as unknown as RoteiroComTakes), takes: ordenar((r as unknown as RoteiroComTakes).takes ?? []) }))
}

export async function abrirRoteiro(id: string): Promise<RoteiroComTakes> {
  const { data, error } = await supabase.from('sandbox_roteiros')
    .select(`id, titulo, ideia, status, atualizado_em, criado_em, takes:sandbox_cenas(${TAKE})`).eq('id', id).single()
  erro(error)
  const r = data as unknown as RoteiroComTakes
  return { ...r, takes: ordenar(r.takes ?? []) }
}

/** Cenários salvos (base e takes), sem o JSON da cena: para escolher de onde copiar. */
export async function listarCenarios(): Promise<CenarioBase[]> {
  const { data, error } = await supabase.from('sandbox_cenas')
    .select('id, nome, nicho, miniatura, atualizado_em, roteiro_id, ordem').order('atualizado_em', { ascending: false })
  erro(error)
  return (data ?? []) as CenarioBase[]
}

export type Fonte = { tipo: 'copia'; cenaId: string } | { tipo: 'branco' }

async function linhaDaFonte(f: Fonte, nome?: string) {
  if (f.tipo === 'branco') {
    const c = novaCena(nome || 'Take novo')
    return { nome: c.nome, nicho: null, cena: JSON.parse(paraJSON(c)) as Cena, miniatura: null, origem_id: null }
  }
  const { data, error } = await supabase.from('sandbox_cenas').select('nome, nicho, cena, miniatura').eq('id', f.cenaId).single()
  erro(error)
  return { nome: (nome || data!.nome as string).slice(0, 60), nicho: data!.nicho as string | null, cena: data!.cena as Cena, miniatura: data!.miniatura as string | null, origem_id: f.cenaId }
}

/** Grava a ordem 1..n na sequência dada (só o que mudou). */
export async function renumerar(atual: readonly Take[], ids: readonly string[]) {
  const antes = new Map(atual.map((t) => [t.id, t.ordem]))
  // passo 1 tira do caminho (ordem é livre, mas evita duas iguais no meio do caminho); passo 2 grava a final
  const mudam = ids.map((id, i) => [id, i + 1] as const).filter(([id, o]) => antes.get(id) !== o)
  for (const [id, o] of mudam) erro((await supabase.from('sandbox_cenas').update({ ordem: o }).eq('id', id)).error)
}

/** Novo take copiado (ou em branco) logo depois da posição `depois` (0 = vira o 1º; omitido = no fim). */
export async function adicionarTake(r: RoteiroComTakes, f: Fonte, membro: number | null, o: { nome?: string; depois?: number; nota?: string } = {}): Promise<string> {
  const linha = await linhaDaFonte(f, o.nome)
  const agora = new Date().toISOString()
  const { data, error } = await supabase.from('sandbox_cenas').insert({
    ...linha, roteiro_id: r.id, ordem: r.takes.length + 1, nota: o.nota ?? null,
    criado_por: membro, atualizado_por: membro, atualizado_em: agora,
  }).select('id').single()
  erro(error)
  const id = data!.id as string
  const ids = r.takes.map((t) => t.id)
  ids.splice(o.depois ?? ids.length, 0, id)
  await renumerar([...r.takes, { id, ordem: r.takes.length + 1 } as Take], ids)
  await tocar(r.id, membro)
  return id
}

export async function criarRoteiro(d: { titulo: string; ideia: string }, primeiro: Fonte, membro: number | null): Promise<string> {
  const { data, error } = await supabase.from('sandbox_roteiros')
    .insert({ titulo: d.titulo.trim().slice(0, 80) || 'Roteiro sem nome', ideia: d.ideia.slice(0, 4000), criado_por: membro, atualizado_por: membro })
    .select('id').single()
  erro(error)
  const id = data!.id as string
  await adicionarTake({ id, takes: [] } as unknown as RoteiroComTakes, primeiro, membro, { nome: primeiro.tipo === 'branco' ? 'Take 1' : undefined })
  return id
}

async function tocar(id: string, membro: number | null) {
  erro((await supabase.from('sandbox_roteiros').update({ atualizado_em: new Date().toISOString(), atualizado_por: membro }).eq('id', id)).error)
}

export async function mudarRoteiro(id: string, p: Partial<Pick<Roteiro, 'titulo' | 'ideia' | 'status'>>, membro: number | null) {
  erro((await supabase.from('sandbox_roteiros').update({ ...p, atualizado_em: new Date().toISOString(), atualizado_por: membro }).eq('id', id)).error)
}

export async function mudarTake(id: string, p: Partial<Pick<Take, 'nome' | 'nota'>>, membro: number | null) {
  const q: Record<string, unknown> = { ...p, atualizado_por: membro }
  if (p.nome !== undefined) {
    // o nome também mora dentro da cena (o editor mostra esse)
    const { data, error } = await supabase.from('sandbox_cenas').select('cena').eq('id', id).single()
    erro(error)
    q.cena = { ...(data!.cena as Cena), nome: p.nome }
  }
  erro((await supabase.from('sandbox_cenas').update(q).eq('id', id)).error)
}

export async function removerTake(r: RoteiroComTakes, id: string, membro: number | null) {
  erro((await supabase.from('sandbox_cenas').delete().eq('id', id)).error)
  const resto = r.takes.filter((t) => t.id !== id)
  await renumerar(resto, resto.map((t) => t.id))
  await tocar(r.id, membro)
}

/** Apaga o roteiro e os takes dele (cópias). Os cenários de origem não mudam. */
export async function apagarRoteiro(id: string) {
  erro((await supabase.from('sandbox_roteiros').delete().eq('id', id)).error)
}

/** Roteiro do take (para a barra do editor). */
export async function roteiroDoTake(cenaId: string): Promise<string | null> {
  const { data, error } = await supabase.from('sandbox_cenas').select('roteiro_id').eq('id', cenaId).maybeSingle()
  if (error) return null
  return (data?.roteiro_id as string | null) ?? null
}

/** Pacote completo (roteiro + cenas na ordem) para baixar como um arquivo só. */
export async function pacote(r: RoteiroComTakes, nomeDe: (id: string) => string | undefined) {
  const { data, error } = await supabase.from('sandbox_cenas').select('id, cena').eq('roteiro_id', r.id)
  erro(error)
  const cenas = new Map((data ?? []).map((d) => [d.id as string, d.cena as Cena]))
  return {
    roteiro: { id: r.id, titulo: r.titulo, ideia: r.ideia, status: r.status },
    briefing: briefing(r, r.takes, nomeDe),
    takes: r.takes.map((t, i) => ({ numero: i + 1, id: t.id, nome: t.nome, nota: t.nota, arquivo: arquivoDoTake(t, i + 1), origem: t.origem_id ? { id: t.origem_id, nome: nomeDe(t.origem_id) ?? null } : null, cena: cenas.get(t.id) })),
  }
}
