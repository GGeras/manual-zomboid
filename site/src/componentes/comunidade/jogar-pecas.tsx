'use client'
// Peças da sala Jogar junto: escolha única em botões (rádio acessível) e chips de múltipla escolha.
import { useId } from 'react'
import { cx } from '@/lib/util'

const CHIP = 'inline-flex min-h-11 items-center gap-1.5 rounded-full border px-3.5 text-sm font-semibold transition-colors sm:min-h-10'
const chip = (on: boolean) => cx(CHIP, on ? 'border-vivo/60 bg-vivo/10 text-vivo' : 'border-white/10 text-osso-2 hover:border-white/25 hover:text-osso')

export function Escolha<T extends string>({ rotulo, opcoes, valor, mudar }: { rotulo: string; opcoes: readonly { id: T; nome: string; dica?: string }[]; valor: T; mudar: (v: T) => void }) {
  const id = useId()
  return (
    <div role="radiogroup" aria-labelledby={id}>
      <p id={id} className="mb-1.5 text-sm font-semibold text-osso-2">{rotulo}</p>
      <div className="flex flex-wrap gap-2">
        {opcoes.map((o) => (
          <button key={o.id} type="button" role="radio" aria-checked={valor === o.id} title={o.dica || undefined} onClick={() => mudar(o.id)} className={chip(valor === o.id)}>
            {valor === o.id && <span aria-hidden>✓</span>}{o.nome}
          </button>
        ))}
      </div>
    </div>
  )
}

export function Varios<T extends string | number>({ rotulo, opcoes, valor, mudar, max }: { rotulo: string; opcoes: readonly { id: T; nome: string }[]; valor: T[]; mudar: (v: T[]) => void; max?: number }) {
  const id = useId()
  const cheio = max !== undefined && valor.length >= max
  return (
    <div role="group" aria-labelledby={id}>
      <p id={id} className="mb-1.5 text-sm font-semibold text-osso-2">{rotulo}</p>
      <div className="flex flex-wrap gap-2">
        {opcoes.map((o) => {
          const on = valor.includes(o.id)
          return (
            <button key={String(o.id)} type="button" aria-pressed={on} disabled={!on && cheio} onClick={() => mudar(on ? valor.filter((x) => x !== o.id) : [...valor, o.id])} className={cx(chip(on), 'disabled:opacity-40')}>
              {on && <span aria-hidden>✓</span>}{o.nome}
            </button>
          )
        })}
      </div>
    </div>
  )
}
