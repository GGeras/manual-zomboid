'use client'
import { useState } from 'react'
import type { Capa } from '@/lib/externos'
import { cx } from '@/lib/util'
import { Play } from './icones'

// Ao encostar no player (antes do clique terminar), já abre a conexão com o YouTube: o iframe começa mais rápido.
let aquecido = false
function aquecer() {
  if (aquecido) return
  aquecido = true
  for (const href of ['https://www.youtube-nocookie.com', 'https://www.youtube.com', 'https://i.ytimg.com']) {
    const l = document.createElement('link'); l.rel = 'preconnect'; l.href = href; document.head.appendChild(l)
  }
}

/** Player leve: só a capa até o clique (o iframe do YouTube pesa ~1 MB). Vertical para Shorts: a capa oficial do episódio
 *  quando existe; senão a hqdefault 4:3 cortada em 9:16. prioridade: capa no topo da página (carrega já, é o LCP).
 *  sizes: largura em que a capa aparece (o navegador escolhe o tamanho certo do srcSet). */
export function LiteYoutube({ id, titulo, vertical = false, capa, className, prioridade = false, sizes = '15rem' }: { id: string; titulo: string; vertical?: boolean; capa?: Capa | null; className?: string; prioridade?: boolean; sizes?: string }) {
  const [tocar, setTocar] = useState(false)
  return (
    <div className={cx('relative overflow-hidden rounded-xl bg-black', vertical ? 'aspect-[9/16]' : 'aspect-video', className)}>
      {tocar ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`} title={titulo} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen className="absolute inset-0 size-full" />
      ) : (
        <button type="button" onPointerDown={aquecer} onClick={() => setTocar(true)} className="group absolute inset-0 size-full" aria-label={`Assistir: ${titulo}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={capa?.src ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`} srcSet={capa?.srcSet ?? undefined} sizes={sizes} alt="" loading={prioridade ? 'eager' : 'lazy'} fetchPriority={prioridade ? 'high' : undefined} decoding="async" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <span className="absolute left-1/2 top-1/2 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-sangue text-noite shadow-xl transition-transform group-hover:scale-110"><Play className="size-6 translate-x-0.5" /></span>
        </button>
      )}
    </div>
  )
}
