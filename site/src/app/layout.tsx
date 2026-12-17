import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { Cabecalho } from '@/componentes/cabecalho'
import { Rodape } from '@/componentes/rodape'
import { RegistrarSW } from '@/componentes/registrar-sw'
import { Medidor } from '@/componentes/medidor'
import { LembreteApp } from '@/componentes/lembrete-app'
import { NavInferior } from '@/componentes/nav-inferior'
import { Teclado } from '@/componentes/teclado'
import { SITE_URL } from '@/config/publico'

// Fontes servidas pelo próprio site (next/font/local): pré-carregadas e com fonte reserva de mesmo tamanho (sem pulo de layout).
// Mesmos arquivos do @fontsource, só o subconjunto latino (cobre o português). Mono: só os pesos usados (700 e 800).
const inter = localFont({
  src: '../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  weight: '100 900', style: 'normal', display: 'swap', variable: '--fonte-inter',
})
const jetbrainsMono = localFont({
  src: [
    { path: '../../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2', weight: '700', style: 'normal' },
    { path: '../../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-800-normal.woff2', weight: '800', style: 'normal' },
  ],
  display: 'swap', variable: '--fonte-mono', adjustFontFallback: false, // reserva já é monoespaçada
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Manual Zomboid: dicas de Project Zomboid em 60 segundos', template: '%s · Manual Zomboid' },
  description: 'Dicas de Project Zomboid (Build 42) em Shorts de 60 segundos, cada dado conferido antes de virar vídeo. Guias que aprofundam cada vídeo e uma comunidade em português.',
  applicationName: 'Manual Zomboid',
  appleWebApp: { capable: true, title: 'Manual Zomboid', statusBarStyle: 'black-translucent' },
  openGraph: { type: 'website', locale: 'pt_BR', siteName: 'Manual Zomboid', images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Manual Zomboid' }] },
  twitter: { card: 'summary_large_image' },
  icons: { icon: [{ url: '/favicon.png', type: 'image/png' }], apple: '/apple-touch-icon.png' },
  alternates: { types: { 'application/rss+xml': '/rss.xml' } },
}
// viewportFit cover: no iPhone instalado a barra de status é translúcida; o conteúdo respeita as margens seguras (globals.css).
// interactiveWidget resizes-content: no Android o teclado encolhe a página (o campo do chat fica logo acima dele, como num app).
export const viewport: Viewport = { themeColor: '#0c0c0e', colorScheme: 'dark', viewportFit: 'cover', interactiveWidget: 'resizes-content' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-dvh flex flex-col">
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] botao botao-vivo">Pular para o conteúdo</a>
        <Cabecalho />
        <main id="conteudo" className="flex-1">{children}</main>
        <Rodape />
        <NavInferior />
        <RegistrarSW />
        <Medidor />
        <LembreteApp />
        <Teclado />
      </body>
    </html>
  )
}
