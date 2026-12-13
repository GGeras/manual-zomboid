/**
 * Memória local da Central: o que já foi baixado fica no aparelho e abre sem rede.
 *
 * - Arquivos do bucket 'catalogo' (Cache Storage do navegador):
 *   · prévias e anteriores: o caminho muda a cada versão (<id>-<hash>.<ext>), então o que está guardado vale para sempre;
 *     ficam as LIMITE_PREVIAS usadas por último (as mais velhas saem).
 *   · modelos/ (Sandbox): valem enquanto o hash de modelos/_hash.json (sandbox_modelos.py) for o mesmo; baixa o _hash 1x por sessão.
 * - Links assinados: pedidos em lote (1 chamada para muitas miniaturas) e reaproveitados até perto de vencer (localStorage).
 * - Consultas (catálogo, nichos, episódios, anotações abertas, sessões): a última resposta abre a tela na hora; a rede atualiza por trás.
 * Sem Cache Storage (navegador antigo, http): tudo cai para a rede, como antes.
 */
import type { QueryClient, QueryKey } from '@tanstack/react-query'
import { supabase } from './supabase'

const BALDE = 'catalogo'
const CACHE_PREVIAS = 'mz-previas-v1'
const CACHE_MODELOS = 'mz-modelos-v1'
const CACHE_DADOS = 'mz-dados-v1'
/** Prévias guardadas no aparelho (vídeos curtos; ~0,2–2 MB cada). */
export const LIMITE_PREVIAS = 600
const temCache = typeof caches !== 'undefined' && typeof window !== 'undefined' && window.isSecureContext
const chave = (caminho: string) => `https://mz.local/${BALDE}/${caminho.split('/').map(encodeURIComponent).join('/')}`

const ler = <T>(k: string, padrao: T): T => { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : padrao } catch { return padrao } }
const gravar = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* cheio ou bloqueado: só nesta sessão */ } }

// ---------- links assinados em lote ----------
const VALIDADE = 3600          // segundos do link
const FOLGA = 10 * 60_000      // troca o link 10 min antes de vencer
const K_LINKS = 'mz:links'
type Link = [url: string, ate: number]
const links = new Map<string, Link>(Object.entries(ler<Record<string, Link>>(K_LINKS, {})).filter(([, l]) => l[1] - FOLGA > Date.now()))
let gravarLinks = 0
function guardarLinks() {
  clearTimeout(gravarLinks)
  gravarLinks = window.setTimeout(() => {
    const agora = Date.now()
    const vivos = [...links].filter(([, l]) => l[1] - FOLGA > agora).slice(-1500)
    gravar(K_LINKS, Object.fromEntries(vivos))
  }, 800)
}
let fila = new Map<string, ((u: string | null) => void)[]>()
let agendado = 0
async function pedirLote() {
  const lote = fila
  fila = new Map()
  agendado = 0
  const caminhos = [...lote.keys()]
  for (let i = 0; i < caminhos.length; i += 200) {
    const parte = caminhos.slice(i, i + 200)
    let r: { path: string | null; signedUrl: string | null; error: string | null }[] = []
    try {
      const { data, error } = await supabase.storage.from(BALDE).createSignedUrls(parte, VALIDADE)
      if (!error && data) r = data as typeof r
    } catch { /* sem rede: cada um recebe null */ }
    const porCaminho = new Map(r.filter((x) => x.path && x.signedUrl && !x.error).map((x) => [x.path!, x.signedUrl!]))
    const ate = Date.now() + VALIDADE * 1000
    for (const c of parte) {
      const u = porCaminho.get(c) ?? null
      if (u) links.set(c, [u, ate])
      for (const f of lote.get(c) ?? []) f(u)
    }
  }
  guardarLinks()
}
/** Link assinado (1 h) de um arquivo do bucket. Vários pedidos no mesmo instante viram uma chamada só. null = não existe. */
export function assinar(caminho: string): Promise<string | null> {
  const l = links.get(caminho)
  if (l && l[1] - FOLGA > Date.now()) return Promise.resolve(l[0])
  return new Promise((res) => {
    const espera = fila.get(caminho)
    if (espera) espera.push(res)
    else fila.set(caminho, [res])
    if (!agendado) agendado = window.setTimeout(pedirLote, 16)
  })
}

// ---------- arquivos guardados no aparelho ----------
const K_USO = 'mz:previas-uso'
let uso: string[] | null = null
let gravarUso = 0
function usou(k: string) {
  uso ??= ler<string[]>(K_USO, [])
  const i = uso.lastIndexOf(k)
  if (i >= 0) uso.splice(i, 1)
  uso.push(k)
  const sobra = uso.length > LIMITE_PREVIAS ? uso.splice(0, uso.length - LIMITE_PREVIAS) : []
  if (sobra.length) caches.open(CACHE_PREVIAS).then((c) => Promise.all(sobra.map((s) => c.delete(s)))).catch(() => {})
  clearTimeout(gravarUso)
  gravarUso = window.setTimeout(() => gravar(K_USO, uso), 1000)
}

const emCurso = new Map<string, Promise<Blob | null>>()
/**
 * Arquivo do bucket como Blob, do aparelho se já estiver guardado (e com a mesma `versao`); senão da rede, e guarda.
 * `guardar: false` só lê da rede (arquivo sem versão conhecida). null = não existe / sem rede.
 */
