/**
 * Roteiros 3D (Central → Sandbox → Roteiros): cada história é uma sequência de mapas (takes) na ordem do vídeo.
 * Take = cópia de um cenário salvo (ou em branco): o cenário de origem nunca muda. Pronto = o Claude baixa o pacote
 * (`python plataforma/scripts/sandbox_roteiro.py <id>`) e implementa roteiro, animações e sons em cima dos mapas.
 */
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import { AbasSandbox } from '../sandbox/abas'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../auth'
import { Carregando, Erro } from '../componentes/ui'
import {
  ETAPAS_ROTEIRO, abrirRoteiro, adicionarTake, apagarRoteiro, briefing, comandoPacote, criarRoteiro, listarCenarios, listarRoteiros, mover,
  mudarRoteiro, mudarTake, nomeStatus, proximoPasso, numeroTake, pacote, pastaDoRoteiro, removerTake, renumerar, temRoteiros,
  type CenarioBase, type Fonte, type RoteiroComTakes, type StatusRoteiro, type Take,
} from '../sandbox/roteiros'

const COR: Record<StatusRoteiro, string> = { rascunho: 'var(--color-alerta)', pronto: 'var(--color-osso)', producao: 'var(--color-sangue)', feito: 'var(--color-vivo)' }
const primario = 'rounded-md bg-osso px-4 py-2 text-sm font-semibold text-noite hover:bg-osso-2 disabled:cursor-default disabled:opacity-50'
const secundario = 'rounded-md border border-borda px-3 py-1.5 text-sm hover:border-osso-2 disabled:cursor-default disabled:opacity-40'
const campo = 'w-full rounded-md border border-borda bg-noite px-3 py-2 text-sm placeholder:text-apagado focus:border-osso-2 focus:outline-none'
const quando = (iso: string) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })

function useBase() {
  const banco = useQuery({ queryKey: ['roteiros-banco'], queryFn: temRoteiros, staleTime: Infinity })
  const cenarios = useQuery({ queryKey: ['sandbox-cenarios'], queryFn: listarCenarios, enabled: banco.data === true })
  const nomes = useMemo(() => {
    const m = new Map<string, string>()
    for (const c of cenarios.data ?? []) m.set(c.id, c.nome)
    return m
  }, [cenarios.data])
  return { banco, cenarios, nomeDe: (id: string) => nomes.get(id) }
}

/** Faz a ação, atualiza as listas e mostra o erro (se houver). */
function useAcao() {
  const qc = useQueryClient()
  const [ocupado, setOcupado] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  async function fazer(f: () => Promise<unknown>) {
    setOcupado(true); setErro(null)
    try {
      await f()
      await Promise.all(['roteiro', 'roteiros', 'sandbox-cenarios'].map((k) => qc.invalidateQueries({ queryKey: [k] })))
      return true
    } catch (e) { setErro((e as Error).message); return false } finally { setOcupado(false) }
  }
  return { fazer, ocupado, erro, limpar: () => setErro(null) }
}

export function Roteiros() {
  const { id } = useParams()
  const { banco } = useBase()
  if (banco.isLoading) return <Carregando />
  if (banco.data === false) {
    return (
      <div className="mx-auto max-w-2xl space-y-3 py-8">
        <h1 className="titulo text-2xl">Roteiros 3D</h1>
        <p role="alert" className="rounded-md border border-alerta/50 bg-alerta/10 px-4 py-3 text-sm">
          Falta criar as tabelas no banco: aplicar <code>plataforma/supabase/migrations/20261213120000_sandbox_roteiros.sql</code> no projeto da Central.
        </p>
        <Link to="/sandbox" className="text-sm underline">Voltar ao editor</Link>
      </div>
    )
  }
  return id ? <Detalhe id={id} /> : <Lista />
}

// ======================================================================= lista

