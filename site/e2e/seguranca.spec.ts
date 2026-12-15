// Cabeçalhos de proteção e CSP: as páginas respondem com eles e nada do próprio site é bloqueado.
import { expect, test } from '@playwright/test'

test('cabeçalhos de proteção em todas as páginas', async ({ request }) => {
  for (const url of ['/', '/comunidade', '/comunidade/tierlists', '/comunidade/entrar/callback']) {
    const h = (await request.get(url)).headers()
    expect(h['content-security-policy'], url).toContain("frame-ancestors 'self'")
    expect(h['x-frame-options'], url).toBe('SAMEORIGIN')
    expect(h['x-content-type-options'], url).toBe('nosniff')
    expect(h['strict-transport-security'], url).toContain('max-age')
  }
})

test('a CSP não bloqueia nada do site', async ({ page }) => {
  const bloqueios: string[] = []
  page.on('console', (m) => { if (/Content Security Policy/i.test(m.text())) bloqueios.push(m.text()) })
  for (const url of ['/', '/guias/sono', '/comunidade', '/comunidade/chat', '/comunidade/novo', '/comunidade/tierlists/armas-corpo-a-corpo']) {
    await page.goto(url, { waitUntil: 'load' })
    await page.waitForTimeout(1200)
  }
  expect(bloqueios).toEqual([])
})
