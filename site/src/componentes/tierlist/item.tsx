// Peças de um item de tierlist (ícone, mãos, custo): usadas no quadro, na tela de voto e no cartão da lista.
import type { ItemTier } from '@/lib/tierlist/tipos'
import { cx } from '@/lib/util'
import { Jogo } from '../icones'

export function IconeItem({ item, tamanho = 40 }: { item: ItemTier; tamanho?: number }) {
  if (item.icone) return <Jogo nome={`itens/${item.icone}`} tamanho={32} className="pixel" alt="" />
  const ini = item.nome.split(/\s+/).filter((p) => p.length > 2 || /^[A-ZÁ-Ú]/.test(p)).slice(0, 2).map((p) => p[0]).join('').toUpperCase()
  return <span aria-hidden className="grid place-items-center rounded-md bg-white/[.06] font-mono text-[.8rem] font-extrabold text-osso-2" style={{ width: tamanho * 0.8, height: tamanho * 0.8 }}>{ini}</span>
}

/** 1 ou 2 mãos: ícone de mão (desenho do site) + texto para leitor de tela */
export function Maos({ n, className }: { n: 1 | 2; className?: string }) {
  const mao = (x: number, esp = false) => (
    <path key={x} transform={`translate(${x} 0)${esp ? ' scale(-1 1) translate(-11 0)' : ''}`} d="M3 10V4.6a1 1 0 0 1 2 0V9M5 9V3.4a1 1 0 0 1 2 0V9M7 9V3.8a1 1 0 0 1 2 0V9.5M9 9.5V6a1 1 0 0 1 2 0v4.5c0 2.6-1.8 4.5-4.3 4.5H6.3C4.5 15 3.4 14 2.6 12.6L1.2 10a1 1 0 0 1 1.7-1L3 10" />
  )
  return (
    <span className={cx('inline-flex items-center', className)} title={n === 2 ? '2 mãos' : '1 mão'}>
      <svg aria-hidden viewBox={n === 2 ? '0 0 24 16' : '0 0 12 16'} className={n === 2 ? 'h-3.5 w-[1.3rem]' : 'h-3.5 w-[.66rem]'} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
        {n === 2 ? [mao(0, true), mao(12)] : mao(0)}
      </svg>
      <span className="sr-only">{n === 2 ? '2 mãos' : '1 mão'}</span>
    </span>
  )
}

export function Etiqueta({ e }: { e: NonNullable<ItemTier['etiqueta']> }) {
  return <span className={cx('rounded px-1 font-mono text-[.75rem] font-extrabold tabular-nums', e.bom ? 'bg-vivo/15 text-vivo' : 'bg-sangue/15 text-sangue')}>{e.texto}</span>
}
