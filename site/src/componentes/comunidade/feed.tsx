import Link from 'next/link'
import { RankingSobreviventes } from './perfil-social'
import { FiltroBuild } from './filtro-build'
import { CATEGORIAS, type Categoria } from '@/lib/comunidade/categorias'
import { comunidade } from '@/lib/comunidade/dados'
import type { Ordem } from '@/lib/comunidade/tipos'
import { cx } from '@/lib/util'
import { Busca, Jogo, Mais } from '../icones'
import { CartaoTopico } from './cartao-topico'
import { BoasVindas } from './boas-vindas'
import { FabCriar } from './fab-criar'
import { FaixaShorts } from './faixa-shorts'
import { RolarAtivo } from './rolar-ativo'

const ORDENS: { id: Ordem; rotulo: string }[] = [
  { id: 'quente', rotulo: 'Em alta' }, { id: 'novos', rotulo: 'Novos' }, { id: 'semana', rotulo: 'Top da semana' }, { id: 'sem-resposta', rotulo: 'Sem resposta' },
]
export const lerOrdem = (o?: string): Ordem => (ORDENS.some((x) => x.id === o) ? (o as Ordem) : 'quente')
/** ?pagina=2 → 2 (1 a 40; o resto vira 1) */
export const lerPagina = (p?: string) => { const n = Number(p); return Number.isInteger(n) && n >= 1 && n <= 40 ? n : 1 }
const POR_PAGINA = 50

