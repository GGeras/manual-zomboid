/** Painel direito da Sandbox: catálogo em grupos e subgrupos, e as texturas de piso/parede por material. */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { ItemCatalogo } from '../tipos'
import { grupoDoItem, nomeCurto, semAcento } from './catalogo'
import { arvore, lugarDoItem, procura, type Ramo } from './grupos'
import { Miniatura, MiniaturaItem } from './miniatura'
import { MARCADOR } from './montador'
import { efeitoNaPessoa, pecaParada, vegetal } from './modelos'
import ICONES from './icones.json'

// ---------- ícones padronizados (do jogo) e cor de cada grupo: pipeline/sandbox_icones.py ----------
const ICONE = ICONES as Record<string, string>
const COR: Record<string, string> = {
  'Móveis': '#c08a52', 'Construção': '#9aa0a6', 'Natureza': '#7fb35a', 'Comida e bebida': '#e0704a', 'Ferramentas e materiais': '#d9b24a',
  'Armas': '#d0505a', 'Casa e pessoal': '#6fa8c8', 'Veículos': '#8c8cd8', 'Animais': '#c99a6e', 'Pessoas': '#b98ad0', 'Outros': '#8a8371',
}
const cor = (g: string) => COR[g] ?? '#8a8371'
/** Quadro do ícone: mesmo tamanho, fundo e moldura para todo grupo/subgrupo; a cor do grupo marca a borda de baixo. */
function Icone({ grupo, sub, tam = 40 }: { grupo: string; sub?: string; tam?: number }) {
  const src = (sub && ICONE[`${grupo}›${sub}`]) || ICONE[grupo]
  return (
    <span aria-hidden className="grid shrink-0 place-items-center rounded-md bg-chao" style={{ width: tam, height: tam, boxShadow: `inset 0 -3px 0 ${cor(grupo)}` }}>
      {src ? <img src={src} alt="" className="size-[82%] object-contain [image-rendering:pixelated]" /> : <span className="text-apagado">◆</span>}
    </span>
  )
}

/** Setas movem o foco entre os botões de uma grade (data-nav); Enter/Espaço escolhem (botão nativo). */
function navGrade(e: React.KeyboardEvent<HTMLElement>) {
  const k = e.key
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(k)) return
  const bts = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('button[data-nav]')]
  const i = bts.indexOf(document.activeElement as HTMLButtonElement)
  if (i < 0) return
  e.preventDefault()
  let j = i
  if (k === 'ArrowLeft') j = i - 1
  else if (k === 'ArrowRight') j = i + 1
  else if (k === 'Home') j = 0
  else if (k === 'End') j = bts.length - 1
  else {   // ↑ ↓: mesmo x na linha de cima/baixo
    const r = bts[i].getBoundingClientRect(), dir = k === 'ArrowDown' ? 1 : -1
    const linha = bts.filter((b) => dir * (b.getBoundingClientRect().top - r.top) > 4)
    const prox = linha.sort((a, b) => dir * (a.getBoundingClientRect().top - b.getBoundingClientRect().top) || Math.abs(a.getBoundingClientRect().left - r.left) - Math.abs(b.getBoundingClientRect().left - r.left))[0]
    j = prox ? bts.indexOf(prox) : i
  }
  bts[Math.max(0, Math.min(bts.length - 1, j))]?.focus()
}

type Tam = 'P' | 'M' | 'G'
const LARGURA: Record<Tam, number> = { P: 72, M: 100, G: 150 }
const CHAVE_TAM = 'mz:sandbox-miniatura'
const PASSO = 120
/** Corpo nu do boneco (M_body/F_body): no jogo é só a pele por baixo da roupa, nunca um objeto solto; o personagem e o sobrevivente já o vestem. */
const CORPO_NU = /models\.js#[MF]_body$/
const AMOSTRA = 8

function useTamanho(): [Tam, (t: Tam) => void] {
  const [t, setT] = useState<Tam>(() => {
    try { const v = localStorage.getItem(CHAVE_TAM); return v === 'P' || v === 'G' ? v : 'M' } catch { return 'M' }
  })
  return [t, (v) => { setT(v); try { localStorage.setItem(CHAVE_TAM, v) } catch { /* só nesta sessão */ } }]
}

// ---------- prévia grande ao passar o mouse, ao lado do painel ----------
type Alvo = { titulo: string; linha: string; item?: ItemCatalogo; sprite?: string; cor?: string; x: number; y: number }
type Apontar = (el: HTMLElement | null, dados?: Omit<Alvo, 'x' | 'y'>) => void

