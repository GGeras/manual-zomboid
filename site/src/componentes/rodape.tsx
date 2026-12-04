import Link from 'next/link'
import { discord, redes as perfis, youtube } from '@/config/publico'

// Liga a coluna do kit quando a página de venda for lançada.
const KIT_PUBLICO = false

export function Rodape() {
  const redes = [
    youtube.canalUrl && { href: youtube.canalUrl, rotulo: 'YouTube' },
    discord.convite && { href: discord.convite, rotulo: 'Discord' },
    perfis.instagram && { href: perfis.instagram, rotulo: 'Instagram' },
    perfis.tiktok && { href: perfis.tiktok, rotulo: 'TikTok' },
    perfis.threads && { href: perfis.threads, rotulo: 'Threads' },
    perfis.facebook && { href: perfis.facebook, rotulo: 'Facebook' },
    { href: '/links', rotulo: 'Todos os links' },
    { href: '/rss.xml', rotulo: 'RSS dos guias' },
  ].filter(Boolean) as { href: string; rotulo: string }[]
  return (
    <footer className="relative border-t border-white/[.06] bg-breu">
      <div className="relative overflow-hidden border-b border-white/[.05]">
        <div aria-hidden className="absolute -right-32 -top-32 size-[28rem] rounded-full bg-sangue/[.08] blur-3xl" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-center">
          <div>
            <p className="hud text-sangue">Fim da transmissão</p>
            <p className="titulo mt-3 text-[clamp(1.9rem,4.5vw,3rem)]">Sobreviva mais <span className="text-sangue">um dia.</span></p>
            <p className="mt-3 max-w-md text-osso-2">Um Short novo por semana. Inscreva-se e receba antes de morrer de novo.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            {youtube.canalUrl && <a href={youtube.canalUrl} target="_blank" rel="noopener noreferrer" className="botao botao-sangue">Inscrever no YouTube</a>}
            {discord.convite && <a href={discord.convite} target="_blank" rel="noopener noreferrer" className="botao botao-contorno">Entrar no Discord</a>}
          </div>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/jogo/logo-horizontal-480.webp" alt="Manual Zomboid" width={168} height={56} className="h-14 w-auto" loading="lazy" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-apagado">Dicas de Project Zomboid em 60 segundos.</p>
        </div>
        <Coluna titulo="Site" links={[{ href: '/#shorts', rotulo: 'Vídeos' }, { href: '/guias', rotulo: 'Guias' }, { href: '/comunidade', rotulo: 'Comunidade' }, { href: '/comunidade/tierlists', rotulo: 'Tierlists' }, { href: '/comunidade/regras', rotulo: 'Regras da Comunidade' }, ...(KIT_PUBLICO ? [{ href: '/oficina-k7q2x', rotulo: 'Kit Fábrica de Shorts' }] : [])]} />
        <Coluna titulo="Redes" links={redes} />
        <Coluna titulo="Legal" links={[{ href: '/termos', rotulo: 'Termos de uso' }, { href: '/privacidade', rotulo: 'Privacidade' }]} />
      </div>
      <div className="border-t border-white/[.05]">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs leading-relaxed text-apagado sm:px-6">
          Canal de fã, sem ligação com a The Indie Stone. Project Zomboid é marca da The Indie Stone. Imagens e modelos do jogo usados com fim informativo.
        </p>
      </div>
    </footer>
  )
}

function Coluna({ titulo, links }: { titulo: string; links: { href: string; rotulo: string }[] }) {
  return (
    <div>
      <p className="hud text-osso-2">{titulo}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((l) => {
          const cls = 'text-sm text-apagado transition-colors hover:text-osso'
          return <li key={l.rotulo}>{/^https?:/.test(l.href) ? <a href={l.href} target="_blank" rel="noopener noreferrer" className={cls}>{l.rotulo}</a> : <Link href={l.href} className={cls}>{l.rotulo}</Link>}</li>
        })}
      </ul>
    </div>
  )
}