export function baixarLocal(caminho: string, opc: { onde: 'previas' | 'modelos'; versao?: string | null; guardar?: boolean } = { onde: 'previas' }): Promise<Blob | null> {
  const k = chave(caminho)
  const id = `${opc.onde}|${k}|${opc.versao ?? ''}`
  let p = emCurso.get(id)
  if (p) return p
  p = (async () => {
    const nome = opc.onde === 'previas' ? CACHE_PREVIAS : CACHE_MODELOS
    const pode = temCache && opc.guardar !== false
    if (pode) {
      try {
        const c = await caches.open(nome)
        const r = await c.match(k)
        if (r && (opc.versao == null || r.headers.get('x-mz-versao') === opc.versao)) {
          if (opc.onde === 'previas') usou(k)
          return await r.blob()
        }
      } catch { /* cache indisponível: segue pela rede */ }
    }
    const url = await assinar(caminho)
    if (!url) return null
    const res = await fetch(url).catch(() => null)
    if (!res?.ok) return null
    const b = await res.blob()
    if (pode) {
      caches.open(nome).then((c) => c.put(k, new Response(b, { headers: { 'content-type': res.headers.get('content-type') ?? b.type, 'x-mz-versao': opc.versao ?? '' } })))
        .then(() => { if (opc.onde === 'previas') usou(k) }).catch(() => {})
    }
    return b
  })().finally(() => emCurso.delete(id))
  emCurso.set(id, p)
  return p
}

/** A prévia já está guardada no aparelho? (sem baixar nada) */
export async function temLocal(caminho: string): Promise<boolean> {
  if (!temCache) return false
  try { return !!(await (await caches.open(CACHE_PREVIAS)).match(chave(caminho))) } catch { return false }
}

// ---------- modelos da Sandbox: valem pelo hash do modelos/_hash.json ----------
let hashes: Promise<Record<string, string> | null> | null = null
/** Hash de cada arquivo de modelos/ (o sandbox_modelos.py grava a cada envio). Baixa 1x por sessão, sempre da rede. */
export function hashesModelos(): Promise<Record<string, string> | null> {
  hashes ??= (async () => {
    const url = await assinar('modelos/_hash.json')
    if (!url) return null
    const r = await fetch(url, { cache: 'no-store' }).catch(() => null)
    return r?.ok ? ((await r.json()) as Record<string, string>) : null
  })().catch(() => null)
  return hashes
}
/** Arquivo de modelos/<caminho>: do aparelho se o hash bate; sem hash conhecido, da rede (sem guardar). */
export async function modeloLocal(caminho: string): Promise<Blob | null> {
  const h = (await hashesModelos())?.[caminho]
  return baixarLocal(`modelos/${caminho}`, { onde: 'modelos', versao: h ?? null, guardar: !!h })
}

// ---------- consultas guardadas: a tela abre com a última resposta ----------
const K_UID = 'mz:uid'
/** Consultas que valem guardar (grandes e usadas na abertura). */
const GUARDADAS: QueryKey[] = [['catalogo'], ['cenario-nichos'], ['episodios'], ['catalogo-notas', 'abertas'], ['catalogo-notas', 'sessoes'], ['catalogo-sessoes']]
const nomeDe = (k: QueryKey) => JSON.stringify(k)
const guardada = (k: QueryKey) => GUARDADAS.some((g) => nomeDe(g) === nomeDe(k))
const chaveDados = (uid: string, k: QueryKey) => `https://mz.local/q/${encodeURIComponent(uid)}/${encodeURIComponent(nomeDe(k))}`

/** Põe na memória do app as últimas respostas guardadas deste membro (antes da 1ª tela). Ficam "velhas": a rede atualiza logo. */
export async function hidratar(qc: QueryClient) {
  const uid = ler<string | null>(K_UID, null)
  if (!temCache || !uid) return
  try {
    const c = await caches.open(CACHE_DADOS)
    await Promise.all(GUARDADAS.map(async (k) => {
      const r = await c.match(chaveDados(uid, k))
      if (!r) return
      const { t, d } = (await r.json()) as { t: number; d: unknown }
      if (qc.getQueryData(k) === undefined) qc.setQueryData(k, d, { updatedAt: Math.min(t, Date.now() - 60 * 60_000) })
    }))
  } catch { /* sem memória: abre pela rede */ }
}

/** Guarda as respostas novas das consultas da lista (1 s depois da última mudança). */
export function persistir(qc: QueryClient, uid: string) {
  gravar(K_UID, uid)
  if (!temCache) return () => {}
  const pendentes = new Map<string, QueryKey>()
  let t = 0
  const salvar = async () => {
    const lista = [...pendentes.values()]
    pendentes.clear()
    try {
      const c = await caches.open(CACHE_DADOS)
      await Promise.all(lista.map((k) => {
        const d = qc.getQueryData(k)
        return d === undefined ? undefined : c.put(chaveDados(uid, k), new Response(JSON.stringify({ t: Date.now(), d }), { headers: { 'content-type': 'application/json' } }))
      }))
    } catch { /* cheio ou bloqueado: abre pela rede na próxima */ }
  }
  return qc.getQueryCache().subscribe((e) => {
    if (e.type !== 'updated' || e.action.type !== 'success' || !guardada(e.query.queryKey)) return
    pendentes.set(nomeDe(e.query.queryKey), e.query.queryKey)
    clearTimeout(t)
    t = window.setTimeout(salvar, 1000)
  })
}

/** Sair da conta: apaga os dados guardados e os links (prévias e modelos ficam: não têm dado pessoal e economizam rede). */
export async function esquecer() {
  try { localStorage.removeItem(K_UID); localStorage.removeItem(K_LINKS); localStorage.removeItem('mz:membro') } catch { /* nada guardado */ }
  links.clear()
  if (temCache) await caches.delete(CACHE_DADOS).catch(() => false)
}
