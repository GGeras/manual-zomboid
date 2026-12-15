'use client'
import { useEffect, useRef, useState } from 'react'
import { srcFeed, type Imagem } from '@/lib/comunidade/tipos'
import { cx } from '@/lib/util'
import { Fechar, Seta } from '../icones'

/** Imagens do post: 1 grande, ou grade. Toque abre em tela cheia (setas e Esc). */
export function Galeria({ imagens }: { imagens: Imagem[] }) {
  const [aberta, setAberta] = useState<number | null>(null)
  const dlg = useRef<HTMLDialogElement>(null)
  useEffect(() => { if (aberta != null) dlg.current?.showModal() }, [aberta])
  const passar = (d: 1 | -1) => setAberta((a) => (a == null ? a : (a + d + imagens.length) % imagens.length))
  const tecla = (e: React.KeyboardEvent) => {
    if (aberta == null) return
    if (e.key === 'ArrowRight') passar(1)
    if (e.key === 'ArrowLeft') passar(-1)
  }
  // arrastar o dedo para o lado troca a imagem
  const inicio = useRef<{ x: number; y: number } | null>(null)
  const arrastou = useRef(false) // o clique que vem depois de arrastar não fecha a imagem
  const soltar = (e: React.PointerEvent) => {
    const i = inicio.current; inicio.current = null
    if (!i || imagens.length < 2) return
    const dx = e.clientX - i.x, dy = e.clientY - i.y
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { arrastou.current = true; passar(dx < 0 ? 1 : -1) }
  }
  const varios = imagens.length > 1
  return (
    <>
      <ul className={cx('mt-4 grid gap-1.5 overflow-hidden rounded-xl', imagens.length === 1 ? 'grid-cols-1' : 'grid-cols-2')}>
        {imagens.map((img, i) => (
          <li key={img.url + i} className={cx(imagens.length === 3 && i === 0 && 'row-span-2')}>
            <button type="button" onClick={() => setAberta(i)} className="group relative block size-full overflow-hidden bg-black" aria-label={`Ampliar imagem ${i + 1}: ${img.alt}`}>
              {imagens.length === 1 && img.h > img.w && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={srcFeed(img)} alt="" aria-hidden decoding="async" className="absolute inset-0 size-full scale-110 object-cover opacity-35 blur-2xl" />
              )}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.url} alt={img.alt} width={img.w} height={img.h} loading={i === 0 ? 'eager' : 'lazy'} decoding="async"
                className={cx('relative w-full transition-transform duration-500 group-hover:scale-[1.02]', imagens.length === 1 ? 'max-h-[70vh] object-contain' : 'aspect-square object-cover')} />
            </button>
          </li>
        ))}
      </ul>
      {aberta != null && (
        <dialog ref={dlg} onClose={() => setAberta(null)} onKeyDown={tecla} onClick={(e) => { if (arrastou.current) { arrastou.current = false; return } if (e.target === dlg.current) dlg.current?.close() }}
          onPointerDown={(e) => { arrastou.current = false; inicio.current = { x: e.clientX, y: e.clientY } }} onPointerUp={soltar} onPointerCancel={() => { inicio.current = null }}
          aria-label="Imagem ampliada" className="m-0 size-full max-h-none max-w-none touch-pan-y bg-black/95 p-0 backdrop:bg-black/90">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imagens[aberta].url} alt={imagens[aberta].alt} draggable={false} className="absolute inset-0 m-auto max-h-[92vh] max-w-[96vw] select-none object-contain" />
          <button type="button" onClick={() => dlg.current?.close()} className="absolute right-4 top-4 grid size-11 place-items-center rounded-full bg-white/10 text-osso hover:bg-white/20" aria-label="Fechar"><Fechar /></button>
          {varios && (
            <>
              <button type="button" onClick={() => passar(-1)} aria-label="Imagem anterior" className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-osso hover:bg-white/20 sm:left-4"><Seta className="size-5 rotate-180" /></button>
              <button type="button" onClick={() => passar(1)} aria-label="Próxima imagem" className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-osso hover:bg-white/20 sm:right-4"><Seta className="size-5" /></button>
            </>
          )}
          {varios && <p aria-live="polite" className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-3 py-1 font-mono text-sm">{aberta + 1}/{imagens.length}</p>}
          <p className="sr-only">{imagens[aberta].alt}</p>
        </dialog>
      )}
    </>
  )
}
