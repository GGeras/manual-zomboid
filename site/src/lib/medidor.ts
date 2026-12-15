// Medição própria de acessos (migração 20261215100000_painel_moderacao.sql). Sem cookie, sem IP, sem conta:
// o navegador guarda só um id aleatório (localStorage). Respeita "Não rastrear" / GPC e não mede robôs nem o dev.
// Fala direto com a API do Supabase (fetch) para não baixar o supabase-js em toda página.
import { CONFIG, comunidadeAtiva } from '@/config/publico'

const HOSTS = ['manualzomboid.site', 'www.manualzomboid.site']
export type NomeEvento = 'abrir_entrar' | 'criar_conta' | 'entrar' | 'compartilhar' | 'buscar' | 'instalar_app' | 'link_externo' | 'erro'

export function medirLigado() {
  if (typeof window === 'undefined' || !comunidadeAtiva) return false
  if (!HOSTS.includes(location.hostname)) return false
  const n = navigator as Navigator & { globalPrivacyControl?: boolean }
  if (n.webdriver || n.doNotTrack === '1' || n.globalPrivacyControl) return false
  return true
}

/** chama uma função pública do banco (as que o visitante anônimo pode chamar) */
export async function rpcPublico<T = unknown>(nome: string, corpo: object, keepalive = false): Promise<T | null> {
  const chave = CONFIG.comunidade.supabaseChavePublica!
  const r = await fetch(`${CONFIG.comunidade.supabaseUrl}/rest/v1/rpc/${nome}`, {
    method: 'POST', keepalive, body: JSON.stringify(corpo),
    headers: { apikey: chave, 'content-type': 'application/json' },
  })
  if (!r.ok) return null
  const t = await r.text()
  return t ? (JSON.parse(t) as T) : null
}

const aleatorio = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => (b % 36).toString(36)).join('')

/** id do navegador (fica) e se é a primeira visita */
export function visitante(): { id: string; novo: boolean } {
  try {
    const v = localStorage.getItem('mz-v')
    if (v && /^[a-z0-9]{8,40}$/.test(v)) return { id: v, novo: false }
    const id = aleatorio()
    localStorage.setItem('mz-v', id)
    return { id, novo: true }
  } catch { return { id: aleatorio(), novo: true } }
}
/** sessão: some com 30 min sem atividade */
export function sessao(): string {
  try {
    const s = JSON.parse(localStorage.getItem('mz-s') ?? 'null') as { id: string; ate: number } | null
    const id = s && s.ate > Date.now() && /^[a-z0-9]{8,40}$/.test(s.id) ? s.id : aleatorio()
    localStorage.setItem('mz-s', JSON.stringify({ id, ate: Date.now() + 30 * 60_000 }))
    return id
  } catch { return aleatorio() }
}

export function aparelho(ua = navigator.userAgent) {
  const dispositivo = /iPad|Tablet/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua)) ? 'tablet' : /Mobi|iPhone|Android/i.test(ua) ? 'celular' : 'computador'
  const navegador = /Edg\//.test(ua) ? 'Edge' : /OPR\/|Opera/.test(ua) ? 'Opera' : /SamsungBrowser/.test(ua) ? 'Samsung' : /Firefox|FxiOS/.test(ua) ? 'Firefox'
    : /CriOS|Chrome/.test(ua) ? 'Chrome' : /Safari/.test(ua) ? 'Safari' : 'Outro'
  const sistema = /Android/.test(ua) ? 'Android' : /iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Windows/.test(ua) ? 'Windows' : /CrOS/.test(ua) ? 'ChromeOS'
    : /Mac OS/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Outro'
  return { dispositivo, navegador, sistema }
}

/** de onde veio: utm_source ou o domínio de quem mandou (vazio = direto ou de dentro do site) */
export function origem(): string | null {
  const utm = new URLSearchParams(location.search).get('utm_source')
  if (utm) return utm.toLowerCase().slice(0, 100)
  try {
    if (!document.referrer) return null
    const h = new URL(document.referrer).hostname.replace(/^www\./, '')
    return HOSTS.some((x) => x.replace(/^www\./, '') === h) ? null : h
  } catch { return null }
}

/** evento de uso (abriu Entrar, criou conta, compartilhou…). Nunca quebra a página. */
export function evento(nome: NomeEvento, valor?: string | null) {
  if (!medirLigado()) return
  rpcPublico('registrar_evento', { p_nome: nome, p_valor: valor ? valor.slice(0, 160) : null, p_caminho: location.pathname, p_visitante: visitante().id }, true).catch(() => {})
}

export interface AjustesPublicos { pausada: boolean; cadastro_fechado: boolean; aviso: string | null; chat_fechado?: boolean; chat_intervalo?: number }
let ajustes: Promise<AjustesPublicos | null> | null = null
/** controle da Comunidade feito pelo painel (pausada, cadastro fechado, aviso no topo). Uma chamada por carregamento. */
export function ajustesPublicos(): Promise<AjustesPublicos | null> {
  if (!comunidadeAtiva || typeof window === 'undefined') return Promise.resolve(null)
  ajustes ??= rpcPublico<AjustesPublicos>('ajustes_publicos', {}).catch(() => null)
  return ajustes
}
