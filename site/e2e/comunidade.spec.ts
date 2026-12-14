// Fluxo completo da Comunidade no modo prévia: cadastro, postar com imagem, comentar com menção, Brabo,
// editar e apagar a própria resposta, editar o tópico, denunciar, perfil (bio, selo) e apagar o tópico.
import { expect, test, type Locator, type Page } from '@playwright/test'
import zlib from 'node:zlib'

/** PNG sólido gerado na hora (sem arquivo no repo) */
function png(w = 64, h = 48) {
  const crcT = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c })
  const crc = (b: Buffer) => { let c = -1; for (const x of b) c = crcT[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0 }
  const bloco = (tipo: string, dados: Buffer) => { const t = Buffer.concat([Buffer.from(tipo), dados]); const l = Buffer.alloc(4); l.writeUInt32BE(dados.length); const c = Buffer.alloc(4); c.writeUInt32BE(crc(t)); return Buffer.concat([l, t, c]) }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2
  const linhas = Buffer.alloc((w * 3 + 1) * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) linhas.set([140, 224, 74], y * (w * 3 + 1) + 1 + x * 3)
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), bloco('IHDR', ihdr), bloco('IDAT', zlib.deflateSync(linhas)), bloco('IEND', Buffer.alloc(0))])
}

/** abre um menu e clica no item; tenta de novo se o clique caiu antes da página hidratar */
async function menu(page: Page, botao: Locator, item: string | RegExp | null) {
  const alvo = item == null ? page.getByRole('menuitem').first() : page.getByRole('menuitem', { name: item })
  await expect(async () => {
    if (!(await alvo.isVisible())) await botao.click()
    await expect(alvo).toBeVisible({ timeout: 2000 })
  }).toPass({ timeout: 30_000 })
  await alvo.click()
}

async function entrar(page: Page, usuario: string) {
  await page.goto('/comunidade')
  await page.getByRole('button', { name: 'Entrar', exact: true }).first().click()
  await page.locator('#entrar-usuario').fill(usuario)
  await page.getByRole('button', { name: 'Testar' }).click()
  await expect(page.getByLabel(`Conta de ${usuario}`)).toBeVisible()
}

test('cadastro, post com imagem, resposta, Brabo, editar, denunciar, perfil e apagar', async ({ page }) => {
  page.on('dialog', (d) => d.accept(d.type() === 'prompt' ? 'teste' : undefined))
  await entrar(page, 'tester_e2e')

  // --- novo tópico com imagem
  await page.goto('/comunidade/novo')
  await expect(page.getByText('Shorts do canal')).toHaveCount(0)          // categoria do canal não aparece para postar
  await page.locator('label').filter({ hasText: 'Dúvida' }).first().click()
  await page.locator('#titulo').fill('Teste automático: porta aberta à noite')
  await page.locator('#corpo').fill('Corpo do teste. Valeu @tester_e2e')
  await page.locator('input[type=file][multiple]').setInputFiles({ name: 'print.png', mimeType: 'image/png', buffer: png() })
  await expect(page.getByLabel('Remover imagem 1')).toBeVisible()
  await page.getByRole('button', { name: 'Publicar' }).click()
  await page.waitForURL(/\/comunidade\/t\/local-/)
  await expect(page.getByRole('heading', { name: 'Teste automático: porta aberta à noite' })).toBeVisible()
  await expect(page.locator('a.mencao', { hasText: '@tester_e2e' })).toBeVisible()
  await expect(page.locator('article img').first()).toBeVisible()

  // --- resposta
  await page.getByRole('button', { name: /Escreva uma resposta/ }).click()
  await page.getByRole('textbox', { name: 'Sua resposta', exact: true }).fill('Primeira resposta do teste')
  await page.getByRole('button', { name: 'Responder', exact: true }).last().click()
  const resposta = page.locator('article').filter({ hasText: 'Primeira resposta do teste' }).last()
  await expect(resposta).toBeVisible()

  // --- Brabo na resposta: conta 1 e volta
  const brabo = resposta.getByRole('button', { name: /Brabo/ }).first()
  await brabo.click()
  await expect(brabo).toHaveAttribute('aria-pressed', 'true')

  // --- editar a própria resposta
  await menu(page, resposta.getByLabel('Mais ações da resposta'), 'Editar')
  await page.getByRole('textbox', { name: 'Editar resposta' }).fill('Resposta editada pelo teste')
  await page.getByRole('button', { name: 'Salvar' }).click()
  await expect(page.getByText('Resposta editada pelo teste')).toBeVisible()

  // --- apagar a resposta
  await menu(page, page.locator('article').filter({ hasText: 'Resposta editada pelo teste' }).last().getByLabel('Mais ações da resposta'), 'Apagar')
  await expect(page.getByText('Resposta editada pelo teste')).toHaveCount(0)

  // --- editar o tópico
  await menu(page, page.getByLabel('Mais ações do tópico'), 'Editar')
  await page.getByRole('dialog').locator('input').first().fill('Teste automático: título editado')
  await page.getByRole('dialog').getByRole('button', { name: 'Salvar' }).click()
  await expect(page.getByRole('heading', { name: 'Teste automático: título editado' })).toBeVisible()

  // --- denunciar um tópico de exemplo
  const meuTopico = page.url()
  await page.goto('/comunidade/t/mordida-sempre-infecta')
  await menu(page, page.getByRole('button', { name: 'Denunciar' }).first(), null)
  await expect(page.getByText('Denunciado').first()).toBeVisible()

  // --- perfil: bio e selo
  await page.goto('/comunidade/u/tester_e2e')
  await page.getByLabel('Bio').fill('Bio do teste')
  await page.getByRole('button', { name: 'Salvar' }).click()
  await expect(page.getByText('Salvo.')).toBeVisible()
  await expect(page.getByText('Apagar minha conta')).toBeVisible()

  // --- apagar o tópico
  await page.goto(meuTopico)
  await menu(page, page.getByLabel('Mais ações do tópico'), 'Apagar')
  await page.waitForURL(/\/comunidade$/)
  await expect(page.getByText('Teste automático: título editado')).toHaveCount(0)
})

test('apagar a conta de teste limpa tudo', async ({ page }) => {
  page.on('dialog', (d) => d.accept())
  await entrar(page, 'some_e2e')
  await page.goto('/comunidade/u/some_e2e')
  await page.getByText('Apagar minha conta').click()
  await page.getByLabel(/para confirmar/).fill('some_e2e')
  await page.getByRole('button', { name: 'Apagar conta para sempre' }).click()
  await page.waitForURL(/\/comunidade$/)
  await expect(page.getByRole('button', { name: 'Entrar', exact: true }).first()).toBeVisible()
})

test('rascunho do tópico volta depois de recarregar e some ao descartar', async ({ page }) => {
  await page.goto('/comunidade/novo')
  await page.locator('#titulo').fill('Rascunho que não pode sumir')
  await expect(page.getByText('Rascunho salvo neste navegador')).toBeVisible()
  await page.reload()
  await expect(page.locator('#titulo')).toHaveValue('Rascunho que não pode sumir')
  await page.getByRole('button', { name: 'Descartar' }).click()
  await expect(page.locator('#titulo')).toHaveValue('')
  await page.reload()
  await expect(page.locator('#titulo')).toHaveValue('')
})

test('cartões de compartilhamento, manifest e discussões do Guia', async ({ page, request }) => {
  for (const url of ['/comunidade/t/mordida-sempre-infecta/opengraph-image', '/comunidade/tierlists/armas-corpo-a-corpo/opengraph-image']) {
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