function Lista() {
  const { cenarios } = useBase()
  const roteiros = useQuery({ queryKey: ['roteiros'], queryFn: listarRoteiros })
  const [url, setUrl] = useSearchParams()
  // ?novo=<cenário> (vem do editor: "Novo roteiro com este mapa") abre o diálogo já com o mapa escolhido
  const [novo, setNovo] = useState<{ base?: string } | null>(() => (url.has('novo') ? { base: url.get('novo') || undefined } : null))
  useEffect(() => { if (url.has('novo')) setUrl((u) => { u.delete('novo'); return u }, { replace: true }) }, [])   // eslint-disable-line react-hooks/exhaustive-deps
  const todos = roteiros.data ?? []
  const base = (cenarios.data ?? []).filter((c) => !c.roteiro_id)
  const grupos: { id: string; titulo: string; dica: string; lista: RoteiroComTakes[]; fechado?: boolean }[] = [
    { id: 'montando', titulo: 'Montando os mapas', dica: 'Com vocês: ideia, takes e o que acontece em cada um.', lista: todos.filter((r) => r.status === 'rascunho') },
    { id: 'claude', titulo: 'Com o Claude', dica: 'Prontos para o Claude ou em produção.', lista: todos.filter((r) => r.status === 'pronto' || r.status === 'producao') },
    { id: 'feito', titulo: 'Feitos', dica: 'Vídeo montado; os mapas ficam como registro.', lista: todos.filter((r) => r.status === 'feito'), fechado: true },
  ]

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">
      <header className="space-y-4 border-b border-borda pb-4">
        <AbasSandbox />
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h1 className="titulo text-3xl">Roteiros 3D</h1>
            <p className="mt-1 text-sm text-osso-2">
              Cada história é uma fila de mapas: o <b className="text-osso">take 1</b> abre o vídeo, o <b className="text-osso">take 2</b> vem depois…
              Cada take é uma <b className="text-osso">cópia</b>: o cenário original não muda.
            </p>
          </div>
          <button className={primario} onClick={() => setNovo({})}>+ Nova história</button>
        </div>
        <ComoFunciona aberto={!todos.length} />
      </header>

      {roteiros.isLoading ? <Carregando /> : roteiros.error ? <Erro erro={roteiros.error} /> : !todos.length ? (
        <div className="rounded-lg border border-dashed border-borda px-6 py-10 text-center">
          <p className="titulo text-xl">Nenhuma história ainda</p>
          <p className="mt-1 text-sm text-osso-2">Comece por um cenário salvo (abaixo) ou em branco.</p>
          <button className={`${primario} mt-4`} onClick={() => setNovo({})}>Começar a primeira história</button>
        </div>
      ) : grupos.map((g) => !g.lista.length ? null : (
        <details key={g.id} open={!g.fechado} className="group/g">
          <summary className="mb-3 flex cursor-pointer list-none items-baseline gap-3 border-b border-borda pb-2">
            <span className="text-apagado transition group-open/g:rotate-90" aria-hidden>▸</span>
            <h2 className="titulo text-lg">{g.titulo} <span className="text-apagado">({g.lista.length})</span></h2>
            <span className="hidden text-xs text-apagado sm:inline">{g.dica}</span>
          </summary>
          <ul className="space-y-3">{g.lista.map((r) => <LinhaRoteiro key={r.id} r={r} />)}</ul>
        </details>
      ))}

      <section aria-labelledby="t-base" className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-borda pb-2">
          <h2 id="t-base" className="titulo text-lg">Começar a partir de um cenário</h2>
          <Link to="/sandbox" className="text-xs text-osso-2 underline hover:text-osso">Montar um cenário novo no editor</Link>
        </div>
        {cenarios.isLoading ? <Carregando /> : !base.length ? (
          <p className="text-sm text-apagado">Nenhum cenário salvo ainda.</p>
        ) : (
          <ul className="flex gap-3 overflow-x-auto pb-2">
            {base.map((c) => (
              <li key={c.id} className="w-48 shrink-0 overflow-hidden rounded-lg border border-borda bg-chao">
                <Foto src={c.miniatura} alt="" />
                <div className="space-y-2 p-2">
                  <p className="truncate text-sm font-semibold" title={c.nome}>{c.nome}</p>
                  <div className="flex gap-1">
                    <button className={`${secundario} flex-1 px-2 py-1 text-xs`} onClick={() => setNovo({ base: c.id })} aria-label={`Nova história com ${c.nome}`} title="Nova história com uma cópia deste cenário como take 1">+ História</button>
                    <Link to={`/sandbox?cena=${c.id}`} className={`${secundario} px-2 py-1 text-xs`} aria-label={`Editar o cenário original ${c.nome}`} title="Editar o original (muda o cenário base)">Editar</Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {novo && <NovoRoteiro base={novo.base} cenarios={cenarios.data ?? []} onFechar={() => setNovo(null)} />}
    </div>
  )
}

function ComoFunciona({ aberto }: { aberto: boolean }) {
  const passos = [
    ['Ideia', 'título e resumo da história'],
    ['Mapas em ordem', 'take 1, 2…: cópia de um cenário ou do take anterior'],
    ['O que acontece', 'ação, falas e sons de cada take'],
    ['Pronto para o Claude', 'ele implementa em cima dos mapas'],
  ]
  return (
    <details open={aberto} className="rounded-lg border border-borda bg-chao/60 px-3 py-2">
      <summary className="cursor-pointer text-xs font-semibold text-osso-2 hover:text-osso">Como funciona</summary>
      <ol className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs" aria-label="Como funciona">
        {passos.map(([t, d], i) => (
          <li key={t} className="flex items-center gap-2">
            {i > 0 && <span className="text-apagado" aria-hidden>→</span>}
            <span className="grid size-5 place-items-center rounded-full border border-osso-2/50 text-[11px]" aria-hidden>{i + 1}</span>
            <span><b>{t}</b> <span className="text-apagado">— {d}</span></span>
          </li>
        ))}
      </ol>
    </details>
  )
}

/** Barra de 4 etapas: onde a história está. */
function Progresso({ s }: { s: StatusRoteiro }) {
  const n = ETAPAS_ROTEIRO.findIndex((e) => e.id === s)
  return (
    <span className="flex items-center gap-2" aria-label={`Etapa ${n + 1} de 4: ${nomeStatus(s)}`}>
      <span className="flex w-20 gap-[3px]" aria-hidden>
        {ETAPAS_ROTEIRO.map((e, i) => <span key={e.id} className="h-1 flex-1 rounded-full" style={{ background: i <= n ? COR[s] : 'var(--color-borda)' }} />)}
      </span>
      <span className="hud whitespace-nowrap text-osso-2">{nomeStatus(s)}</span>
    </span>
  )
}

function LinhaRoteiro({ r }: { r: RoteiroComTakes }) {
  const ir = useNavigate()
  const passo = proximoPasso(r)
  const abrir = `/sandbox/roteiros/${r.id}`
  const MAX = 6
  return (
    <li className="grid gap-4 rounded-lg border border-borda bg-chao p-3 hover:border-osso-2/60 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto] md:items-center">
      <div className="min-w-0 space-y-1.5">
        <Link to={abrir} className="block truncate text-base font-semibold hover:underline">{r.titulo}</Link>
        <Progresso s={r.status} />
        {r.ideia && <p className="line-clamp-2 text-xs text-apagado">{r.ideia}</p>}
      </div>
      {/* a fila de takes, na ordem do vídeo */}
      <ol className="flex min-w-0 items-center gap-1 overflow-x-auto pb-1" aria-label={`${r.takes.length} take(s), na ordem`}>
        {r.takes.slice(0, MAX).map((t, i) => (
          <li key={t.id} className="flex shrink-0 items-center gap-1">
            {i > 0 && <span className="text-apagado" aria-hidden>›</span>}
            <Link to={`/sandbox?cena=${t.id}`} className="relative block w-24 overflow-hidden rounded border border-borda hover:border-osso" title={`Take ${i + 1}: ${t.nome} — abrir no editor`} aria-label={`Abrir take ${i + 1}, ${t.nome}, no editor`}>
              <Foto src={t.miniatura} alt="" />
              <span className="hud absolute left-0.5 top-0.5 rounded bg-noite/85 px-1 text-osso">{i + 1}</span>
              {!t.nota?.trim() && <span className="absolute right-0.5 top-0.5 size-2 rounded-full bg-alerta" title="Sem “o que acontece”" />}
            </Link>
          </li>
        ))}
        {r.takes.length > MAX && <li className="hud shrink-0 px-1 text-apagado">+{r.takes.length - MAX}</li>}
        <li className="flex shrink-0 items-center gap-1">
          {r.takes.length > 0 && <span className="text-apagado" aria-hidden>›</span>}
          <Link to={`${abrir}?take=novo`} className="grid aspect-video w-24 place-items-center rounded border border-dashed border-osso-2/40 text-xs text-osso-2 hover:border-osso hover:text-osso" aria-label={`Adicionar take ${r.takes.length + 1}`} title={`Adicionar take ${r.takes.length + 1}`}>+ take {r.takes.length + 1}</Link>
        </li>
      </ol>
      <div className="flex flex-col items-stretch gap-1 md:w-52">
        <span className="text-xs text-apagado">Próximo passo</span>
        <button className={passo.acao === 'nada' ? secundario : primario.replace('px-4 py-2', 'px-3 py-1.5')}
          onClick={() => ir(passo.acao === 'novo-take' ? `${abrir}?take=novo` : abrir)}>
          {passo.texto}
        </button>
      </div>
    </li>
  )
}

function Selo({ s }: { s: StatusRoteiro }) {
  return (
    <span className="hud inline-flex items-center gap-1.5 whitespace-nowrap text-osso-2">
      <span className="size-2 rounded-full" style={{ background: COR[s] }} aria-hidden />{nomeStatus(s)}
    </span>
  )
}

function Foto({ src, alt, className = '' }: { src: string | null; alt: string; className?: string }) {
  return src
    ? <img src={src} alt={alt} className={`aspect-video w-full bg-noite object-cover ${className}`} loading="lazy" />
    : <div className={`grid aspect-video w-full place-items-center bg-noite text-center text-[11px] text-apagado ${className}`} role={alt ? 'img' : undefined} aria-label={alt || undefined}>sem miniatura<br />(salve no editor)</div>
}

// ======================================================================= diálogos

function Dialogo({ titulo, descricao, onFechar, children, largo }: { titulo: string; descricao?: string; onFechar: () => void; children: ReactNode; largo?: boolean }) {
  const caixa = useRef<HTMLDivElement>(null)
  const idT = useId()
  useEffect(() => {
    const antes = document.activeElement as HTMLElement | null
    caixa.current?.querySelector<HTMLElement>('input, textarea, button')?.focus()
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onFechar()
      if (e.key !== 'Tab' || !caixa.current) return
      const f = [...caixa.current.querySelectorAll<HTMLElement>('input, textarea, button, select, a[href]')].filter((el) => !el.hasAttribute('disabled'))
      if (!f.length) return
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus() }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus() }
    }
    window.addEventListener('keydown', tecla)
    return () => { window.removeEventListener('keydown', tecla); antes?.focus() }
  }, [onFechar])
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-noite/70 p-4" onMouseDown={onFechar}>
      <div ref={caixa} role="dialog" aria-modal="true" aria-labelledby={idT} onMouseDown={(e) => e.stopPropagation()}
        className={`flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-lg border border-borda bg-chao shadow-2xl ${largo ? 'max-w-3xl' : 'max-w-lg'}`}>
        <div className="flex items-start justify-between gap-3 border-b border-borda px-5 py-3">
          <div>
            <h2 id={idT} className="titulo text-xl">{titulo}</h2>
            {descricao && <p className="text-sm text-osso-2">{descricao}</p>}
          </div>
          <button onClick={onFechar} aria-label="Fechar" className="grid size-8 place-items-center rounded-md text-apagado hover:bg-noite hover:text-osso">✕</button>
        </div>
        <div className="min-h-0 overflow-y-auto px-5 py-4">{children}</div>
      </div>
    </div>
  )
}

