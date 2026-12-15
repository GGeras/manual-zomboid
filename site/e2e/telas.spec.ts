// Layout em celular (Android e iPhone) e desktop: nada pode vazar para o lado (rolagem horizontal) nas páginas principais.
import { devices, expect, test } from '@playwright/test'

const PAGINAS = ['/', '/guias', '/guias/sono', '/comunidade', '/comunidade/novo', '/comunidade/tierlists', '/comunidade/tierlists/armas-corpo-a-corpo', '/comunidade/tierlists/profissoes', '/comunidade/u/manualzomboid', '/comunidade/regras', '/comunidade/chat', '/termos', '/privacidade', '/offline']
// tamanho de tela, densidade, toque e user agent de cada aparelho (o motor é o mesmo Chromium: aqui o que importa é o layout)
const semMotor = ({ defaultBrowserType: _, ...d }: (typeof devices)[string]) => d // eslint-disable-line @typescript-eslint/no-unused-vars
const TELAS = {
  pequeno: { viewport: { width: 320, height: 640 }, hasTouch: true, isMobile: true },
  android: semMotor(devices['Pixel 7']),
  iphone: semMotor(devices['iPhone 14']),
  desktop: { viewport: { width: 1366, height: 800 } },
}

for (const [nome, tela] of Object.entries(TELAS)) {
  test.describe(nome, () => {
    test.use(tela)
    test(`sem rolagem lateral (${nome})`, async ({ page }) => {
      for (const url of PAGINAS) {
        await page.goto(url, { waitUntil: 'domcontentloaded' })
        await page.waitForTimeout(400)
        const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
        expect(sobra, `${url} vaza ${sobra}px para o lado`).toBeLessThanOrEqual(1)
      }
    })
  })
}
