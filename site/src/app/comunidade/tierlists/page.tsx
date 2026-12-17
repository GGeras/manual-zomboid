import type { Metadata } from 'next'
import Link from 'next/link'
import { CartaoTierlist } from '@/componentes/tierlist/cartao'
import { Mais } from '@/componentes/icones'
import { tierlists } from '@/lib/tierlist/dados'
import { placar } from '@/lib/tierlist/placar'

export const metadata: Metadata = {
  title: 'Tierlists',
  description: 'Tierlists de Project Zomboid votadas pela comunidade: melhor arma, mochila, traço e o que mais a galera sugerir. Vote no que é S+.',
  alternates: { canonical: '/comunidade/tierlists' },
}
// Sempre lida na hora: o cache do OpenNext (static-assets, sem R2) é só leitura, então revalidate congelava a contagem no último deploy.
export const dynamic = 'force-dynamic'

export default async function TierlistsPagina() {
  const [oficiais, sugestoes] = await Promise.all([tierlists.oficiais(), tierlists.sugestoes()])
  const votos = await tierlists.votosDe([...oficiais, ...sugestoes].map((t) => t.slug))
  const linhas = (_i: number, t: (typeof oficiais)[number]) => placar(t.itens, votos.get(t.slug) ?? [])
  return (
    <div className="mx-auto max-w-7xl px-3 pb-24 pt-6 sm:px-6 sm:pt-8">
      <header className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="hud text-[.7rem] text-alerta">Comunidade</p>
          <h1 className="titulo mt-1.5 text-[clamp(2.2rem,6vw,3.6rem)]">Tierlists</h1>
          <p className="mt-2 max-w-2xl text-[.95rem] text-osso-2 sm:text-base">Vote em cada item de S+ a D. A média decide a linha e a votação não acaba.</p>
        </div>
        <Link href="/comunidade/tierlists/sugerir" aria-label="Sugerir tierlist" className="botao botao-sangue mt-6 shrink-0 max-sm:!size-11 max-sm:!min-h-0 max-sm:!rounded-full max-sm:!p-0"><Mais /><span className="max-sm:sr-only">Sugerir tierlist</span></Link>
      </header>

      <ol aria-label="Como funciona" className="trilho -mx-3 mt-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-3 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
        {[
          ['1', 'Abra uma lista', 'Armas, mochilas, traços, profissões: todos os itens do jogo, com os números.'],
          ['2', 'Toque no item e dê a nota', 'De S+ (o melhor) a D. Vale mudar o voto quando quiser.'],
          ['3', 'A média decide a linha', 'O placar é da comunidade. Votar pede conta (só um @ e uma senha); ver é livre.'],
        ].map(([n, t, d]) => (
          <li key={n} className="flex w-[78%] shrink-0 snap-start gap-3 rounded-xl border border-white/[.07] bg-white/[.02] p-3.5 sm:w-auto">
            <span className="titulo grid size-8 shrink-0 place-items-center rounded-lg bg-alerta/15 text-lg text-alerta">{n}</span>
            <span><span className="block text-sm font-bold text-osso">{t}</span><span className="mt-0.5 block text-xs leading-snug text-osso-2">{d}</span></span>
          </li>
        ))}
      </ol>

      <h2 className="hud mt-8 text-[.72rem] text-osso-2 sm:mt-10">Oficiais do canal</h2>
      <ul className="mt-3 grid gap-4 md:grid-cols-3">
        {oficiais.map((t, i) => <li key={t.slug}><CartaoTierlist t={t} linhas={linhas(i, t)} destaque /></li>)}
      </ul>

      <div className="mt-12 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="hud text-[.72rem] text-osso-2">Sugestões da comunidade</h2>
          <p className="mt-1 text-sm text-apagado">Criadas por quem joga, não verificadas pelo canal. Dê Brabo nas que você quer ver virar oficial.</p>
        </div>
      </div>
      <ul className="mt-3 grid gap-4 md:grid-cols-3">
        {sugestoes.map((t, i) => <li key={t.slug}><CartaoTierlist t={t} linhas={linhas(oficiais.length + i, t)} /></li>)}
      </ul>
      {sugestoes.length === 0 && <p className="mt-3 rounded-2xl border border-dashed border-white/10 p-8 text-center text-osso-2">Nenhuma sugestão ainda. <Link href="/comunidade/tierlists/sugerir" className="font-semibold text-alerta hover:underline">Seja o primeiro</Link>.</p>}
    </div>
  )
}
