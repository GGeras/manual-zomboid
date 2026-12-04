import Link from 'next/link'
import { Seta } from '../icones'
import { CabecalhoSecao } from './secoes'

/** Divisor entre os blocos da home (Aprender · Comunidade · Notícias): dá ritmo e mostra onde a pessoa está. */
export function Capitulo({ n, nome, frase }: { n: string; nome: string; frase: string }) {
  return (
    <div aria-hidden className="relative overflow-hidden border-y border-white/[.05] bg-breu">
      <div className="mx-auto flex max-w-7xl items-center gap-5 px-4 py-5 sm:px-6">
        <span className="font-mono text-xs font-extrabold text-sangue">CAP. {n}</span>
        <span className="h-px flex-1 bg-[linear-gradient(90deg,rgba(239,229,207,.18),transparent)]" />
        <span className="hud text-osso">{nome}</span>
        <span className="hidden text-sm text-apagado sm:inline">— {frase}</span>
      </div>
    </div>
  )
}

const PASSOS = [
  { t: 'Arquivo do jogo', d: 'Números saem dos scripts do jogo. Nomes, da tradução oficial em português.' },
  { t: 'Build marcada', d: 'Todo fato leva a build em que foi conferido. Mudou o jogo, a gente revisa.' },
  { t: 'Fonte visível', d: 'Em cada guia e resumo, o selo de conferido mostra de onde veio a informação.' },
  { t: 'Na dúvida, corta', d: 'Fonte em conflito ou sem build não vai ao ar. Melhor calar que ensinar errado.' },
]

/** "Como fazemos": prova de confiança. O diferencial do canal é não inventar. */
export function Metodo({ fatos }: { fatos: number }) {
  return (
    <section aria-labelledby="metodo-titulo" className="relative overflow-hidden py-20 sm:py-28">
      <div aria-hidden className="absolute -left-40 top-20 -z-10 size-[34rem] rounded-full bg-vivo/[.04] blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <CabecalhoSecao id="metodo-titulo" n="04" rotulo="Como fazemos" titulo="Nada" destaque="inventado.">
          <Link href="/guias" className="botao botao-contorno">Ver um guia <Seta /></Link>
        </CabecalhoSecao>
        <div className="mt-12 grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:items-start">
          <div data-revelar className="rounded-2xl border border-vivo/20 bg-[linear-gradient(160deg,#141a10,#0f100e)] p-7">
            <p className="hud text-vivo">Fatos conferidos</p>
            <p className="mt-3 font-mono text-6xl font-extrabold tabular-nums">{fatos}</p>
            <p className="mt-3 text-sm leading-relaxed text-osso-2">Cada um com fonte e build. É a base de todo vídeo, guia e resumo do site.</p>
          </div>
          <ol className="grid gap-px overflow-hidden rounded-2xl border border-borda bg-borda sm:grid-cols-2">
            {PASSOS.map((p, i) => (
              <li key={p.t} data-revelar style={{ ['--atraso' as string]: `${i * 70}ms` }} className="bg-chao p-6">
                <span className="font-mono text-sm font-extrabold text-vivo">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-lg font-extrabold tracking-tight">{p.t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-osso-2">{p.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
