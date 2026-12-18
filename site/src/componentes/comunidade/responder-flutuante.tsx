'use client'
// Celular: "Responder" ao alcance do polegar, acima da barra de baixo. Só aparece quando nem o rodapé do tópico (que já
// tem "Responder") nem a caixa de resposta estão na tela, para não cobrir o que a pessoa está lendo ou digitando.
import { useEffect, useState } from 'react'
import { Balao } from '../icones'
import { cx } from '@/lib/util'

export function ResponderFlutuante({ rodape }: { rodape: string }) {
  const [mostrar, setMostrar] = useState(false)
  useEffect(() => {
    const alvos = [document.getElementById(rodape), document.getElementById('responder')].filter(Boolean) as HTMLElement[]
    if (!alvos.length) return
    const vistos = new Map<Element, boolean>()
    const obs = new IntersectionObserver((itens) => {
      for (const i of itens) vistos.set(i.target, i.isIntersecting)
      setMostrar(![...vistos.values()].some(Boolean))
    })
    alvos.forEach((a) => obs.observe(a))
    return () => obs.disconnect()
  }, [rodape])

  return (
    <div className="pointer-events-none fixed inset-x-0 z-40 flex justify-end px-4 md:hidden" style={{ bottom: 'calc(var(--nav-inferior, 0px) + env(safe-area-inset-bottom) + .75rem)' }}>
      <a href="#responder" tabIndex={mostrar ? undefined : -1} aria-hidden={!mostrar}
        className={cx('botao botao-sangue !min-h-12 gap-2 !rounded-full !px-5 shadow-2xl shadow-black/70 transition-all duration-200',
          mostrar ? 'pointer-events-auto translate-y-0 opacity-100' : 'translate-y-4 opacity-0')}>
        <Balao className="size-5" />Responder
      </a>
    </div>
  )
}
