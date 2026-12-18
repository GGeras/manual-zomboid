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

/** 1. Abertura: o recado do site e os caminhos, cada um com seu objeto do jogo em 3D, na noite de Knox County.
 *  Leve: sem preloader nem cena pesada; o 3D liga depois que a página aparece (objetos3d/palco3d.tsx) e, sem ele, ficam os ícones. */
export function Abertura({ fatos, guias, votos }: { fatos: number; guias: number; votos: number }) {
  return (
    <section id="abertura" aria-labelledby="abertura-titulo" className="grao relative isolate overflow-hidden bg-breu">
      {/* a noite: céu frio, a cena do canal ao fundo, neblina e as bordas escuras */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#1a2533_0%,#0d1117_45%,#08090b_80%)]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/jogo/cena-fogueira-540.webp" srcSet="/jogo/cena-fogueira-540.webp 540w, /jogo/cena-fogueira-1080.webp 1080w" sizes="100vw" alt="" width={1080} height={1920} decoding="async" fetchPriority="low"
          className="cena-noite absolute inset-x-0 top-0 mx-auto w-full max-w-4xl opacity-[.18] [mask-image:linear-gradient(180deg,#000_30%,transparent_85%)]" />
        <div className="neblina" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-noite to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-6 sm:pt-14 md:pb-20 md:pt-20">
        <p className="hud flex flex-wrap items-center gap-x-3 gap-y-1 text-osso-2">
          <span className="text-sangue">Project Zomboid</span><span aria-hidden className="text-white/20">/</span><span>Build 42</span><span aria-hidden className="text-white/20">/</span><span className="cursor">Knox County</span>
        </p>
        <h1 id="abertura-titulo" className="titulo mt-4 max-w-[52rem] text-[clamp(2.4rem,8.5vw,5rem)] sm:mt-5">
          <span className="text-osso">Você vai morrer. </span>
          <span className="text-sangue [text-shadow:0_0_40px_rgba(255,61,85,.35)]">Só que mais tarde.</span>
        </h1>
        <p className="mt-4 max-w-[36rem] text-[1.02rem] leading-relaxed text-osso-2 sm:mt-5 sm:text-lg">
          A comunidade brasileira de Project Zomboid: vote nas tierlists, pergunte no fórum, converse no chat ao vivo e aprenda com dicas conferidas no arquivo do jogo.
        </p>

        <nav aria-labelledby="caminhos-titulo" className="mt-8 sm:mt-10">
          <h2 id="caminhos-titulo" className="hud mb-3 text-[.7rem] text-apagado">Escolha seu caminho <span className="hidden normal-case tracking-normal text-white/30 pointer-fine:inline">· arraste para girar</span></h2>
          <ul className="grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-5">
            {caminhos().map((c, i) => {
              const id = IDENTIDADE[c.id]
              const corpo = (
                <>
                  <Objeto3D nome={id.obj} cor={id.cor} icone={id.icone} className={i === 0 ? 'h-36 w-full sm:h-40 md:h-44' : 'h-28 w-full sm:h-36 md:h-44'} />
                  <span className="flex items-end justify-between gap-2 px-3.5 pb-3.5 pt-1">
                    <span className="min-w-0">
                      <span className="caminho-titulo block">{c.titulo}</span>
                      <span className="mt-0.5 block text-[.82rem] font-semibold leading-snug text-osso-2">{c.linha}</span>
                    </span>
                    <Seta className="mb-0.5 size-4 shrink-0 text-[var(--cor)] opacity-70" />
                  </span>
                </>
              )
              const cls = 'caminho h-full'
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

        <dl className="mt-10 grid max-w-xl grid-cols-3 gap-6 border-t border-white/[.08] pt-5">
          {[[votos, 'votos nas tierlists'], [fatos, 'fatos conferidos'], [guias, 'guias']].map(([n, r]) => (
            <div key={r}><dt className="sr-only">{r}</dt><dd><span className="block font-mono text-3xl font-extrabold tabular-nums text-osso">{n}</span><span className="mt-1 block text-xs font-semibold text-apagado">{r}</span></dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}
