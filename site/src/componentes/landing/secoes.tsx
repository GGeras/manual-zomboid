import Link from 'next/link'
import { discord, youtube } from '@/config/publico'
import { CATEGORIAS } from '@/lib/comunidade/categorias'
import type { Topico } from '@/lib/comunidade/tipos'
import type { Guia } from '@/lib/conteudo'
import type { DiscordWidget, Noticia } from '@/lib/externos'
import { dataCurta } from '@/lib/util'
import { CartaoTopico } from '../comunidade/cartao-topico'
import { Discord, Jogo, Mais, Relogio } from '../icones'
import { Objeto3D } from '../objetos3d/objeto3d'
import { IDENTIDADE, type Caminho } from '../objetos3d/identidade'
import { ShortsTrilho, TemasGrade, type ShortCartao, type TemaCartao } from './shorts-temas'

/** Cabeçalho de módulo, como numa tela de app: ícone 3D do caminho (o mesmo da abertura), título curto, uma linha de apoio e
 *  "Ver tudo" à direita. Nada de número de seção, título gigante ou animação de entrada: a tela inicial é um app, não um site. */
export function Modulo({ id, titulo, linha, objeto, href, rotuloHref = 'Ver tudo', externo, children, className }: {
  id: string; titulo: string; linha?: React.ReactNode; objeto?: Caminho; href?: string; rotuloHref?: string; externo?: boolean; children: React.ReactNode; className?: string
}) {
  const o = objeto && IDENTIDADE[objeto]
  const link = 'toque ml-auto inline-flex min-h-11 shrink-0 items-center gap-0.5 rounded-full px-3 text-[.82rem] font-bold text-osso-2 hover:bg-white/[.06] hover:text-osso'
  return (
    <section aria-labelledby={id} className={`modulo ${className ?? ''}`}>
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 sm:px-6">
        {o && <span className="modulo-icone" style={{ ['--cor' as string]: o.cor }}><Objeto3D nome={o.obj} cor={o.cor} icone={o.icone} className="size-full" /></span>}
        <div className="min-w-0">
          <h2 id={id} className="truncate text-[1.12rem] font-extrabold leading-tight tracking-tight sm:text-xl">{titulo}</h2>
          {linha && <p className="mt-0.5 truncate text-[.8rem] text-apagado">{linha}</p>}
        </div>
        {href && (externo || /^https?:/.test(href)
          ? <a href={href} target="_blank" rel="noopener" className={link}>{rotuloHref} <Chevron /></a>
          : <Link href={href} className={link}>{rotuloHref} <Chevron /></Link>)}
      </div>
      {children}
    </section>
  )
}
const Chevron = () => <svg viewBox="0 0 24 24" aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round"><path d="m9 6 6 6-6 6" /></svg>

/** faixa de cartões: no celular rola de lado com encaixe (como as prateleiras de um app); na tela larga vira grade */
export const FAIXA = 'faixa mt-3 flex gap-3 overflow-x-auto px-4 pb-1 sm:px-6 md:mx-auto md:grid md:max-w-7xl md:overflow-visible'
export const NA_FAIXA = 'w-[84%] shrink-0 sm:w-[22rem] md:w-auto'

// ---------- Shorts recentes: capa do vídeo -> folha com o resumo conferido ----------
export function Shorts({ lista, fonte }: { lista: ShortCartao[]; fonte: 'youtube' | 'repo' }) {
  return (
    <Modulo objeto="shorts" id="shorts" titulo="Shorts" linha="60 segundos, uma lição. Toque para o resumo." href={youtube.canalUrl ?? undefined} rotuloHref="Canal">
      <ShortsTrilho lista={lista} canalUrl={youtube.canalUrl} />
      {fonte === 'repo' && <p className="mx-auto mt-2 max-w-7xl px-4 text-xs text-apagado sm:px-6">Os players entram assim que o canal for ligado ao site.</p>}
    </Modulo>
  )
}

// ---------- O que você aprende: cada tema abre dicas diretas + os vídeos do tema ----------
export function Temas({ temas }: { temas: TemaCartao[] }) {
  return (
    <Modulo objeto="temas" id="temas-titulo" titulo="Tudo que te mata" linha={`${temas.length} temas, com dicas conferidas`}>
      <TemasGrade temas={temas} />
    </Modulo>
  )
}