/** Escolher o mapa de partida: em branco ou cópia de um cenário salvo (base ou take de outro roteiro). */
function EscolherMapa({ cenarios, valor, onChange, extras = [] }: {
  cenarios: CenarioBase[]; valor: string; onChange: (v: string) => void
  /** opções no topo, ex.: "continuar do take anterior" */
  extras?: { valor: string; titulo: string; dica: string; foto?: string | null }[]
}) {
  const [busca, setBusca] = useState('')
  const nome = useId()
  const sem = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  const base = cenarios.filter((c) => !c.roteiro_id && (!busca || sem(c.nome).includes(sem(busca))))
  const opcao = (v: string, conteudo: ReactNode, rotulo: string) => (
    <label key={v} className={`flex cursor-pointer gap-3 rounded-lg border p-2 ${valor === v ? 'border-osso bg-noite ring-1 ring-osso' : 'border-borda hover:border-osso-2'}`}>
      <input type="radio" name={nome} value={v} checked={valor === v} onChange={() => onChange(v)} className="sr-only" aria-label={rotulo} />
      {conteudo}
    </label>
  )
  return (
    <fieldset className="space-y-3">
      <legend className="mb-2 text-sm font-semibold">Mapa de partida</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {extras.map((x) => opcao(x.valor, (
          <>
            <div className="w-20 shrink-0"><Foto src={x.foto ?? null} alt="" className="rounded" /></div>
            <span><b className="block text-sm">{x.titulo}</b><span className="text-xs text-osso-2">{x.dica}</span></span>
          </>
        ), x.titulo))}
        {opcao('branco', (
          <>
            <div className="grid aspect-video w-20 shrink-0 place-items-center rounded border border-dashed border-borda text-apagado" aria-hidden>+</div>
            <span><b className="block text-sm">Em branco</b><span className="text-xs text-osso-2">Terreno vazio 20×20 para desenhar do zero.</span></span>
          </>
        ), 'Em branco')}
      </div>
      <div>
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-sm text-osso-2">ou copiar um cenário salvo <span className="text-apagado">(o original não muda)</span></span>
          <input type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar cenário" aria-label="Buscar cenário" className={`${campo} max-w-48 py-1`} />
        </div>
        {base.length ? (
          <div className="grid max-h-72 grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3">
            {base.map((c) => opcao(c.id, (
              <span className="block w-full min-w-0">
                <Foto src={c.miniatura} alt="" className="rounded" />
                <span className="mt-1 block truncate text-xs font-semibold" title={c.nome}>{c.nome}</span>
              </span>
            ), `Copiar ${c.nome}`))}
          </div>
        ) : <p className="text-sm text-apagado">{busca ? 'Nada com esse nome.' : 'Nenhum cenário salvo ainda.'}</p>}
      </div>
    </fieldset>
  )
}

