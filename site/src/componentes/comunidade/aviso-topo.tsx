'use client'
// Faixa no topo da Comunidade, controlada pelo painel de moderação (Ajustes): aviso da equipe e "Comunidade em pausa".
import { useEffect, useState } from 'react'
import { ajustesPublicos, type AjustesPublicos } from '@/lib/medidor'

export function AvisoTopo() {
  const [a, setA] = useState<AjustesPublicos | null>(null)
  useEffect(() => { ajustesPublicos().then(setA) }, [])
  if (!a || (!a.aviso && !a.pausada)) return null
  return (
    <div role="status" className="border-b border-alerta/30 bg-alerta/[.07]">
      <div className="mx-auto max-w-5xl px-3 py-2.5 text-sm sm:px-6">
        {a.pausada && <p className="font-semibold text-alerta">Comunidade em pausa: dá para ler tudo, mas postar, responder e votar voltam em breve.</p>}
        {a.aviso && <p className="whitespace-pre-line text-osso">{a.aviso}</p>}
      </div>
    </div>
  )
}
