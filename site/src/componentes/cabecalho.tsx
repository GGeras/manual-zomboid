import Link from 'next/link'
import { discord } from '@/config/publico'
import { ContaBotao } from './conta-botao'
import { MenuMais } from './menu-mais'

const NAV = [
  { href: '/comunidade/tierlists', rotulo: 'Tierlists' },
  { href: '/comunidade', rotulo: 'Comunidade' },
  { href: '/comunidade/chat', rotulo: 'Chat ao vivo' },
  { href: '/guias', rotulo: 'Guias' },
  { href: '/#shorts', rotulo: 'Vídeos' },
  { href: discord.convite ?? '/#discord', rotulo: 'Discord' },
]
// link de fora do site (Discord) abre em outra aba
const fora = (href: string) => (/^https?:/.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {})

export function Cabecalho() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[.06] bg-[#0c0c0e]/80 backdrop-blur-xl supports-[backdrop-filter]:bg-[#0c0c0e]/65">
      <div className="mx-auto flex h-[var(--cabecalho)] max-w-7xl items-center gap-2 px-3 sm:gap-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 rounded-md" aria-label="Manual Zomboid, página inicial">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/jogo/logo-horizontal-480.webp" alt="" width={120} height={40} className="h-8 w-auto md:h-9" />
        </Link>
        <nav aria-label="Principal" className="ml-4 hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n, i) => (
              <li key={n.rotulo} className={i >= 4 ? 'hidden lg:block' : undefined}><Link href={n.href} {...fora(n.href)} className="whitespace-nowrap rounded-md px-3 py-2 text-[.93rem] font-semibold text-osso-2 transition-colors hover:bg-white/[.05] hover:text-osso">{n.rotulo}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Link href="/comunidade/novo" className="botao botao-contorno hidden !min-h-10 !px-3.5 text-sm sm:inline-flex">Criar tópico</Link>
          <ContaBotao />
          <MenuMais />
        </div>
      </div>
    </header>
  )
}