const paraFonte = (v: string, anterior?: string): Fonte => (v === 'branco' ? { tipo: 'branco' } : { tipo: 'copia', cenaId: v === 'anterior' ? anterior! : v })

function NovoRoteiro({ base, cenarios, onFechar }: { base?: string; cenarios: CenarioBase[]; onFechar: () => void }) {
  const { membro } = useAuth()
  const ir = useNavigate()
  const acao = useAcao()
  const [titulo, setTitulo] = useState('')
  const [ideia, setIdeia] = useState('')
  const [mapa, setMapa] = useState(base ?? 'branco')
  async function criar(e: React.FormEvent) {
    e.preventDefault()
    let id = ''
    if (await acao.fazer(async () => { id = await criarRoteiro({ titulo, ideia }, paraFonte(mapa), membro?.id ?? null) })) ir(`/sandbox/roteiros/${id}`)
  }
  return (
    <Dialogo titulo="Novo roteiro" descricao="O mapa escolhido vira o take 1 (uma cópia só desta história)." onFechar={onFechar} largo>
      <form onSubmit={criar} className="space-y-4">
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Título <span className="text-sangue" aria-hidden>*</span></span>
          <input required maxLength={80} value={titulo} onChange={(e) => setTitulo(e.target.value)} className={campo} placeholder="Ex.: Perdido na mata" />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">Ideia da história</span>
          <textarea rows={3} maxLength={4000} value={ideia} onChange={(e) => setIdeia(e.target.value)} className={campo} placeholder="Começo, meio e fim em poucas linhas. Dá para escrever depois." />
        </label>
        <EscolherMapa cenarios={cenarios} valor={mapa} onChange={setMapa} />
        {acao.erro && <p role="alert" className="text-sm text-sangue">{acao.erro}</p>}
        <div className="flex justify-end gap-2 border-t border-borda pt-3">
          <button type="button" className={secundario} onClick={onFechar}>Cancelar</button>
          <button className={primario} disabled={acao.ocupado || !titulo.trim()}>{acao.ocupado ? 'Criando…' : 'Criar roteiro'}</button>
        </div>
      </form>
    </Dialogo>
  )
}

