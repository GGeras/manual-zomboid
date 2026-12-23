// Conta por nome de usuário e senha, de ponta a ponta no banco REAL: criar, votar, sair, entrar (por nome e por e-mail), nome repetido e apagar.
// Cria uma conta de verdade e apaga no fim. No CI só roda com E2E_LOGIN=1 (para não encher o banco de cadastros).
import { expect, test, type Locator, type Page } from '@playwright/test'
import { createClient } from '@supabase/supabase-js'
import cfg from '../config.publico.json' with { type: 'json' }

test.skip(!!process.env.CI && !process.env.E2E_LOGIN, 'fluxo logado: só no PC ou com E2E_LOGIN=1')

const usuario = `e2e_${Date.now().toString(36)}`
const senha = 'senha-de-teste-123'
const email = `${usuario}@example.com`

// rede de segurança: se o teste cair no meio, a conta de teste não fica no banco
test.afterAll(async () => {
  const sb = createClient(cfg.comunidade.supabaseUrl, cfg.comunidade.supabaseChavePublica, { auth: { persistSession: false } })
  const { error } = await sb.auth.signInWithPassword({ email: `${usuario}@usuarios.manualzomboid.site`, password: senha })
  if (!error) await sb.rpc('apagar_conta')
})

/** clica até a página hidratar e o alvo aparecer */
async function ate(page: Page, clicar: Locator, alvo: Locator) {
  await expect(async () => {
    // clique curto: com o modal já abrindo, o botão fica coberto e um clique sem prazo travaria
    if (!(await alvo.isVisible())) await clicar.click({ timeout: 2000 }).catch(() => {})
    await expect(alvo).toBeVisible({ timeout: 4000 })
  }).toPass({ timeout: 60_000 })
}
/** sair: repete até a conta sumir do cabeçalho (o clique pode cair antes da página hidratar) */
async function sair(page: Page) {
  const conta = page.getByLabel(`Conta de ${usuario}`)
  await expect(async () => {
    if (await conta.isVisible()) {
      if (!(await page.getByRole('button', { name: 'Sair' }).isVisible())) await conta.click()
      await page.getByRole('button', { name: 'Sair' }).click({ timeout: 2000 })
    }
    await expect(conta).toHaveCount(0, { timeout: 2000 })
  }).toPass({ timeout: 30_000 })
}
/** número de votos que o item mostra (o banco pode já ter votos de gente de verdade) */
async function votos(page: Page, item: string) {
  const t = await page.locator('main button').filter({ hasText: item }).first().innerText()
  return Number(/(\d+)\s+voto/.exec(t)?.[1] ?? 0)
}
async function abrirVoto(page: Page, item: string) {
  await ate(page, page.locator('main button').filter({ hasText: item }).first(), page.getByRole('button', { name: /^S\+/ }).first())
}

test('criar conta, votar, sair, entrar e apagar', async ({ page }) => {
  page.on('dialog', (d) => d.accept())
  await page.goto('/comunidade/tierlists/profissoes')
  await abrirVoto(page, 'Bombeiro')
  const antes = await votos(page, 'Bombeiro')
  await page.getByRole('button', { name: /^S\+/ }).first().click()
  const modal = page.getByRole('dialog', { name: 'Entre e poste' })
  await expect(modal).toBeVisible()

  // criar conta
  await modal.getByRole('tab', { name: 'Criar conta' }).click()
  await modal.getByLabel('Nome de usuário').fill(usuario)
  await expect(modal.getByText('Livre. É seu se criar agora.')).toBeVisible()
  await modal.getByLabel('E-mail').fill(email)
  await modal.getByLabel('Senha', { exact: true }).fill(senha)
  await modal.getByRole('button', { name: 'Criar conta' }).last().click()
  await expect(page.getByLabel(`Conta de ${usuario}`)).toBeVisible({ timeout: 30_000 })

  // votar (agora com conta)
  await abrirVoto(page, 'Bombeiro')
  await page.getByRole('button', { name: /^S\+/ }).first().click()
  await page.reload()
  await expect.poll(() => votos(page, 'Bombeiro')).toBe(antes + 1)

  // sair e entrar de novo só com usuário e senha
  await sair(page)
  await ate(page, page.getByRole('button', { name: 'Entrar', exact: true }).first(), page.getByRole('dialog', { name: 'Entre e poste' }))
  await page.getByRole('dialog', { name: 'Entre e poste' }).getByLabel('Usuário ou e-mail').fill(usuario)
  await page.getByRole('dialog', { name: 'Entre e poste' }).getByLabel('Senha', { exact: true }).fill('senha-errada-000')
  await page.getByRole('dialog', { name: 'Entre e poste' }).locator('form').getByRole('button', { name: 'Entrar', exact: true }).click()
  await expect(page.getByText('Usuário ou senha errados.')).toBeVisible()
  await page.getByRole('dialog', { name: 'Entre e poste' }).getByLabel('Senha', { exact: true }).fill(senha)
  await page.getByRole('dialog', { name: 'Entre e poste' }).locator('form').getByRole('button', { name: 'Entrar', exact: true }).click()
  await expect(page.getByLabel(`Conta de ${usuario}`)).toBeVisible({ timeout: 30_000 })

  // entrar com o e-mail do cadastro
  await sair(page)
  await ate(page, page.getByRole('button', { name: 'Entrar', exact: true }).first(), page.getByRole('dialog', { name: 'Entre e poste' }))
  await page.getByRole('dialog', { name: 'Entre e poste' }).getByLabel('Usuário ou e-mail').fill(email)
  await page.getByRole('dialog', { name: 'Entre e poste' }).getByLabel('Senha', { exact: true }).fill(senha)
  await page.getByRole('dialog', { name: 'Entre e poste' }).locator('form').getByRole('button', { name: 'Entrar', exact: true }).click()
  await expect(page.getByLabel(`Conta de ${usuario}`)).toBeVisible({ timeout: 30_000 })

  // o nome já tem dono para quem tentar criar de novo
  await sair(page)
  await ate(page, page.getByRole('button', { name: 'Entrar', exact: true }).first(), page.getByRole('dialog', { name: 'Entre e poste' }))
  await page.getByRole('dialog', { name: 'Entre e poste' }).getByRole('tab', { name: 'Criar conta' }).click()
  await page.getByRole('dialog', { name: 'Entre e poste' }).getByLabel('Nome de usuário').fill(usuario)
  await expect(page.getByRole('dialog', { name: 'Entre e poste' }).getByText('Esse nome já tem dono.')).toBeVisible()

  // entrar e apagar a conta (some o voto junto)
  await page.getByRole('dialog', { name: 'Entre e poste' }).getByRole('tab', { name: 'Entrar' }).click()
  await page.getByRole('dialog', { name: 'Entre e poste' }).getByLabel('Senha', { exact: true }).fill(senha)
  await page.getByRole('dialog', { name: 'Entre e poste' }).locator('form').getByRole('button', { name: 'Entrar', exact: true }).click()
  await expect(page.getByLabel(`Conta de ${usuario}`)).toBeVisible({ timeout: 30_000 })
  await page.goto(`/comunidade/u/${usuario}`)
  await page.getByText('Apagar minha conta').click()
  await page.getByLabel(/para confirmar/).fill(usuario)
  await page.getByRole('button', { name: 'Apagar conta para sempre' }).click()
  await page.waitForURL(/\/comunidade$/)
  await page.goto('/comunidade/tierlists/profissoes')
  await expect.poll(() => votos(page, 'Bombeiro')).toBe(antes)
})
