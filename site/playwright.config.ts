// Testes de ponta a ponta da Comunidade no MODO PRÉVIA (conta de teste, tudo no navegador; não toca no Supabase).
// Rodar: npm run e2e  (no PC usa o Chrome instalado (PW_CANAL=msedge para o Edge); no CI, o Chromium do Playwright)
import { defineConfig } from '@playwright/test'

const PORTA = 3107
export default defineConfig({
  testDir: 'e2e',
  timeout: 90_000,
  expect: { timeout: 15_000 },
  workers: 1,
  reporter: 'list',
  use: { baseURL: `http://localhost:${PORTA}`, channel: process.env.CI ? undefined : (process.env.PW_CANAL ?? 'chrome'), trace: 'off', locale: 'pt-BR' },
  webServer: { command: `npx next dev -p ${PORTA}`, port: PORTA, reuseExistingServer: !process.env.CI, timeout: 180_000, env: { NEXT_PUBLIC_COMUNIDADE_REAL: '' } },
})