function NovoTake({ r, cenarios, depois, onFechar }: { r: RoteiroComTakes; cenarios: CenarioBase[]; depois: number; onFechar: () => void }) {
  const { membro } = useAuth()
  const acao = useAcao()
  const anterior = r.takes[depois - 1]
  const [mapa, setMapa] = useState(anterior ? 'anterior' : 'branco')
  const [nome, setNome] = useState('')
  const [nota, setNota] = useState('')
  const [pos, setPos] = useState(depois)
  const n = pos + 1
  async function criar(e: React.FormEvent) {
    e.preventDefault()
    const ant = r.takes[pos - 1]
    const fonte = mapa === 'anterior' ? (ant ? paraFonte('anterior', ant.id) : { tipo: 'branco' as const }) : paraFonte(mapa)
    if (await acao.fazer(() => adicionarTake(r, fonte, membro?.id ?? null, { nome: nome.trim() || `Take ${n}`, depois: pos, nota: nota.trim() || undefined }))) onFechar()
  }
  return (
    <Dialogo titulo={`Adicionar take ${n}`} descricao="O novo take é uma cópia: mudar o mapa dele não mexe no de origem." onFechar={onFechar} largo>
      <form onSubmit={criar} className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Nome do take</span>
            <input maxLength={60} value={nome} onChange={(e) => setNome(e.target.value)} className={campo} placeholder={`Take ${n}`} />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Posição no vídeo</span>
            <select value={pos} onChange={(e) => setPos(Number(e.target.value))} className={campo}>
              <option value={0}>No começo (vira o take 1)</option>
              {r.takes.map((t, i) => <option key={t.id} value={i + 1}>Depois do take {i + 1} · {t.nome}</option>)}
            </select>
          </label>
        </div>
        <label className="block">
          <span className="mb-1 block text-sm font-semibold">O que acontece neste take</span>
          <textarea rows={2} maxLength={2000} value={nota} onChange={(e) => setNota(e.target.value)} className={campo} placeholder="Ação, falas, sons, câmera. Dá para escrever depois." />
        </label>
        <EscolherMapa cenarios={cenarios} valor={mapa} onChange={setMapa}
          extras={r.takes[pos - 1] ? [{ valor: 'anterior', titulo: `Continuar do take ${pos}`, dica: `Cópia de "${r.takes[pos - 1].nome}": mesmo lugar, mude só o que muda na cena.`, foto: r.takes[pos - 1].miniatura }] : []} />
        {acao.erro && <p role="alert" className="text-sm text-sangue">{acao.erro}</p>}
        <div className="flex justify-end gap-2 border-t border-borda pt-3">
          <button type="button" className={secundario} onClick={onFechar}>Cancelar</button>
          <button className={primario} disabled={acao.ocupado}>{acao.ocupado ? 'Adicionando…' : `Adicionar take ${n}`}</button>
        </div>
      </form>
    </Dialogo>
  )
}

// ======================================================================= detalhe