function usePrevia(): [Alvo | null, Apontar] {
  const [alvo, setAlvo] = useState<Alvo | null>(null)
  const apontar: Apontar = (el, dados) => {
    if (!el || !dados) return setAlvo(null)
    const painel = el.closest('aside')?.getBoundingClientRect()
    setAlvo({ ...dados, x: (painel?.left ?? 300) - 272, y: Math.max(8, Math.min(el.getBoundingClientRect().top - 40, window.innerHeight - 340)) })
  }
  return [alvo, apontar]
}

function Previa({ alvo }: { alvo: Alvo | null }) {
  if (!alvo || alvo.x < 0) return null
  return (
    <div className="pointer-events-none fixed z-30 w-64 rounded-lg border border-borda bg-noite p-2 shadow-2xl" style={{ left: alvo.x, top: alvo.y }}>
      {alvo.item
        ? <MiniaturaItem key={alvo.item.id} item={alvo.item} animar className="aspect-square w-full" />
        : <Miniatura key={alvo.sprite} sprite={alvo.sprite} cor={alvo.cor} className="aspect-square w-full" />}
      <p className="mt-1.5 text-sm font-semibold leading-tight">{alvo.titulo}</p>
      <p className="hud text-apagado">{alvo.linha}</p>
    </div>
  )
}

const comMouse = (e: React.PointerEvent<HTMLElement>, f: (el: HTMLElement) => void) => { if (e.pointerType === 'mouse') f(e.currentTarget) }

// ---------- peças comuns ----------
function Tamanhos({ valor, onChange }: { valor: Tam; onChange: (t: Tam) => void }) {
  return (
    <div className="flex overflow-hidden rounded-md border border-borda" role="group" aria-label="Tamanho das miniaturas">
      {(['P', 'M', 'G'] as const).map((t) => (
        <button key={t} onClick={() => onChange(t)} aria-pressed={valor === t} title={`Miniaturas ${{ P: 'pequenas', M: 'médias', G: 'grandes' }[t]}`}
          className={`px-1.5 py-0.5 text-[0.6875rem] font-semibold ${valor === t ? 'bg-osso text-noite' : 'text-osso-2 hover:bg-chao'}`}>{t}</button>
      ))}
    </div>
  )
}

function Chip({ ativo, n, onClick, children }: { ativo: boolean; n?: number; onClick: () => void; children: ReactNode }) {
  return (
    <button onClick={onClick} aria-pressed={ativo}
      className={`whitespace-nowrap rounded-full border px-2 py-0.5 text-[0.6875rem] ${ativo ? 'border-osso bg-osso text-noite' : 'border-borda text-osso-2 hover:border-osso-2'}`}>
      {children}{n !== undefined && <span className="ml-1 opacity-60">{n}</span>}
    </button>
  )
}

const campo = 'w-full rounded-md border border-borda bg-noite px-2.5 py-1.5 text-sm focus:border-osso-2 focus:outline-none'
const grade = (tam: Tam) => ({ gridTemplateColumns: `repeat(auto-fill,minmax(${LARGURA[tam]}px,1fr))` })
const titulo = 'sticky top-0 z-10 -mx-3 mt-2 flex items-center gap-2 border-y border-borda bg-noite/95 px-3 py-1.5 backdrop-blur first:mt-0'

