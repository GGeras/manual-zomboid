// Proteções do site: JSON dentro de <script>, volta do login e cabeçalhos HTTP. Puro e testado (seguranca.test.ts).

/** JSON para dentro de um <script>: texto de usuário não pode fechar a tag. O valor lido continua o mesmo. */
export const jsonParaScript = (dado: unknown) =>
  JSON.stringify(dado).replace(/[<>\u2028\u2029]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`)

/** "para" da volta do login: só caminho deste site ("//outro.com" e "/\outro.com" saem do site). */
export function destinoInterno(para: string | null, origem: string, padrao = '/comunidade'): string {
  if (!para?.startsWith('/')) return padrao
  try {
    const u = new URL(para, origem)
    return u.origin === new URL(origem).origin ? u.pathname + u.search + u.hash : padrao
  } catch { return padrao }
}

/** Cabeçalhos de todas as páginas (next.config.ts). Script em linha liberado: o Next injeta os dele sem nonce nas páginas em cache. */
export function cabecalhos({ supabase, dev }: { supabase: string | null; dev: boolean }) {
  const banco = supabase ? `${supabase} ${supabase.replace(/^http/, 'ws')}` : ''
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''} https://challenges.cloudflare.com https://static.cloudflareinsights.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    "media-src 'self' blob:",
    `connect-src 'self' data: blob: ${banco} https://discord.com https://cloudflareinsights.com${dev ? ' ws: http://localhost:*' : ''}`,
    'frame-src https://www.youtube-nocookie.com https://challenges.cloudflare.com',
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
  ].map((x) => x.replace(/\s+/g, ' ').trim()).join('; ')
  return [
    { key: 'Content-Security-Policy', value: csp },
    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
    { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  ]
}