/** Texto que salva ao sair do campo (e mostra "salvo"). */
function CampoSalvo({ valor, onSalvar, rotulo, multilinha, max, placeholder, className = '', grande }: {
  valor: string; onSalvar: (v: string) => Promise<unknown>; rotulo: string; multilinha?: boolean; max: number; placeholder?: string; className?: string; grande?: boolean
}) {
  const [t, setT] = useState(valor)
  const [estado, setEstado] = useState<'' | 'salvando' | 'salvo' | 'erro'>('')
  useEffect(() => setT(valor), [valor])
  async function sair() {
    if (t === valor) return
    setEstado('salvando')
    try { await onSalvar(t); setEstado('salvo'); setTimeout(() => setEstado(''), 1500) } catch { setEstado('erro') }
  }
  const props = { value: t, maxLength: max, placeholder, 'aria-label': rotulo, onChange: (e: { target: { value: string } }) => setT(e.target.value), onBlur: sair }
  return (
    <div className={`relative ${className}`}>
      {multilinha
        ? <textarea {...props} rows={3} className={`${campo} resize-y`} />
        : <input {...props} onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
            className={grande ? 'titulo w-full rounded-md border border-transparent bg-transparent px-1 text-2xl hover:border-borda focus:border-osso-2 focus:outline-none sm:text-3xl' : campo} />}
      <span className="hud pointer-events-none absolute bottom-1 right-2 text-apagado" aria-live="polite">
        {estado === 'salvando' ? 'salvando…' : estado === 'salvo' ? 'salvo' : estado === 'erro' ? <span className="text-sangue">não salvou</span> : ''}
      </span>
    </div>
  )
}

function Detalhe({ id }: { id: string }) {
  const { membro } = useAuth()
  const ir = useNavigate()
  const { cenarios, nomeDe } = useBase()
  const q = useQuery({ queryKey: ['roteiro', id], queryFn: () => abrirRoteiro(id) })
  const acao = useAcao()
  const [url, setUrl] = useSearchParams()
  const [novoTake, setNovoTake] = useState<number | null>(null)
  // ?take=novo (botão + da lista ou "próximo passo") abre o diálogo de take novo no fim
  useEffect(() => {
    if (url.get('take') !== 'novo' || !q.data) return
    setNovoTake(q.data.takes.length)
    setUrl((u) => { u.delete('take'); return u }, { replace: true })
  }, [url, q.data])   // eslint-disable-line react-hooks/exhaustive-deps
  const quem = membro?.id ?? null
  if (q.isLoading) return <Carregando />
  if (q.error || !q.data) return <div className="space-y-3"><Erro erro={q.error ?? 'Roteiro não encontrado'} /><Link to="/sandbox/roteiros" className="underline">Voltar aos roteiros</Link></div>
  const r = q.data
  const semNota = r.takes.filter((t) => !t.nota?.trim()).length
  const reordenar = (i: number, dir: -1 | 1) => acao.fazer(() => renumerar(r.takes, mover(r.takes, i, dir).map((t) => t.id)))
  const abrir = (t: Take) => ir(`/sandbox?cena=${t.id}`)

  return (
    <div className="mx-auto max-w-6xl pb-10">
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <AbasSandbox />
        <Link to="/sandbox/roteiros" className="text-sm text-osso-2 hover:text-osso">← Todas as histórias</Link>
      </div>
      <header className="mb-4 flex flex-wrap items-center gap-3">
        <CampoSalvo grande valor={r.titulo} max={80} rotulo="Título do roteiro" className="min-w-0 flex-1" onSalvar={(v) => acao.fazer(() => mudarRoteiro(r.id, { titulo: v.trim() || r.titulo }, quem))} />
        <div className="text-right">
          <Selo s={r.status} />
          <p className="text-xs text-apagado">Próximo passo: <span className="text-osso">{proximoPasso(r).texto}</span></p>
        </div>
      </header>

      <Etapas r={r} semNota={semNota} onMudar={(s) => acao.fazer(() => mudarRoteiro(r.id, { status: s }, quem))} ocupado={acao.ocupado} />
      {acao.erro && <p role="alert" className="mt-3 rounded-md border border-sangue/50 bg-sangue/10 px-3 py-2 text-sm">{acao.erro}</p>}

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* sequência de takes */}
        <section aria-labelledby="t-seq">
          <div className="mb-3">
            <h2 id="t-seq" className="titulo text-lg">Sequência de mapas</h2>
            <p className="text-sm text-apagado">De cima para baixo = ordem do vídeo. Cada take é uma cópia: editar aqui não mexe no cenário de origem.</p>
          </div>
          {!r.takes.length && <p className="mb-3 rounded-md border border-dashed border-borda p-4 text-sm text-osso-2">Nenhum take. Adicione o primeiro mapa.</p>}
          <ol className="space-y-0">
            {r.takes.map((t, i) => (
              <li key={t.id}>
                <CartaoTake t={t} n={i + 1} total={r.takes.length} origem={t.origem_id ? nomeDe(t.origem_id) : undefined} ocupado={acao.ocupado}
                  onAbrir={() => abrir(t)} onSubir={() => reordenar(i, -1)} onDescer={() => reordenar(i, 1)}
                  onContinuar={() => setNovoTake(i + 1)}
                  onRemover={() => confirm(`Remover o take ${i + 1} ("${t.nome}")? O mapa deste take (cópia) é apagado; o cenário de origem não muda.`) && acao.fazer(() => removerTake(r, t.id, quem))}
                  onNome={(v) => acao.fazer(() => mudarTake(t.id, { nome: v.trim() || t.nome }, quem))}
                  onNota={(v) => acao.fazer(() => mudarTake(t.id, { nota: v }, quem))} />
                {i < r.takes.length - 1 && (
                  <div className="flex items-center gap-2 py-1 pl-7 text-apagado" aria-hidden>
                    <span className="h-5 w-px bg-borda" /><span className="hud">depois</span>
                  </div>
                )}
              </li>
            ))}
          </ol>
          <button onClick={() => setNovoTake(r.takes.length)}
            className="mt-3 w-full rounded-lg border-2 border-dashed border-borda px-4 py-4 text-sm font-semibold text-osso-2 hover:border-osso-2 hover:text-osso">
            + Adicionar take {r.takes.length + 1}
          </button>
        </section>

        {/* lateral: ideia, entrega, perigo */}
        <aside className="space-y-5">
          <section aria-labelledby="t-ideia" className="rounded-lg border border-borda bg-chao p-4">
            <h2 id="t-ideia" className="mb-2 font-semibold">Ideia da história</h2>
            <CampoSalvo multilinha valor={r.ideia} max={4000} rotulo="Ideia da história" placeholder="Começo, meio e fim. O Claude lê isto junto dos mapas."
              onSalvar={(v) => acao.fazer(() => mudarRoteiro(r.id, { ideia: v }, quem))} />
          </section>
          <Entrega r={r} nomeDe={nomeDe} semNota={semNota} />
          <section className="rounded-lg border border-sangue/30 p-4">
            <h2 className="mb-1 text-sm font-semibold">Apagar roteiro</h2>
            <p className="mb-2 text-xs text-apagado">Apaga a história e os {r.takes.length} mapa(s) dela (cópias). Os cenários base não mudam.</p>
            <button className={`${secundario} border-sangue/50 text-sangue hover:border-sangue`} disabled={acao.ocupado}
              onClick={async () => { if (confirm(`Apagar "${r.titulo}" e os ${r.takes.length} take(s)? Não dá para desfazer.`) && await acao.fazer(() => apagarRoteiro(r.id))) ir('/sandbox/roteiros') }}>
              Apagar roteiro
            </button>
          </section>
        </aside>
      </div>

      {novoTake !== null && <NovoTake r={r} cenarios={cenarios.data ?? []} depois={novoTake} onFechar={() => setNovoTake(null)} />}
    </div>
  )
}

