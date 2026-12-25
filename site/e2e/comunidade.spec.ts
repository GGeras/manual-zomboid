// Comunidade de verdade (banco do Supabase), sem login: o que qualquer visitante vê e o que exige conta.
// Contas e posts de teste não existem mais (nada de dado fictício no site); o fluxo logado depende do login configurado.
import { expect, test, type Page } from '@playwright/test'

/** primeiro tópico real da aba Shorts (cada Short abre um sozinho) */
async function primeiroTopico(page: Page) {
  await page.goto('/comunidade/c/videos')
  const link = page.locator('a[href^="/comunidade/t/"]').first()
  await expect(link).toBeVisible()
  return (await link.getAttribute('href'))!
}

test('feed real, sem dados de exemplo', async ({ page }) => {
  const href = await primeiroTopico(page)
  await expect(page.getByText('Mordida sempre infecta', { exact: false })).toHaveCount(0)
  await page.goto(href)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
})

test('tópicos dos Shorts ficam só na aba Shorts', async ({ page }) => {
  for (const url of ['/comunidade', '/comunidade?ordem=novos', '/comunidade?ordem=sem-resposta']) {
    await page.goto(url)
    await expect(page.getByRole('heading', { level: 1, name: 'Comunidade' })).toBeVisible()
    await expect(page.locator('main article').filter({ hasText: 'Discussão:' })).toHaveCount(0)
  }
  await page.goto('/comunidade/c/videos')
  await expect(page.locator('main article').filter({ hasText: 'Discussão:' }).first()).toBeVisible()
})

test('tierlist grande: escolhe o tipo, acha pela busca e abre o voto', async ({ page }) => {
  await page.goto('/comunidade/tierlists/armas-corpo-a-corpo')
  const linha = page.locator('main button[aria-haspopup="dialog"]')
  await expect(page.getByRole('heading', { name: 'Escolha o tipo' })).toBeVisible()
  await expect(linha).toHaveCount(0)
  await expect(async () => {
    await page.locator('main button').filter({ hasText: 'Machados' }).first().click()
    await expect(linha.first()).toBeVisible({ timeout: 2000 })
  }).toPass({ timeout: 30_000 })
  await page.getByRole('searchbox', { name: 'Buscar item' }).fill('machado de bombeiro')
  await linha.filter({ hasText: 'Machado de Bombeiro' }).first().click()
  await expect(page.locator('dialog[open]').getByRole('button', { name: /^S\+/ })).toBeVisible()
})

test('entrar: usuário e senha; o que não está configurado fica interditado', async ({ page }) => {
  await page.goto('/comunidade')
  await expect(async () => {
    if (!(await page.locator('dialog[open]').count())) await page.getByRole('button', { name: 'Entrar', exact: true }).first().click()
    await expect(page.locator('dialog[open]')).toBeVisible({ timeout: 2000 })
  }).toPass({ timeout: 30_000 })
  const modal = page.locator('dialog[open]')
  await expect(modal.getByText('Conta de teste')).toHaveCount(0)
  await expect(modal.getByLabel('Usuário ou e-mail')).toBeVisible()
  await expect(modal.getByRole('tab', { name: 'Criar conta' })).toBeVisible()
  await expect(modal.getByText(/em desenvolvimento/i).first()).toBeAttached()
})

test('votar na tierlist exige conta', async ({ page }) => {
  await page.goto('/comunidade/tierlists/profissoes')
  await expect(page.getByRole('heading', { name: /Melhor profissão/i })).toBeVisible()
  await expect(async () => {
    if (!(await page.getByRole('button', { name: /^S\+/ }).count())) await page.locator('main button').filter({ hasText: 'Bombeiro' }).first().click()
    await expect(page.getByRole('button', { name: /^S\+/ }).first()).toBeVisible({ timeout: 2000 })
  }).toPass({ timeout: 30_000 })
  await page.getByRole('button', { name: /^S\+/ }).first().click()
  await expect(page.locator('dialog[open]').getByRole('heading', { name: /Entre e/i })).toBeVisible()
})

test('tierlists oficiais: armas, armas de fogo, mochilas, profissões e traços', async ({ page }) => {
  await page.goto('/comunidade/tierlists')
  for (const t of ['Melhor arma corpo a corpo', 'Melhor arma de fogo', 'Melhor mochila ou bolsa', 'Melhor profissão (build)', 'Traços que valem os pontos'])
    await expect(page.getByText(t, { exact: true }).first()).toBeVisible()
})

test('cartões de compartilhamento, manifest e discussões do Guia', async ({ page, request }) => {
  const topico = await primeiroTopico(page)
  for (const url of [`${topico}/opengraph-image`, '/comunidade/tierlists/armas-corpo-a-corpo/opengraph-image']) {
    const r = await request.get(url)
    expect(r.status(), url).toBe(200)
    expect(r.headers()['content-type']).toContain('image/png')
    expect((await r.body()).length).toBeGreaterThan(10_000)
  }
  const m = await (await request.get('/manifest.webmanifest')).json()
  expect(m.display).toBe('standalone')
  expect(m.icons.some((i: { purpose?: string }) => i.purpose === 'maskable')).toBe(true)
  await page.goto('/guias/ferimentos-e-infeccao')
  await expect(page.getByRole('heading', { name: 'Na Comunidade' })).toBeVisible()
})
