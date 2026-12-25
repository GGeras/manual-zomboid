import Link from 'next/link'
import { ContaBotao } from './conta-botao'
import { MenuMais } from './menu-mais'

/** Barra de cima, como num app: marca à esquerda e as ações (criar, conta, mais) à direita. As seções do site ficam na
 *  barra de navegação (componentes/nav-inferior.tsx: embaixo no celular, na lateral na tela larga), nunca em links de site aqui. */
export function Cabecalho() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[.06] bg-[#0c0c0e]/80 backdrop-blur-xl supports-[backdrop-filter]:bg-[#0c0c0e]/65">
      <div className="flex h-[var(--cabecalho)] items-center gap-2 px-3 sm:gap-3 sm:px-5">
        <Link href="/" className="toque flex items-center gap-2.5 rounded-md" aria-label="Manual Zomboid, página inicial">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/jogo/logo-horizontal-480.webp" alt="" width={120} height={40} className="h-8 w-auto md:h-9" />
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <Link href="/comunidade/novo" className="toque botao botao-contorno hidden !min-h-10 !px-3.5 text-sm sm:inline-flex">Criar tópico</Link>
          <ContaBotao />
          <MenuMais />
        </div>
      </div>
    </header>
  )
}
