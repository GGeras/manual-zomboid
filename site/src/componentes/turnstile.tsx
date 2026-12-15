'use client'
// Caixa anti-robô (Cloudflare Turnstile). Só aparece quando existe `comunidade.turnstileSiteKey` em config.publico.json.
// No Supabase o captcha vale para TODA entrada por senha: por isso aparece no Entrar e no Criar conta.
import { useEffect, useRef } from 'react'
import { CONFIG } from '@/config/publico'

export const CHAVE_TURNSTILE = CONFIG.comunidade.turnstileSiteKey
type TS = { render: (el: HTMLElement, o: Record<string, unknown>) => string; remove: (id: string) => void }

/** cada código vale uma tentativa: mude a `key` do componente para pedir outro */
export function Turnstile({ aoMudar }: { aoMudar: (codigo: string | null) => void }) {
  const caixa = useRef<HTMLDivElement>(null)
  const avisar = useRef(aoMudar)
  useEffect(() => { avisar.current = aoMudar })
  useEffect(() => {
    if (!CHAVE_TURNSTILE) return
    const w = window as unknown as { turnstile?: TS }
    let id: string | null = null
    const montar = () => {
      if (caixa.current && w.turnstile && !id) id = w.turnstile.render(caixa.current, { sitekey: CHAVE_TURNSTILE, theme: 'dark', language: 'pt-br', callback: (t: string) => avisar.current(t), 'expired-callback': () => avisar.current(null) })
    }
    let script = document.getElementById('turnstile-js') as HTMLScriptElement | null
    if (w.turnstile) montar()
    else {
      if (!script) {
        script = document.createElement('script'); script.id = 'turnstile-js'; script.async = true
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; document.head.appendChild(script)
      }
      script.addEventListener('load', montar)
    }
    return () => { script?.removeEventListener('load', montar); avisar.current(null); if (id && w.turnstile) w.turnstile.remove(id) }
  }, [])
  return CHAVE_TURNSTILE ? <div ref={caixa} className="mt-3 min-h-[65px]" /> : null
}
