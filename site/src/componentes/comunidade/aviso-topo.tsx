'use client'
// Faixa da Comunidade, controlada pelo painel de moderação (Ajustes): aviso da equipe e "Comunidade em pausa".
// Chega depois da página (busca no navegador), então flutua por cima, logo abaixo do cabeçalho: não empurra o conteúdo (sem CLS).
// Fechar vale até o aviso mudar (guardado na aba).
import { useEffect, useState } from 'react'
import { ajustesPublicos, type AjustesPublicos } from '@/lib/medidor'
import { Fechar } from '../icones'

const CHAVE = 'mz-aviso-fechado'
const assinatura = (a: AjustesPublicos) => `${a.pausada ? 'p' : ''}|${a.aviso ?? ''}`

export function AvisoTopo() {
  const [a, setA] = useState<AjustesPublicos | null>(null)
  const [fechado, setFechado] = useState(false)
  useEffect(() => {
    let vivo = true
    ajustesPublicos().then((x) => {
      if (!vivo || !x) return
      try { setFechado(sessionStorage.getItem(CHAVE) === assinatura(x)) } catch { /* sem armazenamento: mostra */ }
      setA(x)
    })
    return () => { vivo = false }
  }, [])
  if (!a || (!a.aviso && !a.pausada) || fechado) return null
  function fechar() {
    try { sessionStorage.setItem(CHAVE, assinatura(a!)) } catch { /* ok */ }
    setFechado(true)
  }
  return (
    <div className="pointer-events-none fixed inset-x-0 top-16 z-40 px-3 pt-2 sm:px-6">
      <div role="status" className="pointer-events-auto mx-auto flex max-w-3xl items-start gap-2 rounded-xl border border-alerta/40 bg-[#1a160d]/95 py-2.5 pl-4 pr-1.5 text-sm shadow-2xl shadow-black/60 backdrop-blur animate-[surgir_.25s_var(--ease-snap)]">
        <div className="min-w-0 flex-1">
          {a.pausada && <p className="font-semibold text-alerta">Comunidade em pausa: dá para ler tudo, mas postar, responder e votar voltam em breve.</p>}
          {a.aviso && <p className="whitespace-pre-line text-osso">{a.aviso}</p>}
        </div>
        <button type="button" onClick={fechar} aria-label="Fechar aviso" className="-my-1.5 grid size-11 shrink-0 place-items-center rounded-full text-osso-2 hover:bg-white/[.06] hover:text-osso sm:size-9"><Fechar className="size-4" /></button>
      </div>
    </div>
  )
}
