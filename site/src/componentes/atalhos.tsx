import Link from 'next/link'
import { cx } from '@/lib/util'
import { Jogo, Seta } from './icones'

/** Os 3 caminhos que quem chega mais usa: tierlists, Comunidade e chat. Mesmo bloco na Início e nas boas-vindas da Comunidade. */
export const CAMINHOS = [
  { href: '/comunidade/tierlists', titulo: 'Tierlists', linha: 'Vote de S+ a D na melhor arma, mochila, traço e profissão.', acao: 'Votar agora', icone: 'itens/Item_Axe', cor: '#ffb020' },
  { href: '/comunidade', titulo: 'Comunidade', linha: 'Tire dúvidas, mostre sua base, conte como morreu.', acao: 'Ver os tópicos', icone: 'moodles/Mood_Dead', cor: '#ff3d55' },
  { href: '/comunidade/chat', titulo: 'Chat ao vivo', linha: 'Converse agora, peça ajuda ou ache grupo para jogar junto.', acao: 'Entrar no chat', icone: 'itens/Item_Radio', cor: '#8fe04a' },
]
type Caminho = (typeof CAMINHOS)[number]

export function Atalhos({ compacto = false, className, caminhos = CAMINHOS }: { compacto?: boolean; className?: string; caminhos?: readonly Caminho[] }) {
  return (
        // compacto (boas-vindas da Comunidade): no celular, cartões que deslizam para o lado em vez de 3 blocos empilhados
    <ul className={cx(compacto ? 'trilho -mx-4 flex scroll-px-4 gap-2 overflow-x-auto px-4 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0' : 'grid gap-3 md:grid-cols-3 md:gap-4', className)}>
      {caminhos.map((c) => (
        <li key={c.href} className={compacto ? 'w-[72%] shrink-0 sm:w-auto' : undefined}>
          {compacto ? (
            <Link href={c.href} className="group flex h-full flex-col rounded-xl border border-borda bg-chao p-3 transition-all hover:-translate-y-0.5 hover:border-white/25" style={{ boxShadow: `inset 3px 0 0 ${c.cor}` }}>
              <span className="flex items-center gap-2.5">
                <span className="moodle size-9 shrink-0"><Jogo nome={c.icone} tamanho={28} className="size-6" /></span>
                <span className="flex-1 font-extrabold leading-tight tracking-tight" style={{ color: c.cor }}>{c.titulo}</span>
                <Seta className="size-4 shrink-0 text-apagado transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-2 block text-xs leading-snug text-osso-2">{c.linha}</span>
            </Link>
          ) : (
            <Link href={c.href} className="group flex h-full items-center gap-4 rounded-2xl border border-borda bg-chao p-4 transition-all hover:-translate-y-0.5 hover:border-white/25 sm:p-5 md:flex-col md:items-start" style={{ boxShadow: `inset 3px 0 0 ${c.cor}` }}>
              <span className="moodle size-12 shrink-0 md:size-14"><Jogo nome={c.icone} tamanho={36} className="size-8 md:size-9" /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-extrabold tracking-tight md:text-xl" style={{ color: c.cor }}>{c.titulo}</span>
                <span className="mt-0.5 block text-sm leading-relaxed text-osso-2">{c.linha}</span>
                <span className="mt-3 hidden items-center gap-1 text-sm font-bold text-osso md:inline-flex">{c.acao} <Seta className="size-3.5 transition-transform group-hover:translate-x-0.5" /></span>
              </span>
              <Seta className="size-4 shrink-0 text-apagado transition-transform group-hover:translate-x-0.5 md:hidden" />
            </Link>
          )}
        </li>
      ))}
    </ul>
  )
}
