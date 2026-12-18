'use client'
// Celular: botão "Criar" ao alcance do polegar (acima da barra de baixo). Como em app, encolhe para só o "+" quando a
// pessoa rola para baixo (lendo) e volta a mostrar o texto quando rola para cima ou chega ao topo.
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Mais } from '../icones'
import { cx } from '@/lib/util'

export function FabCriar({ href }: { href: string }) {
  const [curto, setCurto] = useState(false)
  useEffect(() => {
    let antes = scrollY, pedido = 0
    const ver = () => {
      pedido = 0
      const y = scrollY
      if (y < 80) setCurto(false)
      else if (Math.abs(y - antes) > 8) setCurto(y > antes)
      antes = y
    }
    const pedir = () => { if (!pedido) pedido = requestAnimationFrame(ver) }
    addEventListener('scroll', pedir, { passive: true })
    return () => { removeEventListener('scroll', pedir); cancelAnimationFrame(pedido) }
  }, [])
  return (
    <Link href={href} aria-label="Criar tópico" style={{ bottom: 'calc(var(--nav-inferior, 0px) + env(safe-area-inset-bottom) + 1rem)' }}
      className={cx('botao botao-sangue fixed right-4 z-40 !min-h-14 !rounded-full shadow-2xl shadow-black/70 transition-[padding,gap] duration-200 sm:hidden', curto ? '!gap-0 !px-4' : '!px-5')}>
      <Mais className="size-6 shrink-0" />
      <span className={cx('overflow-hidden whitespace-nowrap transition-[max-width,opacity] duration-200', curto ? 'max-w-0 opacity-0' : 'max-w-20 opacity-100')}>Criar</span>
    </Link>
  )
}
