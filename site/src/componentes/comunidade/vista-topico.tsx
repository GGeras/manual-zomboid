import Link from 'next/link'
import { categoria as cat } from '@/lib/comunidade/categorias'
import type { arvore } from '@/lib/comunidade/quente'
import type { Topico } from '@/lib/comunidade/tipos'
import { episodio } from '@/lib/repo'
import { Avatar } from '../avatar'
import { TagsAutor } from './tags-autor'
import { Check, Pino } from '../icones'
import { Markdown } from '../markdown'
import { ChipCategoria, Etiquetas } from './cartao-topico'
import { Conversa } from './conversa'
import { Galeria } from './galeria'
import { Brabo, CompartilharBotao, Denunciar, Tempo } from './pecas'
import { AcoesTopico } from './acoes'
import { ResponderFlutuante } from './responder-flutuante'

/** Página do tópico (pura, renderizada no servidor). */
export function VistaTopico({ t, comentarios }: { t: Topico; comentarios: ReturnType<typeof arvore> }) {
  const c = cat(t.categoria)
  const ep = episodio(t.episodio)?.status === 'publicado' ? episodio(t.episodio) : undefined // só liga a vídeo que está no ar
  const novo = t.canal ? `/comunidade/novo?categoria=duvida${t.episodio ? `&episodio=${t.episodio}` : ''}` : `/comunidade/novo?categoria=${t.categoria}`
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-6 px-3 pb-28 pt-3 sm:px-6 sm:pt-5 lg:grid-cols-[minmax(0,1fr)_18rem] lg:pt-8">
      <div className="min-w-0">
        {/* celular: um "voltar" só, para a categoria; tela larga: a trilha inteira */}
        <Link href={c ? `/comunidade/c/${c.slug}` : '/comunidade'} className="mb-2 inline-flex min-h-10 items-center gap-1 rounded-full pl-2 pr-3.5 text-sm font-semibold text-osso-2 hover:bg-white/[.05] hover:text-osso sm:hidden">
          <span aria-hidden className="text-lg leading-none">‹</span> {c?.nome ?? 'Comunidade'}
        </Link>
        <nav aria-label="Trilha" className="mb-4 hidden items-center gap-2 text-sm text-apagado sm:flex">
          <Link href="/comunidade" className="hover:text-osso">Comunidade</Link><span aria-hidden>/</span>
          {c && <Link href={`/comunidade/c/${c.slug}`} className="hover:text-osso">{c.nome}</Link>}
        </nav>
        <article className="rounded-2xl border border-borda bg-chao p-4 sm:p-6" aria-labelledby="titulo-topico">
          <header>
            {/* autor como em app: foto, nome e selos numa linha, quando e categoria embaixo */}
            <div className="flex items-center gap-3">
              <Link href={`/comunidade/u/${t.autor.usuario}`} aria-label={`Perfil de ${t.autor.usuario}`} className="shrink-0"><Avatar perfil={t.autor} tamanho={40} /></Link>
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <Link href={`/comunidade/u/${t.autor.usuario}`} className="truncate font-bold text-osso hover:underline">{t.autor.usuario}</Link>
                  <TagsAutor usuario={t.autor.usuario} n={t.autor.pioneiro} />
                  {t.autor.papel !== 'usuario' && <span className="rounded bg-vivo/15 px-1 font-mono text-[.7rem] font-extrabold uppercase text-vivo">{t.autor.papel === 'admin' ? 'canal' : 'mod'}</span>}
                </p>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[.8rem] text-apagado">
                  <Tempo iso={t.criadoEm} />{t.editadoEm && <span className="italic">(editado)</span>}
                  <span aria-hidden>·</span><ChipCategoria slug={t.categoria} />
                  {t.fixado && <span className="inline-flex items-center gap-1 font-mono text-[.7rem] font-extrabold uppercase text-alerta"><Pino className="size-3.5" />Fixado</span>}
                </p>
              </div>
            </div>
            <h1 id="titulo-topico" className="mt-4 text-[1.45rem] font-extrabold leading-tight tracking-tight text-pretty sm:text-[1.9rem]">{t.titulo}</h1>
            <div className="mt-3"><Etiquetas t={t} /></div>
          </header>
          {t.corpo && <Markdown texto={t.corpo} className="mt-4" />}
          {t.imagens.length > 0 && <Galeria imagens={t.imagens} />}
          {ep && (
            <Link href={ep.youtube ? `https://www.youtube.com/shorts/${ep.youtube}` : '/#shorts'} className="mt-5 flex items-center gap-3 rounded-xl border border-sangue/25 bg-sangue/[.05] p-3 hover:border-sangue/50">
              <span className="chip border-sangue text-sangue">EP {ep.nn}</span><span className="text-sm font-semibold">{ep.titulo ?? ep.tema}</span>
            </Link>
          )}
          <footer id="acoes-topico" className="mt-5 flex flex-wrap items-center gap-1 border-t border-white/[.06] pt-3">
            <Brabo alvo={`t:${t.id}`} votos={t.votos} />
            <a href="#responder" className="inline-flex h-11 items-center rounded-full px-3 text-xs font-bold sm:h-8 text-osso-2 hover:bg-white/[.06] hover:text-osso">Responder</a>
            <CompartilharBotao caminho={`/comunidade/t/${t.id}`} titulo={t.titulo} />
            <span className="ml-auto flex items-center gap-0.5"><AcoesTopico t={t} />{!t.canal && <Denunciar alvo={`t:${t.id}`} />}</span>
          </footer>
        </article>
        {!t.canal && <p className="mt-2 px-1 text-xs text-apagado">Conteúdo da comunidade, não verificado pelo canal. Fatos conferidos: <Link href="/guias" className="underline hover:text-osso-2">Guias</Link>.</p>}
        {/* a conversa não usa o texto nem as imagens do tópico: não manda de novo no pacote da página */}
        <Conversa topico={{ ...t, corpo: '', imagens: [] }} servidor={comentarios} />
        {/* celular: o cartão da lateral (que some em tela estreita) vai para o fim */}
        <div className="mt-8 rounded-2xl border border-borda bg-chao p-4 lg:hidden">
          <p className="hud text-osso-2">Sobre {c?.nome ?? 'a categoria'}</p>
          {c?.descricao && <p className="mt-1.5 text-sm text-osso-2">{c.descricao}</p>}
          <Link href={novo} className="botao botao-contorno mt-3 w-full">{t.canal ? 'Perguntar sobre o Short' : 'Criar tópico'}</Link>
        </div>
        {!t.travado && <ResponderFlutuante rodape="acoes-topico" />}
      </div>
      <aside className="hidden lg:block">
        <div className="cartao sticky top-24 p-4">
          <p className="hud text-osso-2">Sobre {c?.nome ?? 'a categoria'}</p>
          <p className="mt-2 text-sm text-osso-2">{c?.descricao}</p>
          <Link href={novo} className="botao botao-sangue mt-4 w-full">{t.canal ? "Perguntar sobre o Short" : "Criar tópico"}</Link>
          {t.categoria === 'duvida' && <p className="mt-4 flex gap-2 text-xs text-apagado"><Check className="size-4 shrink-0 text-vivo" />Em Dúvida, quem perguntou marca a melhor resposta. Ela sobe para o topo.</p>}
        </div>
      </aside>
    </div>
  )
}
