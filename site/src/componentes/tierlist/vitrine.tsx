import Link from 'next/link'
import { placar } from '@/lib/tierlist/placar'
import { tierlists } from '@/lib/tierlist/dados'
import type { Tierlist } from '@/lib/tierlist/tipos'
import { FAIXA, Modulo, NA_FAIXA } from '../landing/secoes'
import { Mais } from '../icones'
import { CartaoTierlist } from './cartao'

/** Tela inicial: as tierlists oficiais com o placar ao vivo, em prateleira de app (de lado no celular, grade na tela larga). */
export async function TierlistsVitrine({ listas }: { listas: Tierlist[] }) {
  const votos = await tierlists.votosDe(listas.map((t) => t.slug))
  const total = listas.reduce((n, l) => n + l.votos, 0)
  return (
    <Modulo objeto="tierlists" id="tierlists-titulo" titulo="Tierlists" linha={`Qual é S+? ${total.toLocaleString('pt-BR')} votos, placar ao vivo`} href="/comunidade/tierlists">
      <ul className={`${FAIXA} md:grid-cols-3`}>
        {listas.map((t, i) => <li key={t.slug} className={NA_FAIXA}><CartaoTierlist t={t} linhas={placar(t.itens, votos.get(t.slug) ?? [])} destaque={i === 0} /></li>)}
        <li className={NA_FAIXA}>
          <Link href="/comunidade/tierlists/sugerir" className="toque flex h-full min-h-40 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 p-5 text-center text-sm font-bold text-osso-2 hover:border-white/30 hover:text-osso">
            <span className="grid size-11 place-items-center rounded-full bg-white/[.06]"><Mais className="size-5" /></span>
            Sugerir uma tierlist<span className="text-xs font-normal text-apagado">As mais apoiadas viram oficiais.</span>
          </Link>
        </li>
      </ul>
    </Modulo>
  )
}
