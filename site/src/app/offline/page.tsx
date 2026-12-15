import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Sem conexão', robots: { index: false } }
export const dynamic = 'force-static'

// Mostrada pelo service worker (public/sw.js) quando a página pedida não carrega sem internet.
export default function Offline() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="hud text-sangue">Sem sinal</p>
      <h1 className="titulo mt-3 text-4xl">A energia caiu.</h1>
      <p className="mt-4 text-osso-2">Sem internet agora. As páginas que você já abriu continuam aqui; o resto volta quando a conexão voltar.</p>
      <a href="/" className="botao botao-contorno mt-8">Tentar de novo</a>
    </div>
  )
}