// ---------- Em alta na Comunidade ----------
export function EmAlta({ topicos, numeros }: { topicos: Topico[]; numeros: { topicos: number; comentarios: number; pessoas: number } }) {
  return (
    <Modulo objeto="comunidade" id="alta-titulo" titulo="Em alta na Comunidade" linha={`${numeros.topicos} tópicos · ${numeros.comentarios} respostas · ${numeros.pessoas} sobreviventes`} href="/comunidade">
      <ul className="faixa mt-3 flex gap-1.5 overflow-x-auto px-4 sm:px-6 md:mx-auto md:max-w-7xl md:flex-wrap" aria-label="Categorias">
        {CATEGORIAS.map((c) => (
          <li key={c.slug} className="shrink-0"><Link href={`/comunidade/c/${c.slug}`} className="toque inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-bold pointer-coarse:min-h-10" style={{ borderColor: `${c.cor}40`, color: c.cor }}><Jogo nome={c.icone} tamanho={14} className="size-3.5" />{c.curto}</Link></li>
        ))}
      </ul>
      <ol className="mx-auto mt-3 grid max-w-7xl gap-2 px-4 sm:px-6 lg:grid-cols-2">
        {topicos.map((t) => <li key={t.id}><CartaoTopico t={t} compacto /></li>)}
        {topicos.length === 0 && <li className="rounded-2xl border border-dashed border-white/10 px-6 py-10 text-center font-bold">Nenhum sobrevivente postou aqui ainda. Seja o primeiro.</li>}
      </ol>
      <div className="mx-auto mt-3 flex max-w-7xl gap-2 px-4 sm:px-6">
        <Link href="/comunidade/novo" className="toque botao botao-sangue flex-1 sm:flex-none"><Mais /> Criar tópico</Link>
        <Link href="/comunidade" className="toque botao botao-contorno flex-1 sm:flex-none">Abrir o feed</Link>
      </div>
    </Modulo>
  )
}

// ---------- Guias ----------
export function Guias({ guias }: { guias: Guia[] }) {
  return (
    <Modulo objeto="guias" id="guias-titulo" titulo="Guias" linha="O vídeo, por inteiro, com a fonte de cada dado" href="/guias">
      <ul className={`${FAIXA} md:grid-cols-3`}>
        {guias.slice(0, 3).map((g) => <li key={g.slug} className={NA_FAIXA}><CartaoGuia g={g} /></li>)}
      </ul>
    </Modulo>
  )
}

export function CartaoGuia({ g }: { g: Guia }) {
  return (
    <Link href={`/guias/${g.slug}`} className="toque group relative flex h-full flex-col overflow-hidden rounded-2xl border border-borda bg-chao p-5 transition-colors hover:border-white/20 sm:p-6">
      <div aria-hidden className="absolute -right-10 -top-10 size-40 rounded-full bg-alerta/[.07] blur-2xl transition-opacity group-hover:opacity-100" />
      <div className="flex items-center gap-3">
        {g.moodle && <span className="moodle size-12"><Jogo nome={`moodles/${g.moodle}`} tamanho={40} className="size-9" /></span>}
        {g.icone && <span className="moodle size-12"><Jogo nome={`itens/${g.icone}`} tamanho={32} className="size-8" /></span>}
      </div>
      <h3 className="mt-5 text-lg sm:text-xl font-extrabold leading-tight tracking-tight text-pretty">{g.titulo}</h3>
      <p className="mt-2 text-sm leading-relaxed text-osso-2">{g.resumo}</p>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-6 text-xs text-apagado">
        <span className="chip h-5 border-vivo/40 text-[.6rem] text-vivo">{g.build}</span>
        <span className="chip h-5 border-white/15 text-[.6rem] text-osso-2">{g.fatos.length} fatos</span>
        <span className="ml-auto inline-flex items-center gap-1"><Relogio className="size-3.5" />{g.minutos} min</span>
      </div>
    </Link>
  )
}

