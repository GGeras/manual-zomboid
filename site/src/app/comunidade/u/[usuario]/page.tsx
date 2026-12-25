import type { Metadata } from 'next'
import Link from 'next/link'
import { TrilhoSecoes } from '@/componentes/trilho-secoes'
import { Avatar } from '@/componentes/avatar'
import { CartaoTopico } from '@/componentes/comunidade/cartao-topico'
import { MinhaConta, Selos } from '@/componentes/comunidade/minha-conta'
import { AvisoEmail } from '@/componentes/comunidade/aviso-email'
import { AvaliacaoSobrevivente } from '@/componentes/comunidade/perfil-social'
import { Recados } from '@/componentes/comunidade/recados'
import { VisitasPerfil } from '@/componentes/comunidade/visitas'
import { notFound } from 'next/navigation'
import { PreferenciaVoto } from '@/componentes/tierlist/preferencia'
import { comunidade } from '@/lib/comunidade/dados'
import { selosDe } from '@/lib/comunidade/tipos'
import { dataCurta } from '@/lib/util'

export async function generateMetadata({ params }: { params: Promise<{ usuario: string }> }): Promise<Metadata> {
  const { usuario } = await params
  return { title: `${usuario} · Comunidade`, robots: { index: false } }
}

export default async function PerfilPagina({ params }: { params: Promise<{ usuario: string }> }) {
  const { usuario } = await params
  const p = await comunidade.perfil(usuario)
  if (!p) notFound()
  const [topicos, numeros] = await Promise.all([comunidade.topicos({ autor: p.usuario, ordem: 'novos' }), comunidade.numeros(p.usuario)])
  const plural = (n: number, um: string, varios: string) => (n === 1 ? um : varios)
  const blocos = numeros ? [
    { n: numeros.topicos, rotulo: plural(numeros.topicos, 'tópico', 'tópicos'), resto: '' },
    { n: numeros.comentarios, rotulo: plural(numeros.comentarios, 'resposta', 'respostas'), resto: '' },
    { n: numeros.melhores, rotulo: plural(numeros.melhores, 'melhor', 'melhores'), resto: plural(numeros.melhores, ' resposta', ' respostas') },
  ] : []
  return (
    <div className="mx-auto max-w-3xl px-3 pb-24 pt-3 sm:px-6 sm:pt-8">
      <Link href="/comunidade" className="inline-flex min-h-10 items-center gap-1 rounded-full pl-2 pr-3.5 text-sm font-semibold text-osso-2 hover:bg-white/[.05] hover:text-osso">
        <span aria-hidden className="text-lg leading-none">‹</span> Comunidade
      </Link>
      {/* cartão de perfil de app: faixa de capa, foto sobreposta, nome e bio no centro (celular) e os números em blocos */}
      <header className="mt-2 overflow-hidden rounded-2xl border border-borda bg-chao">
        <div aria-hidden className="h-16 bg-[radial-gradient(120%_140%_at_0%_0%,rgba(255,61,85,.28),transparent_60%),radial-gradient(90%_120%_at_100%_0%,rgba(255,176,32,.14),transparent_60%)] sm:h-20" />
        <div className="-mt-11 flex flex-col items-center px-5 pb-5 text-center sm:-mt-12 sm:flex-row sm:items-end sm:gap-5 sm:text-left">
          <span className="rounded-full bg-chao p-1 shadow-lg shadow-black/50"><Avatar perfil={p} tamanho={84} /></span>
          <div className="mt-2 min-w-0 max-w-full sm:mt-0 sm:pb-1">
            <h1 className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[1.6rem] font-black leading-tight tracking-tight sm:justify-start">
              <span className="truncate">{p.usuario}</span>
              {p.papel !== 'usuario' && <span className="rounded bg-vivo/15 px-1.5 py-0.5 font-mono text-[.7rem] font-extrabold uppercase text-vivo">{p.papel === 'admin' ? 'canal' : 'moderador'}</span>}
            </h1>
            {p.bio && <p className="mt-1 text-pretty text-osso-2">{p.bio}</p>}
            <p className="mt-1 text-xs text-apagado">Sobrevivendo desde {dataCurta(p.criadoEm)}</p>
            <div className="flex justify-center sm:justify-start"><Selos selos={selosDe(numeros)} /></div>
          </div>
        </div>
        {blocos.length > 0 && (
          <dl className="grid grid-cols-3 divide-x divide-white/[.06] border-t border-white/[.06]">
            {blocos.map((b) => (
              <div key={b.rotulo} className="flex flex-col-reverse items-center px-2 py-3 text-center">
                <dt className="text-[.72rem] leading-tight text-apagado">{b.rotulo}{b.resto && <span className="sr-only">{b.resto}</span>}</dt>
                <dd className="font-mono text-xl font-extrabold tabular-nums">{b.n}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>
      <AvisoEmail usuario={p.usuario} />
      <TrilhoSecoes rotulo="Seções do perfil" className="-mx-3 mt-4 sm:-mx-6" largura="" secoes={[
        { id: 'visitas', texto: 'Visitas' }, { id: 'avaliacao', texto: 'Avaliação' }, { id: 'recados', texto: 'Recados' },
        { id: 'topicos', texto: 'Tópicos' }, { id: 'conta', texto: 'Sua conta' }, { id: 'votos', texto: 'Votos' },
      ]} />
      <VisitasPerfil usuario={p.usuario} />
      <AvaliacaoSobrevivente usuario={p.usuario} />
      <Recados usuario={p.usuario} />
      <section id="topicos" aria-labelledby="topicos-titulo" className="mt-8">
        <h2 id="topicos-titulo" className="px-1 text-lg font-extrabold">Tópicos</h2>
        <div className="mt-3 grid gap-2.5">
          {topicos.length ? topicos.map((t) => <CartaoTopico key={t.id} t={t} />) : <p className="rounded-xl border border-dashed border-white/10 p-8 text-center text-osso-2">Nenhum tópico ainda.</p>}
        </div>
      </section>
      <MinhaConta usuario={p.usuario} />
      <PreferenciaVoto usuario={p.usuario} />
    </div>
  )
}