function Etapas({ r, semNota, onMudar, ocupado }: { r: RoteiroComTakes; semNota: number; onMudar: (s: StatusRoteiro) => void; ocupado: boolean }) {
  const atual = ETAPAS_ROTEIRO.findIndex((e) => e.id === r.status)
  const prox = ETAPAS_ROTEIRO[atual + 1]
  const ant = ETAPAS_ROTEIRO[atual - 1]
  return (
    <div className="rounded-lg border border-borda bg-chao p-3">
      <ol className="grid gap-2 sm:grid-cols-4" aria-label="Etapas do roteiro">
        {ETAPAS_ROTEIRO.map((e, i) => (
          <li key={e.id} aria-current={i === atual ? 'step' : undefined}
            className={`rounded-md border px-3 py-2 ${i === atual ? 'border-osso bg-noite' : i < atual ? 'border-borda text-osso-2' : 'border-dashed border-borda text-apagado'}`}>
            <span className="hud block">{i < atual ? '✓ feito' : i === atual ? 'agora' : `etapa ${i + 1}`}</span>
            <b className="block text-sm">{e.nome}</b>
            <span className="text-xs">{e.dica}</span>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
        {prox?.id === 'pronto' && semNota > 0 && <span className="mr-auto text-xs text-alerta">{semNota} take(s) sem "o que acontece": o Claude vai ter que adivinhar.</span>}
        {prox?.id === 'pronto' && !r.takes.length && <span className="mr-auto text-xs text-alerta">Adicione ao menos um take.</span>}
        {ant && <button className={secundario} disabled={ocupado} onClick={() => onMudar(ant.id)}>Voltar para “{ant.nome}”</button>}
        {prox && <button className={primario} disabled={ocupado || !r.takes.length} onClick={() => onMudar(prox.id)}>Avançar: {prox.nome}</button>}
      </div>
    </div>
  )
}

function CartaoTake({ t, n, total, origem, ocupado, onAbrir, onSubir, onDescer, onContinuar, onRemover, onNome, onNota }: {
  t: Take; n: number; total: number; origem?: string; ocupado: boolean
  onAbrir: () => void; onSubir: () => void; onDescer: () => void; onContinuar: () => void; onRemover: () => void
  onNome: (v: string) => Promise<unknown>; onNota: (v: string) => Promise<unknown>
}) {
  const icone = 'grid size-8 place-items-center rounded-md border border-borda text-osso-2 hover:border-osso-2 hover:text-osso disabled:opacity-30 disabled:hover:border-borda'
  return (
    <article aria-label={`Take ${n} de ${total}: ${t.nome}`} className="grid gap-3 rounded-lg border border-borda bg-chao p-3 sm:grid-cols-[auto_200px_minmax(0,1fr)_auto]">
      <div className="flex items-center gap-2 sm:flex-col sm:items-center sm:justify-start">
        <span className="hud text-apagado">take</span>
        <span className="titulo text-3xl leading-none">{numeroTake(n)}</span>
      </div>
      <button onClick={onAbrir} className="group relative self-start overflow-hidden rounded-md border border-borda hover:border-osso" aria-label={`Abrir o mapa do take ${n} no editor`}>
        <Foto src={t.miniatura} alt="" />
        <span className="absolute inset-x-0 bottom-0 bg-noite/80 py-1 text-center text-xs font-semibold opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">Abrir no editor</span>
      </button>
      <div className="min-w-0 space-y-2">
        <CampoSalvo valor={t.nome} max={60} rotulo={`Nome do take ${n}`} onSalvar={onNome} />
        <CampoSalvo multilinha valor={t.nota ?? ''} max={2000} rotulo={`O que acontece no take ${n}`} placeholder="O que acontece: ação, falas, sons, câmera." onSalvar={onNota} />
        <p className="hud text-apagado">{origem ? <>cópia de “{origem}”</> : 'feito em branco'} · salvo {quando(t.atualizado_em)}</p>
      </div>
      <div className="flex flex-wrap items-start gap-1 sm:w-36 sm:flex-col sm:items-stretch">
        <button className={primario.replace('px-4 py-2', 'px-3 py-1.5')} onClick={onAbrir}>Abrir no editor</button>
        <div className="flex gap-1">
          <button className={icone} disabled={ocupado || n === 1} onClick={onSubir} aria-label={`Mover take ${n} para cima`} title="Mover para cima">↑</button>
          <button className={icone} disabled={ocupado || n === total} onClick={onDescer} aria-label={`Mover take ${n} para baixo`} title="Mover para baixo">↓</button>
          <button className={`${icone} hover:text-sangue`} disabled={ocupado} onClick={onRemover} aria-label={`Remover take ${n}`} title="Remover take">✕</button>
        </div>
        <button className={`${secundario} px-2 text-xs`} disabled={ocupado} onClick={onContinuar} title="Novo take logo depois deste, copiando este mapa">Continuar daqui ＋</button>
      </div>
    </article>
  )
}

function Entrega({ r, nomeDe, semNota }: { r: RoteiroComTakes; nomeDe: (id: string) => string | undefined; semNota: number }) {
  const [copiado, setCopiado] = useState(false)
  const [baixando, setBaixando] = useState(false)
  const pedido = `Implementar o roteiro 3D "${r.titulo}" (${r.takes.length} take(s), na ordem). Pacote: ${comandoPacote(r)}`
  async function baixar() {
    setBaixando(true)
    try {
      const p = await pacote(r, nomeDe)
      const url = URL.createObjectURL(new Blob([JSON.stringify(p, null, 1)], { type: 'application/json' }))
      Object.assign(document.createElement('a'), { href: url, download: `${pastaDoRoteiro(r).split('/').pop()}.roteiro.json` }).click()
      URL.revokeObjectURL(url)
    } finally { setBaixando(false) }
  }
  return (
    <section aria-labelledby="t-entrega" className="rounded-lg border border-osso-2/40 bg-chao p-4">
      <h2 id="t-entrega" className="mb-1 font-semibold">Entregar ao Claude</h2>
      <p className="mb-3 text-xs text-osso-2">
        Com os mapas na ordem e o que acontece em cada take, avance para <b>Pronto para o Claude</b> e cole o pedido no chat.
        O Claude baixa tudo para <code>{pastaDoRoteiro(r)}/</code> (take-01, take-02…).
      </p>
      {semNota > 0 && <p className="mb-2 text-xs text-alerta">{semNota} take(s) sem nota.</p>}
      <pre className="mb-2 whitespace-pre-wrap break-all rounded-md border border-borda bg-noite p-2 text-xs">{pedido}</pre>
      <div className="flex flex-wrap gap-2">
        <button className={primario.replace('px-4 py-2', 'px-3 py-1.5')} onClick={() => navigator.clipboard.writeText(pedido).then(() => { setCopiado(true); setTimeout(() => setCopiado(false), 1500) })}>
          {copiado ? 'Copiado ✓' : 'Copiar pedido'}
        </button>
        <button className={secundario} onClick={baixar} disabled={baixando || !r.takes.length}>{baixando ? 'Baixando…' : 'Baixar pacote'}</button>
      </div>
      <details className="mt-3">
        <summary className="cursor-pointer text-xs text-osso-2 hover:text-osso">Ver o que o Claude recebe</summary>
        <pre className="mt-2 max-h-80 overflow-auto whitespace-pre-wrap rounded-md border border-borda bg-noite p-2 text-[11px] text-osso-2">{briefing(r, r.takes, nomeDe)}</pre>
      </details>
    </section>
  )
}
