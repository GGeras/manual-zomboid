import Link from 'next/link'
import { discord } from '@/config/publico'
import { Seta } from '../icones'
import { Objeto3D } from '../objetos3d/objeto3d'
import { IDENTIDADE, type Caminho } from '../objetos3d/identidade'

/** Caminhos da abertura: cada um é um objeto 3D do catálogo (malha e textura do jogo) que gira, acende com a lanterna (o ponteiro)
 *  e vira de frente quando você mira; arrastar gira. O mesmo objeto marca a seção do caminho mais abaixo (objetos3d/identidade.ts). */
function caminhos(): { id: Caminho; titulo: string; linha: string; href: string; externo?: boolean }[] {
  return [
    { id: 'tierlists', titulo: 'Tierlists', linha: 'Vote no que é S+', href: '/comunidade/tierlists' },
    { id: 'comunidade', titulo: 'Comunidade', linha: 'Conte como você morreu', href: '/comunidade' },
    { id: 'guias', titulo: 'Guias', linha: 'Cada dica, por inteiro', href: '/guias' },
    { id: 'shorts', titulo: 'Shorts', linha: '60 segundos, uma lição', href: '#shorts' },
    { id: 'discord', titulo: 'Discord', linha: 'Ache grupo pro multiplayer', href: discord.convite ?? '#discord', externo: Boolean(discord.convite) },
  ]
}

/** Topo da tela inicial, como a tela de entrada de um app: o recado em duas linhas, os números em chips e os caminhos,
 *  cada um com seu objeto do jogo em 3D (gira, acende com a lanterna e vira de frente ao mirar; arrastar gira).
 *  Leve: o 3D liga depois que a página aparece (objetos3d/palco3d.tsx) e, sem ele, ficam os ícones. */
export function Abertura({ fatos, guias, votos }: { fatos: number; guias: number; votos: number }) {
  return (
    <section id="abertura" aria-labelledby="abertura-titulo" className="relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[30rem] bg-[radial-gradient(90%_100%_at_50%_0%,#18212d_0%,transparent_75%)]" />
      <div className="mx-auto max-w-7xl px-4 pb-2 pt-5 sm:px-6 sm:pt-8">
        <p className="hud text-[.66rem] text-apagado"><span className="text-sangue">Build 42</span> · Knox County</p>
        <h1 id="abertura-titulo" className="mt-1.5 text-[1.7rem] font-black leading-[1.05] tracking-tight text-balance sm:text-4xl">
          Você vai morrer. <span className="text-sangue">Só que mais tarde.</span>
        </h1>
        <ul className="faixa -mx-4 mt-3 flex gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:px-0" aria-label="Números">
          {[[votos, 'votos'], [fatos, 'fatos conferidos'], [guias, 'guias']].map(([n, r]) => (
            <li key={r} className="shrink-0 rounded-full border border-white/[.08] bg-white/[.03] px-3 py-1.5 text-[.78rem] text-osso-2"><b className="font-mono tabular-nums text-osso">{Number(n).toLocaleString('pt-BR')}</b> {r}</li>
          ))}
        </ul>

        <nav aria-labelledby="caminhos-titulo" className="mt-5">
          <h2 id="caminhos-titulo" className="sr-only">Caminhos</h2>
          <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-5 md:gap-3">
            {caminhos().map((c, i) => {
              const id = IDENTIDADE[c.id]
              const corpo = (
                <>
                  <Objeto3D nome={id.obj} cor={id.cor} icone={id.icone} className={i === 0 ? 'h-32 w-full md:h-36' : 'h-24 w-full sm:h-28 md:h-36'} />
                  <span className="flex items-end justify-between gap-2 px-3 pb-3">
                    <span className="min-w-0">
                      <span className="caminho-titulo block">{c.titulo}</span>
                      <span className="mt-0.5 line-clamp-2 block text-[.78rem] font-semibold leading-snug text-osso-2">{c.linha}</span>
                    </span>
                    <Seta className="mb-0.5 size-4 shrink-0 text-[var(--cor)] opacity-70" />
                  </span>
                </>
              )
              const cls = 'caminho toque h-full'
              return (
                <li key={c.id} style={{ ['--cor' as string]: id.cor }} className={i === 0 ? 'col-span-2 md:col-span-1' : undefined}>
                  {c.externo ? <a href={c.href} target="_blank" rel="noopener" className={cls}>{corpo}</a>
                    : c.href.startsWith('#') ? <a href={c.href} className={cls}>{corpo}</a>
                    : <Link href={c.href} className={cls}>{corpo}</Link>}
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </section>
  )
}