// ---------- catálogo ----------
export function PainelCatalogo({ itens, item, recentes, onEscolher }: { itens: ItemCatalogo[]; item: ItemCatalogo | null; recentes: string[]; onEscolher: (i: ItemCatalogo) => void }) {
  const [grupo, setGrupo] = useState<string | null>(null)
  const [sub, setSub] = useState<string | null>(null)
  const [estado, setEstado] = useState<string | null>(null)
  const [busca, setBusca] = useState('')
  const [soAprovados, setSoAprovados] = useState(true)
  const [limite, setLimite] = useState(PASSO)
  const [tam, setTam] = useTamanho()
  const [previa, apontar] = usePrevia()
  const lista = useRef<HTMLDivElement>(null)

  const visiveis = useMemo(() => itens.filter((i) => MARCADOR[i.categoria] && !CORPO_NU.test(i.arquivo ?? '') && (i.categoria !== 'cenario' || pecaParada(i.arquivo)) && (i.categoria !== 'vegetacao' || pecaParada(i.arquivo) || vegetal(i.arquivo)) && (i.categoria !== 'efeito' || efeitoNaPessoa(i.arquivo)) && (!soAprovados || i.etapa === 'aprovado')), [itens, soAprovados])
  const todos = useMemo(() => arvore(visiveis), [visiveis])
  const achados = useMemo(() => (busca.trim() ? arvore(visiveis.filter((i) => procura(i, busca))) : null), [visiveis, busca])
  const atual = todos.find((g) => g.grupo === grupo) ?? null
  const ultimos = useMemo(() => {
    const porId = new Map(visiveis.map((i) => [i.id, i]))
    return recentes.flatMap((id) => porId.get(id) ?? []).slice(0, AMOSTRA)
  }, [visiveis, recentes])
  // veículos têm ainda o estado (inteiro, batido, queimado, pintura)
  const estados = useMemo(() => (grupo === 'Veículos' ? [...new Set(atual?.subs.flatMap((r) => r.itens.map((i) => grupoDoItem(i)!)) ?? [])].sort() : []), [atual, grupo])
  const doEstado = (r: Ramo<ItemCatalogo>) => (estado && grupo === 'Veículos' ? r.itens.filter((i) => grupoDoItem(i) === estado) : r.itens)

  useEffect(() => { lista.current?.scrollTo(0, 0); setLimite(PASSO); apontar(null) }, [grupo, sub, estado, busca])
  const abrir = (g: string | null, s: string | null = null) => { setGrupo(g); setSub(s); setEstado(null); setBusca('') }

  const cartao = (i: ItemCatalogo) => (
    <li key={i.id} className="min-w-0">
      <button data-nav onClick={() => onEscolher(i)} aria-pressed={item?.id === i.id} title={tam === 'G' ? undefined : nomeCurto(i)}
        onPointerEnter={(e) => comMouse(e, (el) => apontar(el, { item: i, titulo: nomeCurto(i), linha: `${lugarDoItem(i).join(' › ')}${i.etapa !== 'aprovado' ? ` · ${i.etapa}` : ''}` }))}
        onPointerLeave={() => apontar(null)}
        className={`flex w-full flex-col items-center gap-1 rounded-lg border p-1 text-center ${item?.id === i.id ? 'border-osso bg-osso/10' : 'border-borda hover:border-osso-2 hover:bg-chao'}`}>
        <MiniaturaItem item={i} className="aspect-square w-full" />
        <span className="line-clamp-2 min-h-[2lh] w-full break-words text-[0.6875rem] leading-tight">{nomeCurto(i)}</span>
      </button>
    </li>
  )
  const itensDe = (l: ItemCatalogo[]) => <ul className="grid gap-1.5 py-2" style={grade(tam)}>{l.map(cartao)}</ul>
  const mais = (total: number) => total > limite && (
    <button onClick={() => setLimite((v) => v + PASSO)} className="w-full rounded-md border border-borda py-1.5 text-xs text-osso-2 hover:border-osso-2 hover:bg-chao">
      Mostrar mais ({total - limite} restantes)
    </button>
  )

  let corpo: ReactNode
  let quantos = visiveis.length
  if (achados) {
    quantos = achados.reduce((t, g) => t + g.n, 0)
    let sobra = limite
    corpo = (
      <>
        {achados.flatMap((g) => g.subs).map((r) => {
          const parte = r.itens.slice(0, Math.max(0, sobra))
          sobra -= parte.length
          return !!parte.length && (
            <section key={r.grupo + r.sub}>
              <h3 className={titulo}><Icone grupo={r.grupo} sub={r.sub} tam={24} /><button className="text-left text-xs font-semibold text-osso hover:underline" onClick={() => abrir(r.grupo, r.sub)}><span className="text-osso-2">{r.grupo} ›</span> {r.sub}</button><span className="hud ml-auto text-apagado">{r.itens.length}</span></h3>
              {itensDe(parte)}
            </section>
          )
        })}
        {mais(quantos)}
      </>
    )
  } else if (!atual) {
    corpo = (
      <div className="space-y-3 pt-3">
        {!!ultimos.length && (
          <section>
            <h3 className="hud mb-1 text-apagado">Usados há pouco</h3>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(56px,1fr))] gap-1">
              {ultimos.map((i) => (
                <li key={i.id}>
                  <button onClick={() => onEscolher(i)} aria-pressed={item?.id === i.id} aria-label={nomeCurto(i)}
                    onPointerEnter={(e) => comMouse(e, (el) => apontar(el, { item: i, titulo: nomeCurto(i), linha: lugarDoItem(i).join(' › ') }))} onPointerLeave={() => apontar(null)}
                    className={`block w-full rounded-md border p-0.5 ${item?.id === i.id ? 'border-osso' : 'border-borda hover:border-osso-2'}`}>
                    <MiniaturaItem item={i} className="aspect-square w-full" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section>
          <h3 className="hud mb-1 text-apagado">Grupos</h3>
          <ul className="divide-y divide-borda overflow-hidden rounded-lg border border-borda" onKeyDown={navGrade}>
            {todos.map((g) => (
              <li key={g.grupo}>
                <button data-nav onClick={() => abrir(g.grupo)} className="flex w-full items-center gap-2.5 px-2 py-1.5 text-left hover:bg-chao focus-visible:bg-chao">
                  <Icone grupo={g.grupo} />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline gap-2"><b className="text-sm leading-tight">{g.grupo}</b><span className="hud text-apagado">{g.n}</span></span>
                    <span className="block truncate text-[0.6875rem] text-apagado">{g.subs.map((r) => r.sub).join(' · ')}</span>
                  </span>
                  <span aria-hidden className="text-apagado">›</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    )
  } else if (sub) {
    const l = atual.subs.filter((r) => r.sub === sub).flatMap(doEstado)
    quantos = l.length
    corpo = <>{itensDe(l.slice(0, limite))}{mais(l.length)}</>
  } else {
    const ramos = atual.subs.map((r) => ({ ...r, itens: doEstado(r) })).filter((r) => r.itens.length)
    quantos = ramos.reduce((t, r) => t + r.itens.length, 0)
    corpo = ramos.map((r) => (
      <section key={r.sub}>
        <h3 className={titulo}>
          <Icone grupo={atual.grupo} sub={r.sub} tam={24} />
          <button className="text-xs font-semibold text-osso hover:underline" onClick={() => setSub(r.sub)}>{r.sub}</button><span className="hud text-apagado">{r.itens.length}</span>
          {r.itens.length > AMOSTRA && <button className="ml-auto text-[0.6875rem] text-osso-2 underline hover:text-osso" onClick={() => setSub(r.sub)}>ver todos ›</button>}
        </h3>
        {itensDe(r.itens.slice(0, AMOSTRA))}
      </section>
    ))
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="space-y-2 border-b border-borda p-3">
        <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar: nome ou tipo (fruta, cadeira…)" type="search" aria-label="Buscar no catálogo"
          onKeyDown={(e) => {
            const primeiro = achados?.[0]?.subs[0]?.itens[0]
            if (e.key === 'Enter' && primeiro) { onEscolher(primeiro); e.currentTarget.blur() } else if (e.key === 'Escape') { setBusca(''); e.currentTarget.blur() }
            else if (e.key === 'ArrowDown') { e.preventDefault(); lista.current?.querySelector<HTMLButtonElement>('button[data-nav]')?.focus() }
          }}
          className={campo} />
        {!busca && atual && (
          <>
            <nav className="flex items-center gap-1 text-xs" aria-label="Caminho">
              <button onClick={() => (sub ? setSub(null) : abrir(null))} title="Voltar" className="rounded-md border border-borda px-1.5 py-0.5 hover:border-osso-2">←</button>
              <button onClick={() => abrir(null)} className="text-osso-2 hover:text-osso">Catálogo</button>
              <span className="text-apagado">›</span>
              <Icone grupo={atual.grupo} tam={20} />
              <button onClick={() => setSub(null)} className={sub ? 'text-osso-2 hover:text-osso' : 'font-semibold'}>{atual.grupo}</button>
              {sub && <><span className="text-apagado">›</span><b className="truncate">{sub}</b></>}
            </nav>
            <div role="group" aria-label={`Subgrupos de ${atual.grupo}`} onKeyDown={navGrade}
              className="grid max-h-44 grid-cols-[repeat(auto-fill,minmax(76px,1fr))] gap-1 overflow-y-auto">
              {[{ sub: null as string | null, n: atual.n }, ...atual.subs.map((r) => ({ sub: r.sub as string | null, n: r.itens.length }))].map((r) => (
                <button key={r.sub ?? '*'} data-nav onClick={() => setSub(r.sub)} aria-pressed={sub === r.sub} title={`${r.sub ?? 'Tudo'} · ${r.n}`}
                  className={`flex flex-col items-center gap-0.5 rounded-md border p-1 text-center ${sub === r.sub ? 'border-osso bg-osso/10' : 'border-borda hover:border-osso-2 hover:bg-chao'}`}>
                  <Icone grupo={atual.grupo} sub={r.sub ?? undefined} tam={36} />
                  <span className="line-clamp-2 w-full text-[0.625rem] leading-tight">{r.sub ?? 'Tudo'}</span>
                  <span className="hud text-[0.625rem] text-apagado">{r.n}</span>
                </button>
              ))}
            </div>
            {estados.length > 1 && (
              <div className="flex flex-wrap gap-1 border-t border-borda pt-2">
                <Chip ativo={!estado} onClick={() => setEstado(null)}>Todos os estados</Chip>
                {estados.map((e) => <Chip key={e} ativo={estado === e} onClick={() => setEstado(e)}>{e}</Chip>)}
              </div>
            )}
          </>
        )}
        <div className="flex items-center gap-2 text-xs text-osso-2">
          <label className="flex items-center gap-1.5"><input type="checkbox" checked={soAprovados} onChange={(e) => setSoAprovados(e.target.checked)} />Só aprovados</label>
          <span className="hud ml-auto text-apagado" aria-live="polite">{quantos} itens{busca && ' · Enter usa o 1º · ↓ vai à lista'}</span>
          <Tamanhos valor={tam} onChange={setTam} />
        </div>
      </div>
      <div ref={lista} onScroll={() => apontar(null)} onKeyDown={navGrade} className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 pb-3">
        {corpo}
        {!quantos && <p className="py-6 text-center text-xs text-apagado">Nada aqui{soAprovados ? ' aprovado. Desmarque “Só aprovados” para ver o resto.' : '.'}</p>}
      </div>
      <Previa alvo={previa} />
    </div>
  )
}

// ---------- texturas de piso e parede ----------
type Textura = { nome: string; cor: string; grupo: string; sprites: string[] }

export function Texturas({ opcoes, valor, onChange }: { opcoes: Record<string, Textura>; valor: string; onChange: (v: string) => void }) {
  const [material, setMaterial] = useState<string | null>(null)
  const [busca, setBusca] = useState('')
  const [tam, setTam] = useTamanho()
  const [previa, apontar] = usePrevia()
  const materiais = [...new Set(Object.values(opcoes).map((t) => t.grupo))]
  const escolhido = material && materiais.includes(material) ? material : null   // piso e parede não têm os mesmos materiais
  const termos = semAcento(busca).split(/\s+/).filter(Boolean)
  const lista = Object.entries(opcoes).filter(([, t]) => (termos.length ? termos.every((x) => semAcento(`${t.nome} ${t.grupo}`).includes(x)) : !escolhido || t.grupo === escolhido))
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="space-y-2 border-b border-borda p-3">
        <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar textura (tijolo, azul…)" type="search" aria-label="Buscar textura" className={campo}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && lista[0]) { onChange(lista[0][0]); e.currentTarget.blur() } else if (e.key === 'Escape') { setBusca(''); e.currentTarget.blur() }
          }} />
        {!busca && (
          <div className="flex flex-wrap gap-1">
            <Chip ativo={!escolhido} onClick={() => setMaterial(null)}>Tudo</Chip>
            {materiais.map((m) => <Chip key={m} ativo={escolhido === m} onClick={() => setMaterial(m)}>{m}</Chip>)}
          </div>
        )}
        <div className="flex items-center gap-2">
          <span className="hud text-apagado">{lista.length} texturas · arraste no visor</span>
          <span className="ml-auto"><Tamanhos valor={tam} onChange={setTam} /></span>
        </div>
      </div>
      <div onScroll={() => apontar(null)} className="min-h-0 flex-1 overflow-y-auto px-3 pb-3">
        {materiais.filter((m) => lista.some(([, t]) => t.grupo === m)).map((m) => (
          <section key={m}>
            <h3 className={titulo}><span className="hud text-osso-2">{m}</span></h3>
            <ul className="grid gap-1.5 py-2" style={grade(tam)}>
              {lista.filter(([, t]) => t.grupo === m).map(([id, t]) => (
                <li key={id} className="min-w-0">
                  <button onClick={() => onChange(id)} aria-pressed={valor === id}
                    onPointerEnter={(e) => comMouse(e, (el) => apontar(el, { sprite: t.sprites[0], cor: t.cor, titulo: t.nome, linha: t.grupo }))} onPointerLeave={() => apontar(null)}
                    className={`flex w-full flex-col items-center gap-1 rounded-lg border p-1 text-center ${valor === id ? 'border-osso bg-osso/10' : 'border-borda hover:border-osso-2 hover:bg-chao'}`}>
                    <Miniatura sprite={t.sprites[0]} cor={t.cor} className="aspect-square w-full" />
                    <span className="line-clamp-2 min-h-[2lh] w-full text-[0.6875rem] leading-tight">{t.nome}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {!lista.length && <p className="py-6 text-center text-xs text-apagado">Nenhuma textura com esse nome.</p>}
      </div>
      <Previa alvo={previa} />
    </div>
  )
}
