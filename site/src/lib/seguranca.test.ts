import { beforeEach, describe, expect, it, vi } from 'vitest'
import { markdown } from './markdown'
import { cabecalhos, destinoInterno, jsonParaScript } from './seguranca'

describe('JSON dentro de <script>', () => {
  it('texto com sinais de tag sai escapado e o dado lido continua igual', () => {
    const dado = { headline: 'Oi</script><script>alert(1)</script><!-- \u2028' }
    const s = jsonParaScript(dado)
    expect(s).not.toMatch(/[<>\u2028\u2029]/)
    expect(JSON.parse(s)).toEqual(dado)
  })
})

describe('volta do login', () => {
  const site = 'https://manualzomboid.site'
  it('aceita só caminho do próprio site', () => {
    expect(destinoInterno('/comunidade/t/abc?x=1#respostas', site)).toBe('/comunidade/t/abc?x=1#respostas')
  })
  it.each([null, '', '//mau.com', '/\\mau.com', '/\t/mau.com', 'https://mau.com', 'javascript:alert(1)', 'comunidade'])('%s volta para a Comunidade', (para) => {
    expect(destinoInterno(para, site)).toBe('/comunidade')
  })
})

describe('link do post', () => {
  const html = (s: string) => markdown(s).map((b) => b.valor).join('')
  it.each(['[x](//mau.com)', '[x](/\\mau.com)'])('%s não vira link', (t) => expect(html(t)).not.toContain('<a '))
  it('caminho do site continua virando link', () => expect(html('[guia](/guias/sono)')).toContain('href="/guias/sono"'))
})

describe('cabeçalhos', () => {
  const h = Object.fromEntries(cabecalhos({ supabase: 'https://abc.supabase.co', dev: false }).map((x) => [x.key.toLowerCase(), x.value]))
  it('manda as proteções básicas', () => {
    expect(Object.keys(h)).toEqual(expect.arrayContaining(['content-security-policy', 'x-frame-options', 'strict-transport-security', 'x-content-type-options', 'referrer-policy', 'permissions-policy']))
  })
  it('a CSP libera o banco e não libera eval fora do dev', () => {
    expect(h['content-security-policy']).toContain('https://abc.supabase.co wss://abc.supabase.co')
    expect(h['content-security-policy']).not.toContain('unsafe-eval')
  })
})

describe('conta no navegador', () => {
  const guardado = new Map<string, string>()
  beforeEach(() => {
    vi.resetModules(); guardado.clear()
    const ls = { getItem: (k: string) => guardado.get(k) ?? null, setItem: (k: string, v: string) => void guardado.set(k, v), removeItem: (k: string) => void guardado.delete(k), key: (i: number) => [...guardado.keys()][i] ?? null, get length() { return guardado.size } }
    vi.stubGlobal('localStorage', ls); vi.stubGlobal('window', { addEventListener: () => {} })
  })
  const perfil = (usuario: string) => ({ usuario, nome: usuario, avatar: null, bio: '', papel: 'usuario' as const, criadoEm: '' })
  const lido = () => JSON.parse(guardado.get('mz-comunidade-v1')!)
  it('sair apaga votos, denúncias e rascunhos da conta', async () => {
    const l = await import('./comunidade/local')
    l.entrarLocal(perfil('Ana'), { 't:1': true }, 'visivel')
    l.mudar((e) => ({ ...e, tlVotos: { 'a::b': { tier: 'S', anonimo: true } }, denuncias: { 't:1': true } }))
    guardado.set('mz-rascunho:topico', 'x'); guardado.set('mz-v', 'fica')
    l.sairLocal()
    expect(lido()).toMatchObject({ conta: null, votos: {}, base: {}, tlVotos: {}, denuncias: {}, visibilidade: 'perguntar' })
    expect(guardado.has('mz-rascunho:topico')).toBe(false)
    expect(guardado.get('mz-v')).toBe('fica')
  })
  it('outra conta não herda nada; a mesma conta continua', async () => {
    const l = await import('./comunidade/local')
    l.entrarLocal(perfil('Ana'), {}, 'visivel')
    l.mudar((e) => ({ ...e, denuncias: { 't:1': true } }))
    l.entrarLocal(perfil('Ana'), {}, 'visivel')
    expect(lido().denuncias).toEqual({ 't:1': true })
    l.entrarLocal(perfil('Beto'), {}, 'anonimo')
    expect(lido()).toMatchObject({ denuncias: {}, visibilidade: 'anonimo' })
  })
})
