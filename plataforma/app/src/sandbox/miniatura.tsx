/**
 * Miniatura de um elemento na Sandbox. Ordem: prévia do catálogo (imagem ou 1º quadro do vídeo)
 * → sprite do jogo (móveis, pisos, paredes) → símbolo da categoria. Só baixa quando aparece na tela.
 * Os links das prévias saem em lote (uma chamada para a tela toda, memoria.ts) e o sprite vem do aparelho quando já foi baixado.
 */
import { useQuery } from '@tanstack/react-query'
import { useEffect, useRef, useState } from 'react'
import { assinar } from '../memoria'
import type { ItemCatalogo } from '../tipos'
import { blobSprite, spriteDoItem } from './modelos'

const SIMBOLO: Record<string, string> = { movel: '▤', vegetacao: '♣', objeto: '◆', veiculo: '▭', animal: '◗', personagem: '☺', zumbi: '☠', modelo: '◇' }

function useVisivel<T extends Element>() {
  const ref = useRef<T>(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || vis) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVis(true); io.disconnect() } }, { rootMargin: '120px' })
    io.observe(el)
    return () => io.disconnect()
  }, [vis])
  return [ref, vis] as const
}

type Fonte = { url: string; video: boolean } | null
async function fonteDe(previa: string | null, sprite: string | null): Promise<Fonte> {
  if (previa && !/\.(mp3|wav|ogg)$/i.test(previa)) {
    const u = await assinar(previa)
    if (u) return { url: u, video: /\.(mp4|webm)$/i.test(previa) }
  }
  if (sprite) {
    const b = await blobSprite(sprite)
    if (b) {   // recorta numa imagem nova (data:): o blob sai da memória logo
      const u = URL.createObjectURL(b)
      try { const r = await recortar(u); if (r.startsWith('data:')) return { url: r, video: false } } finally { URL.revokeObjectURL(u) }
    }
  }
  return null
}

/** Sprite do jogo é um quadro grande quase todo transparente: recorta até o desenho (com folga). */
function recortar(url: string): Promise<string> {
  return new Promise((res) => {
    const im = new Image()
    im.crossOrigin = 'anonymous'
    im.onerror = () => res(url)
    im.onload = () => {
      try {
        const c = document.createElement('canvas')
        c.width = im.naturalWidth; c.height = im.naturalHeight
        const g = c.getContext('2d')!
        g.drawImage(im, 0, 0)
        const d = g.getImageData(0, 0, c.width, c.height).data
        let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1
        for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++)
          if (d[(y * c.width + x) * 4 + 3] > 16) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
        if (x1 < 0) return res(c.toDataURL())
        const f = 2, w = x1 - x0 + 1 + f * 2, h = y1 - y0 + 1 + f * 2
        const o = document.createElement('canvas')
        o.width = w; o.height = h
        o.getContext('2d')!.drawImage(c, x0 - f, y0 - f, w, h, 0, 0, w, h)
        res(o.toDataURL())
      } catch { res(url) }
    }
    im.src = url
  })
}

export function Miniatura({ previa, sprite, categoria, cor, animar, className = 'size-14' }: {
  previa?: string | null; sprite?: string | null; categoria?: string; cor?: string; animar?: boolean; className?: string
}) {
  const [ref, vis] = useVisivel<HTMLDivElement>()
  const { data } = useQuery({
    queryKey: ['sandbox-mini', previa ?? null, sprite ?? null],
    enabled: vis && !!(previa || sprite),
    staleTime: 40 * 60_000,   // o link vale 1 h
    queryFn: () => fonteDe(previa ?? null, sprite ?? null),
  })
  const [falhou, setFalhou] = useState(false)
  const midia = 'max-h-full max-w-full object-contain [image-rendering:auto]'
  return (
    <div ref={ref} className={`grid shrink-0 place-items-center overflow-hidden rounded-md bg-noite ${className}`} style={cor && !data ? { background: cor } : undefined}>
      {data && !falhou ? (
        data.video
          ? <video src={animar ? data.url : `${data.url}#t=0.6`} muted playsInline autoPlay={animar} loop={animar} preload={animar ? 'auto' : 'metadata'} className={midia} onError={() => setFalhou(true)} />
          : <img src={data.url} alt="" loading="lazy" className={midia} onError={() => setFalhou(true)} />
      ) : !cor && <span className="text-lg text-apagado">{SIMBOLO[categoria ?? ''] ?? '•'}</span>}
    </div>
  )
}

export const MiniaturaItem = ({ item, className, animar }: { item: ItemCatalogo; className?: string; animar?: boolean }) =>
  <Miniatura previa={item.previa_path} sprite={spriteDoItem(item)} categoria={item.categoria} className={className} animar={animar} />
