// Webhook da Kiwify -> tabela kit_compradores. Roda como Edge Function no Supabase da Comunidade
// (o site não guarda segredo). URL a colar na Kiwify: https://<projeto>.supabase.co/functions/v1/kiwify-webhook
// Segredo: KIWIFY_TOKEN (o token do webhook na Kiwify). Deploy com --no-verify-jwt (quem chama é a Kiwify, não um usuário).
// A Kiwify assina o corpo com HMAC-SHA1(token) e manda em ?signature=. Conferir no 1º teste do painel da Kiwify.
import { createClient } from 'npm:@supabase/supabase-js@2'

const ATIVA = new Set(['paid', 'approved'])
const CANCELA = new Set(['refunded', 'chargedback', 'refund_requested'])

async function hmacSha1(chave: string, corpo: string) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(chave), { name: 'HMAC', hash: 'SHA-1' }, false, ['sign'])
  const s = await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(corpo))
  return [...new Uint8Array(s)].map((b) => b.toString(16).padStart(2, '0')).join('')
}
function igual(a: string, b: string) {
  if (a.length !== b.length) return false
  let d = 0
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return d === 0
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return new Response('método', { status: 405 })
  const token = Deno.env.get('KIWIFY_TOKEN')
  if (!token) return new Response('sem token', { status: 503 })
  const corpo = await req.text()
  const assinatura = new URL(req.url).searchParams.get('signature') ?? ''
  if (!igual(assinatura, await hmacSha1(token, corpo))) return new Response('assinatura', { status: 401 })

  const p = JSON.parse(corpo)
  const email = String(p?.Customer?.email ?? '').trim().toLowerCase()
  const st = String(p?.order_status ?? '')
  if (!email || !(ATIVA.has(st) || CANCELA.has(st))) return new Response('ignorado', { status: 200 })

  const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
  const { error } = await sb.from('kit_compradores').upsert({
    email, status: ATIVA.has(st) ? 'ativo' : 'cancelado', pedido: String(p?.order_id ?? ''), atualizado_em: new Date().toISOString(),
  })
  if (error) return new Response('erro', { status: 500 }) // a Kiwify tenta de novo
  return new Response('ok', { status: 200 })
})
