/** Painel direito da Sandbox: catálogo em grupos e subgrupos, e as texturas de piso/parede por material. */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { ItemCatalogo } from '../tipos'
import { grupoDoItem, nomeCurto, semAcento } from './catalogo'
import { arvore, lugarDoItem, procura, type Ramo } from './grupos'
import { Miniatura, MiniaturaItem } from './miniatura'
import { MARCADOR } from './montador'
import { pecaParada, spriteDoItem } from './modelos'

type Tam = 'P' | 'M' | 'G'
const LARGURA: Record<Tam, number> = { P: 72, M: 100, G: 150 }
const CHAVE_TAM = 'mz:sandbox-miniatura'
const PASSO = 120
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
          className={`px-1.5 py-0.5 text-[11px] font-semibold ${valor === t ? 'bg-osso text-noite' : 'text-osso-2 hover:bg-chao'}`}>{t}</button>
      ))}
    </div>
  )
}

function Chip({ ativo, n, onClick, children }: { ativo: boolean; n?: number; onClick: () => void; children: ReactNode }) {
  return (
    <button onClick={onClick} aria-pressed={ativo}
      className={`whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] ${ativo ? 'border-osso bg-osso text-noite' : 'border-borda text-osso-2 hover:border-osso-2'}`}>
      {children}{n !== undefined && <span className="ml-1 opacity-60">{n}</span>}
    </button>
  )
}

const campo = 'w-full rounded-md border border-borda bg-noite px-2.5 py-1.5 text-sm focus:border-osso-2 focus:outline-none'
const grade = (tam: Tam) => ({ gridTemplateColumns: `repeat(auto-fill,minmax(${LARGURA[tam]}px,1fr))` })
const titulo = 'sticky top-0 z-10 flex items-baseline gap-2 border-b border-borda bg-noite/95 py-1.5 backdrop-blur'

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

  const visiveis = useMemo(() => itens.filter((i) => MARCADOR[i.categoria] && (i.categoria !== 'cenario' || pecaParada(i.arquivo)) && (!soAprovados || i.etapa === 'aprovado')), [itens, soAprovados])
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
      <button onClick={() => onEscolher(i)} aria-pressed={item?.id === i.id} title={tam === 'G' ? undefined : nomeCurto(i)}
        onPointerEnter={(e) => comMouse(e, (el) => apontar(el, { item: i, titulo: nomeCurto(i), linha: `${lugarDoItem(i).join(' › ')}${i.etapa !== 'aprovado' ? ` · ${i.etapa}` : ''}` }))}
        onPointerLeave={() => apontar(null)}
        className={`flex w-full flex-col items-center gap-1 rounded-lg border p-1 text-center ${item?.id === i.id ? 'border-osso bg-osso/10' : 'border-borda hover:border-osso-2 hover:bg-chao'}`}>
        <MiniaturaItem item={i} className="aspect-square w-full" />
        <span className="line-clamp-2 min-h-[2lh] w-full break-words text-[11px] leading-tight">{nomeCurto(i)}</span>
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
              <h3 className={titulo}><button className="hud text-left text-osso-2 hover:text-osso" onClick={() => abrir(r.grupo, r.sub)}>{r.grupo} › {r.sub}</button><span className="hud text-apagado">{r.itens.length}</span></h3>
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
        <ul className="grid grid-cols-2 gap-2">
          {todos.map((g) => (
            <li key={g.grupo} className="min-w-0">
              <button onClick={() => abrir(g.grupo)} className="flex h-full w-full flex-col gap-1.5 rounded-lg border border-borda p-2 text-left hover:border-osso-2 hover:bg-chao">
                <MiniaturaItem item={g.subs.flatMap((r) => r.itens).find((i) => i.previa_path || spriteDoItem(i)) ?? g.subs[0].itens[0]} className="aspect-[4/3] w-full" />
                <span className="flex items-baseline justify-between gap-1"><b className="text-sm leading-tight">{g.grupo}</b><span className="hud text-apagado">{g.n}</span></span>
                <span className="line-clamp-2 text-[11px] leading-tight text-apagado">{g.subs.map((r) => r.sub).join(' · ')}</span>
              </button>
            </li>
          ))}
        </ul>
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
          <button className="hud text-osso-2 hover:text-osso" onClick={() => setSub(r.sub)}>{r.sub}</button><span className="hud text-apagado">{r.itens.length}</span>
          {r.itens.length > AMOSTRA && <button className="ml-auto text-[11px] text-osso-2 underline hover:text-osso" onClick={() => setSub(r.sub)}>ver todos</button>}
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
          }}
          className={campo} />
        {!busca && atual && (
          <>
            <nav className="flex items-center gap-1 text-xs" aria-label="Caminho">
              <button onClick={() => (sub ? setSub(null) : abrir(null))} title="Voltar" className="rounded-md border border-borda px-1.5 py-0.5 hover:border-osso-2">←</button>
              <button onClick={() => abrir(null)} className="text-osso-2 hover:text-osso">Catálogo</button>
              <span className="text-apagado">›</span>
              <button onClick={() => setSub(null)} className={sub ? 'text-osso-2 hover:text-osso' : 'font-semibold'}>{atual.grupo}</button>
              {sub && <><span className="text-apagado">›</span><b className="truncate">{sub}</b></>}
            </nav>
            <div className="flex max-h-32 flex-wrap gap-1 overflow-y-auto">
              <Chip ativo={!sub} onClick={() => setSub(null)}>Tudo</Chip>
              {atual.subs.map((r) => <Chip key={r.sub} ativo={sub === r.sub} n={r.itens.length} onClick={() => setSub(r.sub)}>{r.sub}</Chip>)}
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
          <span className="hud ml-auto text-apagado">{quantos} itens{busca && ' · Enter usa o 1º'}</span>
          <Tamanhos valor={tam} onChange={setTam} />
        </div>
      </div>
      <div ref={lista} onScroll={() => apontar(null)} className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 pb-3">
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
                    <span className="line-clamp-2 min-h-[2lh] w-full text-[11px] leading-tight">{t.nome}</span>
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
