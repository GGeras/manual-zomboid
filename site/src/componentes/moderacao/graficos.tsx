'use client'
// Gráficos do painel: uma série por gráfico, uma cor (sem legenda), eixos discretos, valor no hover e tabela para ler os números.
import { useState } from 'react'
import Link from 'next/link'
import { cx } from '@/lib/util'

const COR = '#8fe04a' // --color-vivo
export const num = (n: number | null | undefined) => (n == null ? '—' : Number(n).toLocaleString('pt-BR'))
export const duracao = (s: number | null | undefined) => (s == null ? '—' : s < 60 ? `${Math.round(s)} s` : s < 3600 ? `${Math.floor(s / 60)} min ${Math.round(s % 60)} s` : `${(s / 3600).toFixed(1)} h`)
export const bytes = (b: number) => (b < 1024 ** 2 ? `${(b / 1024).toFixed(0)} KB` : b < 1024 ** 3 ? `${(b / 1024 ** 2).toFixed(1)} MB` : `${(b / 1024 ** 3).toFixed(2)} GB`)
export const pct = (n: number | null | undefined) => (n == null ? '—' : `${n}%`)

/** número grande com rótulo; cor só para estado (alerta = precisa de atenção) */
export function Numero({ rotulo, valor, sub, tom, dica }: { rotulo: string; valor: string; sub?: string; tom?: 'alerta' | 'sangue' | 'vivo'; dica?: string }) {
  return (
    <div title={dica} className="rounded-xl border border-borda bg-chao p-3.5">
      <p className="text-xs font-semibold text-osso-2">{rotulo}</p>
      <p className={cx('mt-0.5 font-mono text-2xl font-extrabold tabular-nums', tom === 'alerta' ? 'text-alerta' : tom === 'sangue' ? 'text-sangue' : tom === 'vivo' ? 'text-vivo' : 'text-osso')}>{valor}</p>
      {sub && <p className="text-xs text-apagado">{sub}</p>}
    </div>
  )
}

export function Bloco({ titulo, children, className, extra }: { titulo: string; children: React.ReactNode; className?: string; extra?: React.ReactNode }) {
  return (
    <section className={cx('min-w-0 rounded-xl border border-borda bg-chao p-4', className)}>
      <div className="flex items-baseline gap-2"><h3 className="text-sm font-extrabold">{titulo}</h3>{extra && <div className="ml-auto text-xs text-apagado">{extra}</div>}</div>
      <div className="mt-3">{children}</div>
    </section>
  )
}

export const Vazio = ({ texto = 'Nada no período.' }: { texto?: string }) => <p className="py-4 text-center text-xs text-apagado">{texto}</p>

/** lista com barra horizontal (ranking). A barra mede `n`; o número aparece sempre ao lado. */
export function Barras({ itens, max: limite = 12, rotuloN, href, extra }: {
  itens: { nome: string; n: number }[]; max?: number; rotuloN?: string; href?: (nome: string) => string | null; extra?: (nome: string) => React.ReactNode
}) {
  const [todos, setTodos] = useState(false)
  if (!itens.length) return <Vazio />
  const lista = todos ? itens : itens.slice(0, limite)
  const topo = Math.max(...itens.map((i) => i.n), 1)
  const total = itens.reduce((s, i) => s + i.n, 0)
  return (
    <div>
      <ul className="grid gap-1.5" aria-label={rotuloN}>
        {lista.map((i) => {
          const h = href?.(i.nome)
          const rot = h ? <Link href={h} target="_blank" className="hover:underline">{i.nome}</Link> : i.nome
          return (
            <li key={i.nome} className="group relative min-w-0 text-xs" title={`${i.nome}: ${num(i.n)}${total ? ` (${Math.round((100 * i.n) / total)}%)` : ''}`}>
              <div className="flex items-baseline gap-2">
                <span className="min-w-0 flex-1 truncate text-osso-2 group-hover:text-osso">{rot}{extra?.(i.nome)}</span>
                <span className="font-mono tabular-nums text-osso">{num(i.n)}</span>
                <span className="w-9 text-right font-mono tabular-nums text-apagado">{total ? `${Math.round((100 * i.n) / total)}%` : ''}</span>
              </div>
              <div className="mt-0.5 h-1.5 rounded-full bg-white/[.04]"><div className="h-full rounded-full" style={{ width: `${Math.max(2, (100 * i.n) / topo)}%`, background: COR, opacity: 0.85 }} /></div>
            </li>
          )
        })}
      </ul>
      {itens.length > limite && <button type="button" onClick={() => setTodos(!todos)} className="mt-2 text-xs font-semibold text-alerta hover:underline">{todos ? 'Ver menos' : `Ver todos (${itens.length})`}</button>}
    </div>
  )
}

