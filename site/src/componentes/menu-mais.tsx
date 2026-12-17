'use client'
// Botão "Mais" do cabeçalho no celular: folha com o que não cabe na barra de baixo (vídeos, Discord, regras, redes, termos).
// No celular o rodapé some (cara de app); os links dele moram aqui.
import Link from 'next/link'
import { useState } from 'react'
import { discord, redes, youtube } from '@/config/publico'
import { Folha, classeLinha } from './folha'
import { Discord, Facebook, Instagram, Mais, Menu, Play, Threads, TikTok, YouTube } from './icones'

const fora = { target: '_blank', rel: 'noopener noreferrer' } as const

export function MenuMais() {
  const [aberto, setAberto] = useState(false)
  const fechar = () => setAberto(false)
  const sociais = [
    youtube.canalUrl && { href: youtube.canalUrl, rotulo: 'YouTube', Icone: YouTube },
    redes.instagram && { href: redes.instagram, rotulo: 'Instagram', Icone: Instagram },
    redes.tiktok && { href: redes.tiktok, rotulo: 'TikTok', Icone: TikTok },
    redes.threads && { href: redes.threads, rotulo: 'Threads', Icone: Threads },
    redes.facebook && { href: redes.facebook, rotulo: 'Facebook', Icone: Facebook },
  ].filter(Boolean) as { href: string; rotulo: string; Icone: typeof YouTube }[]
  const icone = 'grid size-9 shrink-0 place-items-center rounded-lg bg-white/[.06] text-osso-2'

  return (
    <>
      <button type="button" onClick={() => setAberto(true)} aria-haspopup="dialog" aria-expanded={aberto} aria-label="Mais opções"
        className="grid size-11 place-items-center rounded-full text-osso-2 hover:bg-white/[.06] hover:text-osso md:hidden">
        <Menu className="size-6" />
      </button>
      <Folha aberto={aberto} fechar={fechar} titulo="Mais">
        <nav aria-label="Mais" className="grid gap-0.5 px-2" onClick={(e) => { if ((e.target as Element).closest('a')) fechar() }}>
          <Link href="/comunidade/novo" data-foco="" className={classeLinha}><span className={`${icone} !bg-sangue/15 !text-sangue`}><Mais className="size-5" /></span>Criar tópico</Link>
          <Link href="/#shorts" className={classeLinha}><span className={icone}><Play className="size-[1.1rem]" /></span>Vídeos do canal</Link>
          {discord.convite && <a href={discord.convite} {...fora} className={classeLinha}><span className={`${icone} !text-[#8c9eff]`}><Discord className="size-5" /></span>Discord<span className="ml-auto text-xs font-normal text-apagado">abre fora</span></a>}
          <Link href="/comunidade/regras" className={classeLinha}><span className={icone}>§</span>Regras da Comunidade</Link>
          <Link href="/links" className={classeLinha}><span className={icone}>↗</span>Todos os links</Link>
        </nav>
        {sociais.length > 0 && (
          <ul aria-label="Redes do canal" className="mt-2 flex justify-center gap-2 border-t border-white/[.06] px-4 pt-4">
            {sociais.map(({ href, rotulo, Icone }) => (
              <li key={rotulo}><a href={href} {...fora} aria-label={rotulo} className="grid size-12 place-items-center rounded-full bg-white/[.05] text-osso-2 hover:bg-white/10 hover:text-osso"><Icone className="size-5" /></a></li>
            ))}
          </ul>
        )}
        <p className="mt-4 flex justify-center gap-4 px-4 text-xs text-apagado">
          <Link href="/termos" onClick={fechar} className="py-2 underline-offset-2 hover:text-osso hover:underline">Termos de uso</Link>
          <Link href="/privacidade" onClick={fechar} className="py-2 underline-offset-2 hover:text-osso hover:underline">Privacidade</Link>
        </p>
        <p className="px-6 pb-1 text-center text-[.7rem] leading-relaxed text-apagado/80">Canal de fã, sem ligação com a The Indie Stone.</p>
      </Folha>
    </>
  )
}
