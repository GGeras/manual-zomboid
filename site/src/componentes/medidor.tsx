'use client'
// Conta cada página vista (com tempo na página e rolagem máxima) para o painel de moderação. Regras em src/lib/medidor.ts.
import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { aparelho, evento, medirLigado, origem, rpcPublico, sessao, visitante } from '@/lib/medidor'

const MAX_SEG = 30 * 60

export function Medidor() {
  const caminho = usePathname()
  const primeira = useRef(true)

  // ouvintes globais: link para fora, app instalado, erros de JS (no máximo 5 por carregamento)
  useEffect(() => {
    if (!medirLigado()) return
    let erros = 0
    const clique = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a) return
      try { const u = new URL(a.href, location.href); if (/^https?:$/.test(u.protocol) && u.hostname !== location.hostname) evento('link_externo', u.hostname.replace(/^www\./, '')) } catch {}
    }
    const instalou = () => evento('instalar_app')
    const erro = (e: ErrorEvent | PromiseRejectionEvent) => {
      if (++erros > 5) return
      const m = 'message' in e ? e.message : String((e.reason as Error)?.message ?? e.reason)
      if (m) evento('erro', m)
    }
    document.addEventListener('click', clique, true)
    window.addEventListener('appinstalled', instalou)
    window.addEventListener('error', erro)
    window.addEventListener('unhandledrejection', erro)
    return () => {
      document.removeEventListener('click', clique, true)
      window.removeEventListener('appinstalled', instalou)
      window.removeEventListener('error', erro)
      window.removeEventListener('unhandledrejection', erro)
    }
  }, [])

  // uma visita por página: registra e manda o tempo e a rolagem quando a aba some (troca de aba, app em segundo plano) e ao sair.
  // O tempo soma só com a aba visível e segue na próxima batida (o servidor guarda o maior valor). Com a aba aberta, uma batida
  // leve a cada 4 min só para o "online agora" do painel (janela de 5 min em visto_em); antes era a cada minuto.
  useEffect(() => {
    if (!medirLigado()) return
    const v = visitante()
    let conta = false
    try { conta = Boolean(JSON.parse(localStorage.getItem('mz-comunidade-v1') ?? '{}').conta) } catch {}
    const { dispositivo, navegador, sistema } = aparelho()
    const id = rpcPublico<string>('registrar_acesso', {
      d: {
        visitante: v.id, sessao: sessao(), novo: v.novo, caminho, origem: primeira.current ? origem() : null, dispositivo, navegador, sistema,
        idioma: navigator.language, fuso: Intl.DateTimeFormat().resolvedOptions().timeZone, largura: String(window.innerWidth), conta,
        app: matchMedia('(display-mode: standalone)').matches || Boolean((navigator as Navigator & { standalone?: boolean }).standalone),
      },
    }).catch(() => null)
    if (caminho.startsWith('/comunidade')) {
      const q = new URLSearchParams(location.search).get('q')
      if (q?.trim()) evento('buscar', q.trim().toLowerCase())
    }
    primeira.current = false

    let segundos = 0, rolagem = 0, desde = document.visibilityState === 'visible' ? Date.now() : 0
    const acumular = () => { if (desde) { segundos = Math.min(MAX_SEG, segundos + (Date.now() - desde) / 1000); desde = document.visibilityState === 'visible' ? Date.now() : 0 } }
    const rolar = () => {
      const alto = document.documentElement.scrollHeight - innerHeight
      rolagem = Math.max(rolagem, alto <= 0 ? 100 : Math.min(100, Math.round((scrollY / alto) * 100)))
    }
    const bater = (keepalive = false) => {
      acumular(); rolar()
      id.then((i) => { if (i) rpcPublico('ping_acesso', { p_id: i, p_segundos: Math.round(segundos), p_rolagem: rolagem }, keepalive).catch(() => {}) })
    }
    const visivel = () => { if (document.visibilityState === 'visible') { desde = Date.now(); sessao() } else bater(true) }
    const sair = () => bater(true)
    const relogio = setInterval(() => { if (document.visibilityState === 'visible' && segundos < MAX_SEG) { sessao(); bater() } }, 240_000)
    rolar()
    addEventListener('scroll', rolar, { passive: true })
    document.addEventListener('visibilitychange', visivel)
    addEventListener('pagehide', sair)
    return () => {
      clearInterval(relogio)
      removeEventListener('scroll', rolar)
      document.removeEventListener('visibilitychange', visivel)
      removeEventListener('pagehide', sair)
      bater(true)
    }
  }, [caminho])

  return null
}
