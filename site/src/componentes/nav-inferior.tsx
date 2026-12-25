'use client'
// Barra de navegação do app: embaixo no celular (ao alcance do polegar), na lateral esquerda a partir de md (768px), como a
// barra lateral de um app de desktop. Altura em --nav-inferior e largura em --lateral (globals.css), que reservam o espaço.
// Some enquanto o teclado está aberto (componentes/teclado.tsx). A aba ativa ganha a pílula atrás do ícone.
import Link from 'next/link'
import { usePathname } from 'next/navigation'

type Item = { href: string; rotulo: string; icone: React.ReactNode; ativo: (c: string) => boolean }

const Svg = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-[1.35rem] shrink-0" aria-hidden>{children}</svg>
)

const ITENS: Item[] = [
  { href: '/', rotulo: 'Início', ativo: (c) => c === '/', icone: <Svg><path d="M4 10.5 12 4l8 6.5V20h-5.5v-5.5h-5V20H4z" /></Svg> },
  { href: '/comunidade', rotulo: 'Comunidade', ativo: (c) => c.startsWith('/comunidade') && !c.startsWith('/comunidade/tierlists') && !c.startsWith('/comunidade/chat'),
    icone: <Svg><circle cx="9" cy="8.5" r="3" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0M15.5 5.8a3 3 0 0 1 0 5.4M17.5 14.2a5.5 5.5 0 0 1 3 4.8" /></Svg> },
  { href: '/comunidade/tierlists', rotulo: 'Tierlists', ativo: (c) => c.startsWith('/comunidade/tierlists'),
    icone: <Svg><rect x="3.5" y="4" width="4" height="4" rx="1" /><rect x="3.5" y="10" width="4" height="4" rx="1" /><rect x="3.5" y="16" width="4" height="4" rx="1" /><path d="M11 6h9.5M11 12h6.5M11 18h3.5" /></Svg> },
  { href: '/guias', rotulo: 'Guias', ativo: (c) => c.startsWith('/guias'),
    icone: <Svg><path d="M12 6.5C10.3 5 7.8 4.5 4 4.5v14c3.8 0 6.3.5 8 2 1.7-1.5 4.2-2 8-2v-14c-3.8 0-6.3.5-8 2zM12 6.5v14" /></Svg> },
  { href: '/comunidade/chat', rotulo: 'Chat', ativo: (c) => c.startsWith('/comunidade/chat'),
    icone: <Svg><path d="M20 11.5a7.5 7.5 0 0 1-10.9 6.7L4 19.5l1.3-4.6A7.5 7.5 0 1 1 20 11.5z" /><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" strokeWidth={2.6} /></Svg> },
]

export function NavInferior() {
  const caminho = usePathname() ?? '/'
  return (
    <nav aria-label="Navegação" className="nav-inferior">
      <ul>
        {ITENS.map((i) => {
          const ativo = i.ativo(caminho)
          return (
            <li key={i.href}>
              <Link href={i.href} aria-current={ativo ? 'page' : undefined}>
                <span className="nav-pilula">{i.icone}</span>
                <span className="max-w-full truncate px-0.5">{i.rotulo}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