// ---------- Discord ----------
// Rascunho até o Jose escrever o #regras do servidor (configuracao.md §6.1); depois, copiar o resumo de lá.
const REGRAS_RESUMO = ['Respeito acima de tudo: zoeira sim, ofensa não.', 'Nada de spam. Divulgação só no canal certo.', 'Conteúdo adulto ou ilegal: banimento direto.', 'Dúvida do jogo? Pergunte sem medo. Todo mundo morreu no dia 1.']
const ATALHOS = [{ c: 'jogarJunto', nome: 'jogar-junto' }, { c: 'dicas', nome: 'dicas-e-truques' }, { c: 'bases', nome: 'bases' }, { c: 'regras', nome: 'regras' }] as const
export function DiscordSecao({ widget }: { widget: DiscordWidget | null }) {
  const canais = ATALHOS.filter((x) => discord.canal(x.c))
  return (
    <Modulo objeto="discord" id="discord" titulo="Discord" linha={widget ? <><span className="mr-1 inline-block size-2 rounded-full bg-vivo align-middle shadow-[0_0_8px] shadow-vivo" />{widget.online.toLocaleString('pt-BR')} online agora</> : 'Ninguém sobrevive sozinho'}>
      <div className="mx-auto mt-3 max-w-7xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-2xl border border-[#5865F2]/25 bg-[linear-gradient(135deg,#141733_0%,#0e0f1a_60%,#0b0b0e_100%)]">
          <div className="flex flex-wrap items-center gap-3 p-4 sm:p-5">
            <p className="min-w-0 flex-1 basis-56 text-[.93rem] leading-snug text-osso-2">Ache grupo para o multiplayer, mostre sua base e receba os vídeos novos primeiro.</p>
            {discord.convite
              ? <a href={discord.convite} target="_blank" rel="noopener" className="toque botao w-full bg-[#5865F2] text-white hover:bg-[#6a76f6] sm:w-auto"><Discord /> Entrar no Discord</a>
              : <span className="botao w-full cursor-default border border-dashed border-[#5865F2]/50 text-[#aab1ff] sm:w-auto"><Discord /> Convite chegando</span>}
          </div>
          {canais.length > 0 && (
            <ul className="faixa flex gap-2 overflow-x-auto border-t border-white/[.06] px-4 py-3 sm:px-5" aria-label="Ir direto para um canal">
              {canais.map((x) => (
                <li key={x.c} className="shrink-0"><a href={discord.canal(x.c)!} target="_blank" rel="noopener" className="toque inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#5865F2]/35 bg-black/25 px-3 text-sm font-semibold text-[#c3c8ff] hover:border-[#8b95ff] hover:text-white"><span className="font-mono text-[#8b95ff]">#</span>{x.nome}</a></li>
              ))}
            </ul>
          )}
          <details className="group border-t border-white/[.06]">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 text-sm font-bold text-osso-2 sm:px-5 [&::-webkit-details-marker]:hidden">#regras, em resumo<span aria-hidden className="transition-transform group-open:rotate-90"><Chevron /></span></summary>
            <ol className="space-y-2.5 px-4 pb-4 sm:px-5">
              {REGRAS_RESUMO.map((r, i) => (
                <li key={r} className="flex gap-3 text-[.9rem] leading-snug text-osso-2"><span className="font-mono text-sm font-extrabold text-[#8b95ff]">{String(i + 1).padStart(2, '0')}</span>{r}</li>
              ))}
            </ol>
          </details>
        </div>
      </div>
    </Modulo>
  )
}

// ---------- Atualizações do Zomboid ----------
export function Atualizacoes({ noticias }: { noticias: Noticia[] }) {
  return (
    <Modulo objeto="atualizacoes" id="atual-titulo" titulo="O que mudou no jogo" linha="Atualizações do Zomboid, em português">
      {noticias.length ? (
        <ul className={`${FAIXA} md:grid-cols-3`}>
          {noticias.map((n) => (
            <li key={n.url} className={NA_FAIXA}>
              <a href={n.url} rel="noopener" target="_blank" className="toque cartao flex h-full flex-col p-4 sm:p-5">
                <span className="flex items-center gap-2">{n.build && <span className="chip h-5 border-vivo/40 text-[.6rem] text-vivo">{n.build}</span>}<span className="text-xs text-apagado">{dataCurta(n.data)}</span></span>
                <span className="mt-3 block text-base font-extrabold leading-tight">{n.titulo}</span>
                <span className="mt-1.5 line-clamp-3 block text-sm leading-relaxed text-osso-2">{n.resumo}</span>
                <span className="mt-auto pt-4 text-sm font-bold text-alerta">Fonte oficial ↗</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mx-auto mt-3 max-w-7xl px-4 sm:px-6">
          <p className="rounded-2xl border border-dashed border-white/10 px-4 py-4 text-sm leading-relaxed text-osso-2"><b className="text-osso">Rádio em silêncio.</b> Quando sair atualização, o resumo aparece aqui, com o build e o link da fonte oficial.</p>
        </div>
      )}
    </Modulo>
  )
}
