import type { Metadata } from 'next'
import Link from 'next/link'
import { Avatar } from '@/componentes/avatar'
import { Apoio, ConversaTierlist } from '@/componentes/tierlist/conversa'
import { notFound } from 'next/navigation'
import { QuadroTierlist } from '@/componentes/tierlist/quadro'
import { CompartilharBotao, Denunciar } from '@/componentes/comunidade/pecas'
import { COMENTARIOS_MAX, tierlists } from '@/lib/tierlist/dados'
import { comDadosDoJogo, listaDoJogo, semFicha } from '@/lib/tierlist/jogo'

// Sempre lida na hora (mesmo motivo da lista: o cache do OpenNext sem R2 não regera a página).
export const dynamic = 'force-dynamic'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const t = await tierlists.uma((await params).slug)
  if (!t) return { title: 'Tierlist', robots: { index: false } }
  return { title: `${t.titulo} · Tierlist`, description: `${t.descricao} Vote de S+ a D.`, alternates: { canonical: `/comunidade/tierlists/${t.slug}` } }
}

export default async function TierlistPagina({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const doBanco = await tierlists.uma(slug)
  if (!doBanco) notFound()
  const t = comDadosDoJogo(doBanco)
  const [votos, comentarios] = await Promise.all([tierlists.votos(slug), tierlists.comentarios(slug)])
  return (
    <div className="mx-auto max-w-5xl px-3 pb-24 pt-3 sm:px-6 sm:pt-6">
      <nav aria-label="Caminho"><Link href="/comunidade/tierlists" className="-ml-1 inline-flex min-h-10 items-center gap-1.5 rounded-full px-2 text-sm font-semibold text-osso-2 hover:text-osso active:bg-white/[.06]"><span aria-hidden className="text-lg leading-none">‹</span> Tierlists</Link></nav>
      <header className="mt-2 sm:mt-4">
        <span className={t.tipo === 'oficial' ? 'chip border-alerta/50 text-alerta' : 'chip !h-auto min-h-6 !whitespace-normal border-white/20 py-0.5 text-osso-2'}>{t.tipo === 'oficial' ? 'Oficial do canal' : 'Sugestão da comunidade · não verificada pelo canal'}</span>
        <h1 className="titulo mt-3 text-[clamp(1.85rem,5.5vw,3.2rem)] text-pretty">{t.titulo}</h1>
        {t.descricao && <p className="mt-2 text-osso-2 sm:text-lg">{t.descricao}</p>}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {t.autor && <Link href={`/comunidade/u/${t.autor.usuario}`} className="mr-2 inline-flex items-center gap-2 text-sm font-semibold text-osso-2 hover:text-osso"><Avatar perfil={t.autor} tamanho={24} />sugerida por {t.autor.usuario}</Link>}
          {t.tipo === 'sugestao' && <Apoio alvo={`tl:${t.slug}`} apoios={t.apoios} grande />}
          <CompartilharBotao caminho={`/comunidade/tierlists/${t.slug}`} titulo={t.titulo} />
          {t.tipo === 'sugestao' && <Denunciar alvo={`tl:${t.slug}`} />}
        </div>
      </header>
      <div className="mt-4 sm:mt-6"><QuadroTierlist t={semFicha(t)} votosServidor={votos} fichaSobDemanda={Boolean(listaDoJogo(t.slug))} /></div>
      <ConversaTierlist slug={t.slug} servidor={comentarios} contagem={t.comentarios} limite={COMENTARIOS_MAX} />
    </div>
  )
}
