import type { Metadata } from 'next'
import Link from 'next/link'
import { EditorTopico } from '@/componentes/comunidade/editor-topico'
import { categoria as achar } from '@/lib/comunidade/categorias'
import { EPISODIOS } from '@/lib/conteudo'

export const metadata: Metadata = { title: 'Criar tópico · Comunidade', robots: { index: false } }

export default async function NovoTopico({ searchParams }: { searchParams: Promise<{ categoria?: string; episodio?: string }> }) {
  const sp = await searchParams
  const eps = EPISODIOS.filter((e) => e.status === 'publicado').map((e) => ({ nn: e.nn, titulo: e.titulo ?? e.tema }))
  // voltar leva para onde a pessoa estava: a categoria de origem ou a Comunidade
  const origem = sp.categoria ? achar(sp.categoria) : undefined
  return (
    <div className="mx-auto max-w-3xl px-4 pb-8 pt-4 sm:px-6 sm:pb-24 sm:pt-12">
      <nav aria-label="Trilha">
        <Link href={origem ? `/comunidade/c/${origem.slug}` : '/comunidade'} className="-ml-1 inline-flex min-h-10 items-center gap-1.5 rounded-full px-2 text-sm font-semibold text-osso-2 hover:text-osso active:bg-white/[.06]">
          <span aria-hidden className="text-lg leading-none">‹</span> {origem?.nome ?? 'Comunidade'}
        </Link>
      </nav>
      <h1 className="titulo mt-2 text-[clamp(1.9rem,6vw,3.4rem)] sm:mt-4">Criar <span className="text-sangue">tópico</span></h1>
      <p className="mt-1.5 text-osso-2 sm:mt-2">Tão fácil quanto mandar print no Discord.</p>
      <div className="mt-6 sm:mt-8"><EditorTopico categoriaInicial={sp.categoria} episodioInicial={sp.episodio} episodios={eps} /></div>
    </div>
  )
}
