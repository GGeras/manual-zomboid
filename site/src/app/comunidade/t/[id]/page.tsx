import type { Metadata } from 'next'
import { jsonParaScript } from '@/lib/seguranca'
import { notFound } from 'next/navigation'
import { VistaTopico } from '@/componentes/comunidade/vista-topico'
import { SITE_URL } from '@/config/publico'
import { comunidade } from '@/lib/comunidade/dados'
import { textoPuro } from '@/lib/markdown'
import { cache } from 'react'

// uma leitura por pedido: generateMetadata e a página dividem o mesmo resultado
const lerTopico = cache((id: string) => comunidade.topico(id))
const lerComentarios = cache((id: string) => comunidade.comentarios(id))

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const t = await lerTopico((await params).id)
  if (!t) return { title: 'Tópico', robots: { index: false } }
  const img = t.imagens[0]
  return {
    title: t.titulo, description: textoPuro(t.corpo, 160) || t.titulo, alternates: { canonical: `/comunidade/t/${t.id}` },
    openGraph: { type: 'article', title: t.titulo, description: textoPuro(t.corpo, 160), ...(img && { images: [{ url: img.url, width: img.w, height: img.h, alt: img.alt }] }) },
  }
}

export default async function TopicoPagina({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [t, comentarios] = await Promise.all([lerTopico(id), lerComentarios(id)])
  if (!t) notFound()
  // SEO: fórum com resposta aceita aparece melhor no Google
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'DiscussionForumPosting', headline: t.titulo, text: textoPuro(t.corpo, 500), url: `${SITE_URL}/comunidade/t/${t.id}`,
    datePublished: t.criadoEm, author: { '@type': 'Person', name: t.autor.usuario, url: `${SITE_URL}/comunidade/u/${t.autor.usuario}` },
    interactionStatistic: [{ '@type': 'InteractionCounter', interactionType: 'https://schema.org/LikeAction', userInteractionCount: t.votos }, { '@type': 'InteractionCounter', interactionType: 'https://schema.org/CommentAction', userInteractionCount: t.comentarios }],
    comment: comentarios.slice(0, 10).map((c) => ({ '@type': 'Comment', text: textoPuro(c.corpo, 300), datePublished: c.criadoEm, author: { '@type': 'Person', name: c.autor.usuario } })),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonParaScript(jsonLd) }} />
      <VistaTopico t={t} comentarios={comentarios} />
    </>
  )
}
