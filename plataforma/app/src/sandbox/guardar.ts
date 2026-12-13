/**
 * Onde as cenas ficam: tabela `sandbox_cenas` no Supabase (compartilhada Jose/Bruno).
 * Enquanto a migração 20261210120000_sandbox_cenas.sql não estiver aplicada, cai para o navegador (localStorage).
 * Exportar/importar `.cena.json` funciona nos dois casos.
 */
import { supabase } from '../supabase'
import { lerCena, paraJSON, type Cena } from './cena'

export type Onde = 'banco' | 'navegador'
export type Resumo = { id: string; nome: string; atualizado: string; onde: Onde }

// ---------- navegador ----------
const PREFIXO = 'mz:sandbox:'
const chave = (id: string) => `${PREFIXO}${id}`

function listarLocal(): Resumo[] {
  const out: Resumo[] = []
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)
    if (!k?.startsWith(PREFIXO)) continue
    try {
      const d = JSON.parse(localStorage.getItem(k)!) as { nome: string; atualizado: string }
      out.push({ id: k.slice(PREFIXO.length), nome: d.nome, atualizado: d.atualizado, onde: 'navegador' })
    } catch { /* entrada quebrada: ignora */ }
  }
  return out
}

// ---------- banco ----------
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
/** null = ainda não sabemos; false = tabela não existe (migração pendente). */
let bancoOk: boolean | null = null
const semTabela = (e: { code?: string; message?: string }) =>
  e.code === '42P01' || e.code === 'PGRST205' || /sandbox_cenas/.test(e.message ?? '')

export async function temBanco(): Promise<boolean> {
  if (bancoOk !== null) return bancoOk
  const { error } = await supabase.from('sandbox_cenas').select('id', { head: true, count: 'exact' })
  bancoOk = !error || !semTabela(error)
  return bancoOk
}

export async function listar(): Promise<Resumo[]> {
  const local = listarLocal()
  let banco: Resumo[] = []
  if (await temBanco()) {
    // takes de roteiro (cópias) ficam na tela Roteiros; aqui só os cenários base. Sem a migração dos roteiros: todos.
    let { data, error } = await supabase.from('sandbox_cenas').select('id, nome, atualizado_em').is('roteiro_id', null).order('atualizado_em', { ascending: false })
    if (error) ({ data, error } = await supabase.from('sandbox_cenas').select('id, nome, atualizado_em').order('atualizado_em', { ascending: false }))
    if (error) throw new Error(error.message)
    banco = (data ?? []).map((r) => ({ id: r.id as string, nome: r.nome as string, atualizado: r.atualizado_em as string, onde: 'banco' as const }))
  }
  return [...banco, ...local].sort((a, b) => b.atualizado.localeCompare(a.atualizado))
}

let semMiniatura = false
/** Salva e devolve o id final (no banco, uma cena nova ganha uuid). `miniatura` = JPEG pequeno (data URL) para as listas. */
export async function salvar(id: string, c: Cena, membro: number | null, miniatura?: string | null): Promise<{ id: string; onde: Onde }> {
  const dados = JSON.parse(paraJSON(c)) as Cena
  if (await temBanco()) {
    const agora = new Date().toISOString()
    const linha: Record<string, unknown> = { nome: c.nome.trim().slice(0, 60) || 'Cenário', nicho: c.nicho, cena: dados, atualizado_em: agora, atualizado_por: membro }
    if (miniatura && !semMiniatura && miniatura.length <= 120000) linha.miniatura = miniatura
    if (UUID.test(id)) {
      let { data, error } = await supabase.from('sandbox_cenas').update(linha).eq('id', id).select('id')
      if (error && 'miniatura' in linha) { semMiniatura = true; delete linha.miniatura; ({ data, error } = await supabase.from('sandbox_cenas').update(linha).eq('id', id).select('id')) }
      if (error) throw new Error(error.message)
      if (data?.length) return { id, onde: 'banco' }
    }
    let { data, error } = await supabase.from('sandbox_cenas').insert({ ...linha, criado_por: membro }).select('id').single()
    if (error && 'miniatura' in linha) { semMiniatura = true; delete linha.miniatura; ({ data, error } = await supabase.from('sandbox_cenas').insert({ ...linha, criado_por: membro }).select('id').single()) }
    if (error) throw new Error(error.message)
    if (!UUID.test(id)) localStorage.removeItem(chave(id)) // veio do navegador: passa a morar no banco
    return { id: data!.id as string, onde: 'banco' }
  }
  localStorage.setItem(chave(id), JSON.stringify({ nome: c.nome, atualizado: new Date().toISOString(), cena: dados }))
  return { id, onde: 'navegador' }
}

export async function abrir(r: Pick<Resumo, 'id' | 'onde'>): Promise<Cena> {
  if (r.onde === 'banco') {
    const { data, error } = await supabase.from('sandbox_cenas').select('cena').eq('id', r.id).single()
    if (error) throw new Error(error.message)
    return lerCena(JSON.stringify(data.cena))
  }
  const t = localStorage.getItem(chave(r.id))
  if (!t) throw new Error('Cenário não encontrado')
  return lerCena(JSON.stringify((JSON.parse(t) as { cena: unknown }).cena))
}

export async function apagar(r: Pick<Resumo, 'id' | 'onde'>) {
  if (r.onde === 'banco') {
    const { error } = await supabase.from('sandbox_cenas').delete().eq('id', r.id)
    if (error) throw new Error(error.message)
  } else localStorage.removeItem(chave(r.id))
}

export function novoId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
}

export function baixarJSON(c: Cena) {
  const url = URL.createObjectURL(new Blob([paraJSON(c)], { type: 'application/json' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: `${c.nome.replace(/[^\w-]+/g, '_') || 'cenario'}.cena.json` })
  a.click()
  URL.revokeObjectURL(url)
}

/** Miniatura das listas: o quadro do visor reduzido a JPEG 320 px de largura (~15 kB). */
export function reduzir(png: string, largura = 320): Promise<string | null> {
  return new Promise((ok) => {
    const img = new Image()
    img.onload = () => {
      const c = document.createElement('canvas')
      c.width = largura; c.height = Math.max(1, Math.round(img.height * largura / img.width))
      c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height)
      ok(c.toDataURL('image/jpeg', 0.72))
    }
    img.onerror = () => ok(null)
    img.src = png
  })
}