export async function Feed({ base, cat, ordem, q, build, pagina = 1 }: { base: string; cat?: Categoria; ordem: Ordem; q?: string; build?: string; pagina?: number }) {
  // pede 1 a mais para saber se existe a página seguinte
  const inicio = !cat && !q && !build && pagina === 1 && ordem === 'quente'
  const [lidos, numeros, shorts] = await Promise.all([
    comunidade.topicos({ ordem, categoria: cat?.slug, semShorts: !cat, q, build, limite: POR_PAGINA + 1, pular: (pagina - 1) * POR_PAGINA }),
    comunidade.contagem(),
    inicio ? comunidade.topicos({ ordem: 'novos', categoria: 'videos', limite: 8 }) : Promise.resolve([]),
  ])
  const temMais = lidos.length > POR_PAGINA
  const topicos = lidos.slice(0, POR_PAGINA)
  const url = (o: Ordem, p = 1) => `${base}?${new URLSearchParams({ ...(o !== 'quente' && { ordem: o }), ...(q && { q }), ...(build && { build }), ...(p > 1 && { pagina: String(p) }) })}`.replace(/\?$/, '')
  const novo = `/comunidade/novo${cat ? `?categoria=${cat.slug}` : ''}`
  return (
    <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-4 px-3 py-6 sm:px-6 lg:gap-6 lg:grid-cols-[13.5rem_minmax(0,1fr)_18rem] lg:py-8">
      {/* categorias: lateral no desktop, trilho no celular */}
      {/* celular: trilho de categorias preso logo abaixo do cabeçalho, como as abas de um app */}
      <nav aria-label="Categorias" className="sticky top-[calc(var(--cabecalho)+env(safe-area-inset-top))] z-30 -mx-3 -mt-6 bg-[#0e0e10]/92 py-2.5 backdrop-blur-md sm:-mx-6 lg:top-24 lg:mx-0 lg:mt-0 lg:self-start lg:bg-transparent lg:py-0 lg:backdrop-blur-none">
        <p className="hud mb-3 hidden px-3 text-apagado lg:block">Categorias</p>
        <ul id="trilho-categorias" className="trilho flex gap-1.5 overflow-x-auto px-3 sm:px-6 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:px-0">
          <li><ItemCat href="/comunidade" ativo={!cat} rotulo="Tudo" icone="moodles/Mood_Happy" cor="#efe5cf" /></li>
          <li><ItemCat href="/comunidade/tierlists" ativo={false} rotulo="Tierlists (S+ a D)" curto="Tierlists" icone="itens/Item_Axe" cor="#ffb020" /></li>
          <li><ItemCat href="/comunidade/chat" ativo={false} rotulo="Chat ao vivo" curto="Chat" icone="itens/Item_Radio" cor="#8fe04a" /></li>
          {CATEGORIAS.map((c) => <li key={c.slug}><ItemCat href={`/comunidade/c/${c.slug}`} ativo={cat?.slug === c.slug} rotulo={c.nome} curto={c.curto} icone={c.icone} cor={c.cor} /></li>)}
        </ul>
        <RolarAtivo trilho="trilho-categorias" />
      </nav>

      <div className="min-w-0 pb-20 sm:pb-0">
        {cat ? (
          // capa da categoria na cor dela; o "Criar" leva a categoria junto (no celular pelo botão flutuante)
          <header className="relative mb-5 overflow-hidden rounded-2xl border border-borda bg-chao p-4 sm:p-5" style={{ backgroundImage: `radial-gradient(120% 140% at 0% 0%, ${cat.cor}2e, transparent 60%)`, boxShadow: `inset 3px 0 0 ${cat.cor}` }}>
            <div className="flex items-center gap-3.5 sm:gap-4">
              <span className="moodle size-14 shrink-0" style={{ boxShadow: `0 0 0 1px ${cat.cor}40` }}><Jogo nome={cat.icone} tamanho={40} className="size-9" /></span>
              <div className="min-w-0 flex-1">
                <h1 className="text-[1.6rem] font-black leading-tight tracking-tight sm:text-2xl" style={{ color: cat.cor }}>{cat.nome}</h1>
                <p className="mt-0.5 text-sm text-osso-2">{cat.descricao}</p>
              </div>
            </div>
          </header>
        ) : (
          <header className="mb-4 mt-1 sm:mb-5">
            <h1 className="titulo text-[clamp(1.9rem,6vw,3.4rem)]">Comunidade</h1>
            <p className="mt-1.5 text-[.95rem] text-osso-2 sm:mt-2">A rede social do Zomboid. Pergunte, mostre, conte como morreu.</p>
            {/* celular: os números da lateral (que some em tela estreita) numa linha */}
            <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-apagado lg:hidden">
              {([[numeros.topicos, 'tópicos'], [numeros.comentarios, 'respostas'], [numeros.pessoas, 'pessoas']] as const).map(([n, r]) => <span key={r}><strong className="font-extrabold text-osso">{n}</strong> {r}</span>)}
            </p>
          </header>
        )}
        {!cat && !q && pagina === 1 && <BoasVindas />}
        {inicio && <FaixaShorts topicos={shorts} />}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <form role="search" action={base} className="flex flex-1 gap-2">
            <div className="relative flex-1">
              <label htmlFor="busca" className="sr-only">Buscar tópicos</label>
              <Busca className="pointer-events-none absolute left-3.5 top-1/2 size-[1.1rem] -translate-y-1/2 text-apagado" />
              <input id="busca" name="q" type="search" enterKeyHint="search" defaultValue={q} placeholder={cat ? `Buscar em ${cat.curto}` : 'Buscar tópicos'} className="campo !rounded-full !py-2.5 !pl-10" />
            </div>
            <FiltroBuild valor={build} />
            {ordem !== 'quente' && <input type="hidden" name="ordem" value={ordem} />}
          </form>
          <Link href={novo} className="botao botao-sangue hidden shrink-0 sm:inline-flex"><Mais /> Criar tópico</Link>
        </div>

        <nav aria-label="Ordenar" className="trilho -mx-3 mt-4 flex gap-1 overflow-x-auto border-b border-white/[.07] px-3 sm:mx-0 sm:px-0">
          {ORDENS.map((o) => (
            <Link key={o.id} href={url(o.id)} aria-current={ordem === o.id ? 'page' : undefined} scroll={false}
              className={cx('relative flex min-h-11 shrink-0 items-end px-3.5 pb-3 pt-2 text-sm font-bold transition-colors', ordem === o.id ? 'text-osso after:absolute after:inset-x-2 after:bottom-[-1px] after:h-0.5 after:rounded-full after:bg-sangue' : 'text-apagado hover:text-osso-2')}>
              {o.rotulo}
            </Link>
          ))}
        </nav>

        {q && <p className="mt-4 text-sm text-osso-2">{topicos.length}{temMais && '+'} {topicos.length === 1 ? 'resultado' : 'resultados'} para <strong className="text-osso">“{q}”</strong> · <Link href={base} className="text-alerta hover:underline">limpar</Link></p>}

        <h2 className="sr-only">Tópicos</h2>
        <div className="mt-4 grid gap-2.5">
          {topicos.map((t) => <CartaoTopico key={t.id} t={t} />)}
          {!topicos.length && (
            <div className="rounded-2xl border border-dashed border-white/10 px-6 py-10 text-center sm:py-14">
              <Jogo nome="moodles/Mood_Bored" tamanho={56} className="mx-auto size-14 opacity-80" />
              <p className="mt-4 font-bold">{q ? 'Nada encontrado. Tente outra palavra.' : inicio && shorts.length ? 'Ninguém abriu tópico ainda. Comente um Short acima ou abra o primeiro.' : cat ? `Nada em ${cat.curto} ainda. Abra o primeiro tópico.` : 'Nenhum sobrevivente postou aqui ainda. Seja o primeiro.'}</p>
              {(q || build) ? <Link href={base} className="botao botao-contorno mt-5">Limpar busca</Link>
                : cat?.slug !== 'videos' && <Link href={novo} className="botao botao-contorno mt-5">{cat ? `Criar em ${cat.curto}` : 'Criar tópico'}</Link>}
            </div>
          )}
        </div>
        {(temMais || pagina > 1) && (
          <nav aria-label="Páginas" className="mt-5 flex items-center justify-between gap-3">
            {pagina > 1 ? <Link href={url(ordem, pagina - 1)} className="botao botao-fantasma !min-h-11 text-sm">← Mais recentes</Link> : <span />}
            <span className="font-mono text-xs text-apagado">pág. {pagina}</span>
            {temMais ? <Link href={url(ordem, pagina + 1)} className="botao botao-contorno !min-h-11 text-sm">Carregar mais →</Link> : <span />}
          </nav>
        )}
        {/* celular: criar tópico sempre ao alcance do polegar; encolhe ao rolar para baixo */}
        {cat?.slug !== 'videos' && <FabCriar href={novo} />}
      </div>

      <aside className="hidden space-y-4 lg:block lg:sticky lg:top-24 lg:self-start">
        <div className="cartao overflow-hidden">
          <div className="relative h-20 bg-[linear-gradient(135deg,#2a0f15,#111)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/jogo/logo-emblema-256.webp" alt="" width={64} height={64} className="absolute -bottom-6 left-4 size-16 rounded-full ring-4 ring-chao" loading="lazy" />
          </div>
          <div className="p-4 pt-8">
            <p className="font-extrabold">Comunidade Manual Zomboid</p>
            <p className="mt-1 text-sm leading-relaxed text-osso-2">Conteúdo dos usuários: <span className="text-alerta">não verificado pelo canal</span>. Os fatos conferidos estão nos <Link href="/guias" className="underline hover:text-osso">Guias</Link>.</p>
            <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[.07] pt-4 text-center">
              {[[numeros.topicos, 'tópicos'], [numeros.comentarios, 'respostas'], [numeros.pessoas, 'pessoas']].map(([n, r]) => (
                <div key={r}><dt className="sr-only">{r}</dt><dd><span className="block font-mono text-lg font-extrabold">{n}</span><span className="text-[.7rem] text-apagado">{r}</span></dd></div>
              ))}
            </dl>
            <Link href="/comunidade/novo" className="botao botao-sangue mt-4 w-full">Criar tópico</Link>
          </div>
        </div>
        <RankingSobreviventes />
        <div className="cartao p-4">
          <p className="hud text-osso-2">Regras em 4 linhas</p>
          <ol className="mt-3 space-y-2 text-sm text-osso-2">
            {['Respeito. Zoeira sim, ofensa não.', 'Escolha a categoria certa.', 'Print vale mais que mil palavras.', 'Resolveu? Marque a melhor resposta.'].map((r, i) => <li key={r} className="flex gap-2"><span className="font-mono font-extrabold text-sangue">{i + 1}.</span>{r}</li>)}
          </ol>
          <Link href="/comunidade/regras" className="mt-3 inline-block text-sm font-bold text-alerta hover:underline">Regras completas →</Link>
        </div>
      </aside>
    </div>
  )
}

function ItemCat({ href, ativo, rotulo, curto, icone, cor }: { href: string; ativo: boolean; rotulo: string; curto?: string; icone: string; cor: string }) {
  return (
    <Link href={href} aria-current={ativo ? 'page' : undefined}
      className={cx('flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-2.5 py-1 text-sm font-semibold transition-colors active:scale-95 lg:min-h-0 lg:gap-2.5 lg:rounded-lg lg:border-transparent lg:px-3 lg:py-2 lg:active:scale-100',
        ativo ? 'border-transparent bg-osso text-noite lg:bg-white/[.08] lg:text-osso' : 'border-white/10 bg-white/[.03] text-osso-2 hover:bg-white/[.04] hover:text-osso')}>
      <span className="grid size-6 place-items-center rounded-md" style={{ background: `${cor}1f` }}><Jogo nome={icone} tamanho={16} className="size-4" /></span>
      <span className="lg:hidden">{curto ?? rotulo}</span><span className="hidden lg:inline">{rotulo}</span>
    </Link>
  )
}