/** colunas verticais (horas do dia, dias da semana) com valor no hover */
export function Colunas({ itens, rotulo }: { itens: { nome: string; n: number }[]; rotulo: string }) {
  const [foco, setFoco] = useState<number | null>(null)
  const topo = Math.max(...itens.map((i) => i.n), 1)
  const W = 100 / itens.length
  return (
    <figure>
      <div className="relative h-28" role="img" aria-label={`${rotulo}: ${itens.map((i) => `${i.nome} ${i.n}`).join(', ')}`} onMouseLeave={() => setFoco(null)}>
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="size-full" aria-hidden>
          <line x1="0" x2="100" y1="40" y2="40" stroke="#2c2b2f" strokeWidth=".4" />
          {itens.map((i, k) => {
            const h = (i.n / topo) * 38
            return (
              <g key={i.nome} onMouseEnter={() => setFoco(k)}>
                <rect x={k * W} y="0" width={W} height="40" fill="transparent" />
                <rect x={k * W + W * 0.18} y={40 - h} width={W * 0.64} height={h} rx=".6" fill={COR} opacity={foco === null || foco === k ? 0.85 : 0.35} />
              </g>
            )
          })}
        </svg>
        {foco !== null && (
          <div className="pointer-events-none absolute -top-1 rounded-md border border-borda bg-[#141416] px-2 py-1 text-xs shadow-lg" style={{ left: `clamp(0%, ${foco * W}%, calc(100% - 6rem))` }}>
            <span className="text-apagado">{itens[foco].nome}</span> <strong className="font-mono">{num(itens[foco].n)}</strong>
          </div>
        )}
      </div>
      <div className="mt-1 flex justify-between font-mono text-[.65rem] text-apagado" aria-hidden>
        {itens.map((i, k) => <span key={i.nome} className="flex-1 text-center">{itens.length > 12 ? (k % 3 === 0 ? i.nome : '') : i.nome}</span>)}
      </div>
    </figure>
  )
}

