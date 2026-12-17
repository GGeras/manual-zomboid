'use client'
// Lembrete de que o site tem app (PWA, src/app/manifest.ts). Aparece 1 vez por sessão, depois de 25 s navegando,
// só fora do app instalado. "Agora não" adia 7 dias; "Não mostrar mais" desliga para sempre neste aparelho.
// No Chrome/Edge/Android o botão instala direto; no iPhone mostra o caminho (Compartilhar › Adicionar à Tela de Início).
import { useEffect, useRef, useState } from 'react'
import { Modal } from './modal'

const CHAVE = 'mz-lembrete-app' // 'nunca' | data (ms) até quando fica quieto
const ESPERA_MS = 25_000
const ADIA_MS = 7 * 24 * 60 * 60_000

interface PedidoInstalar extends Event { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

function instalado() {
  return matchMedia('(display-mode: standalone)').matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone)
}
function quieto() {
  try {
    const v = localStorage.getItem(CHAVE)
    return v === 'nunca' || (v !== null && Number(v) > Date.now()) || sessionStorage.getItem(CHAVE) === 'visto'
  } catch { return true }
}
function guardar(v: string) { try { localStorage.setItem(CHAVE, v) } catch {} }

export function LembreteApp() {
  const [aberto, setAberto] = useState(false)
  const [ios, setIos] = useState(false)
  const pedido = useRef<PedidoInstalar | null>(null)
  const [podeInstalar, setPodeInstalar] = useState(false)

  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || navigator.webdriver || instalado() || quieto()) return
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1))
    const guardarPedido = (e: Event) => { e.preventDefault(); pedido.current = e as PedidoInstalar; setPodeInstalar(true) }
    const instalou = () => { guardar('nunca'); setAberto(false) }
    window.addEventListener('beforeinstallprompt', guardarPedido)
    window.addEventListener('appinstalled', instalou)
    const t = setTimeout(function mostrar() {
      if (quieto() || instalado()) return
      // não abre por cima de outro modal nem com a pessoa digitando: tenta de novo em 10 s
      const ocupado = document.querySelector('dialog[open]') || (document.activeElement as HTMLElement | null)?.matches?.('input, textarea, [contenteditable="true"]')
      if (ocupado || document.visibilityState !== 'visible') { setTimeout(mostrar, 10_000); return }
      try { sessionStorage.setItem(CHAVE, 'visto') } catch {}
      setAberto(true)
    }, ESPERA_MS)
    return () => { clearTimeout(t); window.removeEventListener('beforeinstallprompt', guardarPedido); window.removeEventListener('appinstalled', instalou) }
  }, [])

  const agoraNao = () => { guardar(String(Date.now() + ADIA_MS)); setAberto(false) }
  const nunca = () => { guardar('nunca'); setAberto(false) }
  async function instalar() {
    const p = pedido.current
    if (!p) return
    await p.prompt()
    const { outcome } = await p.userChoice
    pedido.current = null; setPodeInstalar(false)
    if (outcome === 'accepted') nunca()
  }

  return (
    <Modal aberto={aberto} fechar={agoraNao} titulo="O Manual Zomboid tem app" largura="max-w-md">
      <div className="p-6 pt-7">
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icone-192.png" alt="" width={52} height={52} className="size-13 rounded-xl" />
          <h2 className="text-xl font-black tracking-tight">O Manual Zomboid tem app</h2>
        </div>
        <p className="mt-3 text-osso-2">Abre direto da tela inicial, em tela cheia, sem procurar no navegador. Não ocupa espaço como app de loja e atualiza sozinho.</p>
        {podeInstalar ? null : ios ? (
          <p className="mt-3 rounded-xl border border-borda bg-chao px-4 py-3 text-sm text-osso-2">No Safari, toque em <strong className="text-osso">Compartilhar</strong> (o quadrado com a seta) e depois em <strong className="text-osso">Adicionar à Tela de Início</strong>.</p>
        ) : (
          <p className="mt-3 rounded-xl border border-borda bg-chao px-4 py-3 text-sm text-osso-2">No menu do navegador (<strong className="text-osso">⋮</strong>), toque em <strong className="text-osso">Instalar app</strong> ou <strong className="text-osso">Adicionar à tela inicial</strong>.</p>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {podeInstalar
            ? <button type="button" onClick={instalar} className="botao botao-sangue !min-h-11 text-sm">Instalar app</button>
            : <button type="button" onClick={agoraNao} className="botao botao-sangue !min-h-11 text-sm">Entendi</button>}
          {podeInstalar && <button type="button" onClick={agoraNao} className="botao botao-fantasma !min-h-11 text-sm">Agora não</button>}
          <button type="button" onClick={nunca} className="ml-auto min-h-11 rounded-full px-3 text-sm font-semibold text-apagado underline-offset-2 hover:text-osso hover:underline">Não mostrar mais</button>
        </div>
      </div>
    </Modal>
  )
}