/** linha no tempo (uma série por vez; troca pelos botões). Cruz e valor no hover; tabela embaixo. */
export function Linha<K extends string>({ dados, series, inicial }: { dados: ({ dia: string } & Record<K, number>)[]; series: Record<K, string>; inicial: K }) {
  const [s, setS] = useState<K>(inicial)
  const [foco, setFoco] = useState<number | null>(null)
  const vals = dados.map((d) => Number(d[s]) || 0)
  const topo = Math.max(...vals, 1)
  const n = Math.max(dados.length - 1, 1)
  const X = (k: number) => (k / n) * 100
  const Y = (v: number) => 46 - (v / topo) * 44
  const caminho = vals.map((v, k) => `${k ? 'L' : 'M'}${X(k).toFixed(2)},${Y(v).toFixed(2)}`).join(' ')
  const dia = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
  const total = vals.reduce((a, b) => a + b, 0)
  return (
    <figure>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Série do gráfico">
        {(Object.keys(series) as K[]).map((k) => (
          <button key={k} type="button" aria-pressed={s === k} onClick={() => setS(k)}
            className={cx('chip text-xs', s === k ? 'border-vivo/60 bg-vivo/10 text-osso' : 'border-white/10 text-osso-2 hover:text-osso')}>{series[k]}</button>
        ))}
        <span className="ml-auto self-center text-xs text-apagado">total {num(total)} · pico {num(Math.max(...vals, 0))}</span>
      </div>
      <div className="relative mt-3 h-40" onMouseLeave={() => setFoco(null)}
        onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setFoco(Math.round(((e.clientX - r.left) / r.width) * n)) }}
        role="img" aria-label={`${series[s]} por dia: total ${total}`}>
        <svg viewBox="0 0 100 48" preserveAspectRatio="none" className="size-full overflow-visible" aria-hidden>
          {[0.5, 1].map((f) => <line key={f} x1="0" x2="100" y1={Y(topo * f)} y2={Y(topo * f)} stroke="#2c2b2f" strokeWidth=".25" strokeDasharray="1 1" />)}
          <line x1="0" x2="100" y1="46" y2="46" stroke="#2c2b2f" strokeWidth=".4" />
          <path d={`${caminho} L100,46 L0,46 Z`} fill={COR} opacity=".08" />
          <path d={caminho} fill="none" stroke={COR} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
          {foco !== null && dados[foco] && <line x1={X(foco)} x2={X(foco)} y1="0" y2="46" stroke="#c4baa3" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity=".4" />}
        </svg>
        {foco !== null && dados[foco] && (
          <>
            <span className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#18181b]" style={{ left: `${X(foco)}%`, top: `${(Y(vals[foco]) / 48) * 100}%`, background: COR }} />
            <div className="pointer-events-none absolute top-0 rounded-md border border-borda bg-[#141416] px-2 py-1 text-xs shadow-lg" style={{ left: `clamp(0%, ${X(foco)}%, calc(100% - 7rem))` }}>
              <span className="text-apagado">{dia(dados[foco].dia)}</span> <strong className="font-mono">{num(vals[foco])}</strong>
            </div>
          </>
        )}
        <span className="absolute -top-1 right-0 font-mono text-[.65rem] text-apagado">{num(topo)}</span>
      </div>
      <div className="mt-1 flex justify-between font-mono text-[.65rem] text-apagado"><span>{dados[0] && dia(dados[0].dia)}</span><span>{dados.at(-1) && dia(dados.at(-1)!.dia)}</span></div>
      <details className="mt-2 text-xs">
        <summary className="cursor-pointer text-apagado hover:text-osso">Ver tabela</summary>
        <div className="mt-2 max-h-64 overflow-auto">
          <table className="w-full text-left">
            <thead className="sticky top-0 bg-chao text-apagado"><tr><th className="py-1 font-semibold">Dia</th>{(Object.keys(series) as K[]).map((k) => <th key={k} className="py-1 text-right font-semibold">{series[k]}</th>)}</tr></thead>
            <tbody className="font-mono tabular-nums">
              {[...dados].reverse().map((d) => <tr key={d.dia} className="border-t border-white/[.04]"><td className="py-1">{dia(d.dia)}</td>{(Object.keys(series) as K[]).map((k) => <td key={k} className="py-1 text-right">{num(d[k])}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  )
}

/** tabela simples e compacta */
export function Tabela({ cab, linhas, vazio }: { cab: (string | { t: string; num?: boolean })[]; linhas: React.ReactNode[][]; vazio?: string }) {
  if (!linhas.length) return <Vazio texto={vazio} />
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs">
        <thead className="text-apagado"><tr>{cab.map((c, k) => { const o = typeof c === 'string' ? { t: c } : c; return <th key={k} className={cx('whitespace-nowrap pb-1.5 pr-3 font-semibold', o.num && 'text-right')}>{o.t}</th> })}</tr></thead>
        <tbody>
          {linhas.map((l, k) => (
            <tr key={k} className="border-t border-white/[.05] align-top">
              {l.map((c, j) => { const o = cab[j]; const ehNum = typeof o !== 'string' && o?.num; return <td key={j} className={cx('py-1.5 pr-3', ehNum && 'whitespace-nowrap text-right font-mono tabular-nums')}>{c}</td> })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
