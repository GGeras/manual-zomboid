import { useEffect, useMemo, useRef, useState, type PointerEvent as PE } from 'react'
import { Link, useParams } from 'react-router'
import { useAuth } from '../auth'
import { Carregando, Erro, Vazio } from '../componentes/ui'
import { foraDoCatalogo, useAcoesCatalogo, useCatalogo, useNichos, useNotas, usePrevia, useSalvarNichos, useSessoes } from '../dados'
import { alternarNicho, chaveNicho, limparNicho, opcoesNichos } from '../nichos'
import { pixelParaLadrilho } from '../mapa'
import type { ItemCatalogo, NotaCatalogo, PontoMapa } from '../tipos'
import { BotaoApagar, chip, data, ETAPA, ESTADO, Nota, Ponto, Revisao } from './catalogo'

// Mapas: cada lugar de gravação (cenario.* do catálogo) com o mapa grande renderizado (pipeline/mapa_catalogo.mjs).
// Arrastar move, roda do mouse dá zoom, clique marca um ponto para anotar. As anotações vão para o catálogo
// (mesmo ciclo e mesma revisão/.txt), com o ladrilho do lugar.

const registrado = (i: ItemCatalogo) => !!i.lugar?.lugar
const travado = (i: ItemCatalogo) => /travad/i.test(i.lugar?.status ?? '')

/* ---------- lista de lugares ---------- */
// elementos que vão nos cenários (clima, chuva, neblina, sprites por família): sem mapa, ficam numa seção separada abaixo dos lugares (10/12)
function CartaoElemento({ i, fora }: { i: ItemCatalogo; fora: boolean }) {
  const { data: url } = usePrevia(i.previa_path)
  return (
    <li>
      <Link to={`/catalogo?id=${encodeURIComponent(i.id)}`} className="block overflow-hidden rounded-lg border border-borda hover:border-osso-2">
        <div className="aspect-[4/3] bg-chao">
          {!url ? <p className="grid size-full place-items-center px-4 text-center text-xs text-apagado">Sem prévia ainda</p>
            : i.previa === 'video' ? <video src={url} className="size-full object-cover" muted loop autoPlay playsInline preload="metadata" />
            : <img src={url} alt="" className="size-full object-cover" loading="lazy" />}
        </div>
        <div className="p-3">
          <h2 className="truncate font-semibold">{i.nome}</h2>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-osso-2">
            <Ponto cor={ETAPA[i.etapa].cor} />{ETAPA[i.etapa].nome} · {i.categoria}
            {i.notas_abertas > 0 && <> · {i.notas_abertas} anotaç{i.notas_abertas === 1 ? 'ão' : 'ões'}</>}
          </p>
          {fora && <p className="mt-2 flex items-center gap-2 text-[0.6875rem] text-alerta">Saiu do catálogo <BotaoApagar item={i} /></p>}
        </div>
      </Link>
    </li>
  )
}

function Cartao({ i, nichos, fora }: { i: ItemCatalogo; nichos: string[]; fora: boolean }) {
  const { data: url } = usePrevia(i.mapa ? i.previa_path : null)
  return (
    <li>
      <Link to={`/mapas/${i.id}`} className="block overflow-hidden rounded-lg border border-borda hover:border-osso-2">
        <div className="aspect-[4/3] bg-chao">
          {url ? <img src={url} alt="" className="size-full object-cover" loading="lazy" />
            : <p className="grid size-full place-items-center px-4 text-center text-xs text-apagado">Sem mapa ainda (catalogo.bat {i.id})</p>}
        </div>
        <div className="p-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="truncate font-semibold">{i.lugar?.lugar ?? i.nome}</h2>
            <span className={`hud shrink-0 ${travado(i) ? 'text-vivo' : 'text-alerta'}`}>{registrado(i) ? (travado(i) ? 'travado' : 'em construção') : 'fora do registro'}</span>
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-osso-2">
            <Ponto cor={ETAPA[i.etapa].cor} />{ETAPA[i.etapa].nome}
            {i.notas_abertas > 0 && <> · {i.notas_abertas} anotaç{i.notas_abertas === 1 ? 'ão' : 'ões'}</>}
            {i.lugar?.episodios && <> · EP {i.lugar.episodios}</>}
          </p>
          <p className="mt-1.5 flex flex-wrap gap-1">
            {nichos.length ? nichos.map((n) => <span key={n} className="hud rounded border border-borda px-1.5 py-0.5 text-osso-2">{n}</span>)
              : <span className="hud text-alerta">sem nicho definido</span>}
          </p>
          {fora && <p className="mt-2 flex items-center gap-2 text-[0.6875rem] text-alerta">Saiu do catálogo <BotaoApagar item={i} /></p>}
        </div>
      </Link>
    </li>
  )
}

/* ---------- mapa arrastável ---------- */
function Mapa({ item, notas, novo, setNovo, foco }: {
  item: ItemCatalogo; notas: NotaCatalogo[]; novo: PontoMapa | null; setNovo: (p: PontoMapa | null) => void; foco: string | null
}) {
  const m = item.mapa!
  const { data: url, isLoading } = usePrevia(item.previa_path)
  // luz do ambiente (10/12): sol alto (prévia principal), sol baixo e noite renderizados (mapa_catalogo.mjs); o controle mistura as três
  const { data: urlBaixo } = usePrevia(m.luz?.solBaixo ?? null)
  const { data: urlNoite } = usePrevia(m.luz?.noite ?? null)
  const [luz, setLuz] = useState(1)
  const opBaixo = luz >= 0.5 ? (1 - luz) * 2 : 1, opNoite = luz < 0.5 ? (0.5 - luz) * 2 : 0
  const caixa = useRef<HTMLDivElement>(null)
  const [vista, setVista] = useState({ x: 0, y: 0, s: 0 })
  const arrasto = useRef<{ x: number; y: number; vx: number; vy: number; andou: boolean } | null>(null)

  // começa com o mapa inteiro na largura da caixa
  const caber = () => {
    const c = caixa.current
    if (!c) return
    const s = Math.min(c.clientWidth / m.largura, c.clientHeight / m.altura)
    setVista({ s, x: (c.clientWidth - m.largura * s) / 2, y: (c.clientHeight - m.altura * s) / 2 })
  }
  useEffect(caber, [m.largura, m.altura]) // eslint-disable-line react-hooks/exhaustive-deps

  // roda do mouse: zoom no ponto do cursor (listener manual para poder cancelar a rolagem da página)
  useEffect(() => {
    const c = caixa.current
    if (!c) return
    const roda = (e: WheelEvent) => {
      e.preventDefault()
      const r = c.getBoundingClientRect(), cx = e.clientX - r.left, cy = e.clientY - r.top
      setVista((v) => {
        const s = Math.min(Math.max(v.s * Math.exp(-e.deltaY * 0.0015), 0.05), 2)
        return { s, x: cx - ((cx - v.x) * s) / v.s, y: cy - ((cy - v.y) * s) / v.s }
      })
    }
    c.addEventListener('wheel', roda, { passive: false })
    return () => c.removeEventListener('wheel', roda)
  }, [])

  // centraliza num pino quando a anotação é escolhida na lista
  useEffect(() => {
    const n = notas.find((x) => x.id === foco)
    const c = caixa.current
    if (!n?.ponto || !c) return
    setVista((v) => ({ ...v, x: c.clientWidth / 2 - n.ponto!.px * v.s, y: c.clientHeight / 2 - n.ponto!.py * v.s }))
  }, [foco, notas])

  const baixo = (e: PE<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    arrasto.current = { x: e.clientX, y: e.clientY, vx: vista.x, vy: vista.y, andou: false }
  }
  const move = (e: PE<HTMLDivElement>) => {
    const a = arrasto.current
    if (!a) return
    const dx = e.clientX - a.x, dy = e.clientY - a.y
    if (Math.abs(dx) + Math.abs(dy) > 4) a.andou = true
    if (a.andou) setVista((v) => ({ ...v, x: a.vx + dx, y: a.vy + dy }))
  }
  const solta = (e: PE<HTMLDivElement>) => {
    const a = arrasto.current
    arrasto.current = null
    if (!a || a.andou) return
    const r = caixa.current!.getBoundingClientRect()
    const px = (e.clientX - r.left - vista.x) / vista.s, py = (e.clientY - r.top - vista.y) / vista.s
    if (px < 0 || py < 0 || px > m.largura || py > m.altura) return
    setNovo({ px: Math.round(px), py: Math.round(py), ...pixelParaLadrilho(m, px, py) })
  }
  const zoom = (k: number) => {
    const c = caixa.current!
    const cx = c.clientWidth / 2, cy = c.clientHeight / 2
    setVista((v) => { const s = Math.min(Math.max(v.s * k, 0.05), 2); return { s, x: cx - ((cx - v.x) * s) / v.s, y: cy - ((cy - v.y) * s) / v.s } })
  }
  const abertas = notas.filter((n) => n.ponto && !n.resolvida)

  return (
    <div className="relative">
      <div ref={caixa} onPointerDown={baixo} onPointerMove={move} onPointerUp={solta} onPointerCancel={() => (arrasto.current = null)}
        className="relative h-[70dvh] cursor-grab touch-none overflow-hidden rounded-lg border border-borda bg-chao active:cursor-grabbing select-none"
        aria-label="Mapa do lugar: arraste para mover, role para zoom, clique para marcar um ponto">
        {isLoading ? <div className="grid size-full place-items-center"><Carregando /></div> : url && (
          <div className="absolute left-0 top-0 origin-top-left" style={{ width: m.largura, height: m.altura, transform: `translate(${vista.x}px, ${vista.y}px) scale(${vista.s})` }}>
            <img src={url} alt={`Mapa: ${item.nome}`} width={m.largura} height={m.altura} draggable={false} className="pointer-events-none max-w-none" />
            {urlBaixo && <img src={urlBaixo} alt="" width={m.largura} height={m.altura} draggable={false} className="pointer-events-none absolute left-0 top-0 max-w-none" style={{ opacity: opBaixo }} />}
            {urlNoite && <img src={urlNoite} alt="" width={m.largura} height={m.altura} draggable={false} className="pointer-events-none absolute left-0 top-0 max-w-none" style={{ opacity: opNoite }} />}
            {abertas.map((n, k) => (
              <span key={n.id} title={n.nota} className="absolute grid size-7 -translate-x-1/2 -translate-y-full place-items-center rounded-full rounded-bl-none border-2 border-noite font-mono text-xs font-bold text-noite"
                style={{ left: n.ponto!.px, top: n.ponto!.py, background: ESTADO[n.estado].cor, scale: String(1 / vista.s), transformOrigin: 'bottom center', outline: n.id === foco ? '3px solid white' : undefined }}>
                {k + 1}
              </span>
            ))}
            {novo && (
              <span className="absolute size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-white bg-sangue"
                style={{ left: novo.px, top: novo.py, scale: String(1 / vista.s) }} aria-label="Ponto novo" />
            )}
          </div>
        )}
      </div>
      <div className="absolute right-2 top-2 flex gap-1">
        <button onClick={() => zoom(1.4)} className={`${chip(false)} bg-noite`} aria-label="Aproximar">+</button>
        <button onClick={() => zoom(1 / 1.4)} className={`${chip(false)} bg-noite`} aria-label="Afastar">−</button>
        <button onClick={caber} className={`${chip(false)} bg-noite`}>Inteiro</button>
      </div>
      {(m.luz?.noite || m.luz?.solBaixo) && (
        <label className="mt-2 flex items-center gap-2 text-xs text-osso-2">
          <span className="hud">Luz</span> noite
          <input type="range" min={0} max={1} step={0.01} value={luz} onChange={(e) => setLuz(Number(e.target.value))} className="w-56 accent-sangue" aria-label="Luz do ambiente: da noite ao sol alto" />
          sol alto <span className="text-apagado">({luz < 0.25 ? 'noite' : luz < 0.75 ? 'sol baixo' : 'sol alto'})</span>
        </label>
      )}
      <p className="mt-1.5 text-[0.6875rem] text-apagado">Arraste para mover · roda do mouse para zoom · clique para marcar o ponto do ajuste</p>
    </div>
  )
}

/* ---------- nichos / usos do cenário (regra: CLAUDE.md 12; o Claude lê canal/cenarios-nichos.json) ---------- */
function Nichos({ item, atuais, todas, membro }: { item: ItemCatalogo; atuais: string[]; todas: string[][]; membro: number }) {
  const salvar = useSalvarNichos(membro)
  const [novo, setNovo] = useState('')
  const opcoes = useMemo(() => opcoesNichos([...todas, atuais]), [todas, atuais])
  const grava = (l: string[]) => salvar.mutate({ id: item.id, nichos: l })
  const juntar = () => { const n = limparNicho(novo); if (!n) return; if (!atuais.some((x) => chaveNicho(x) === chaveNicho(n))) grava([...atuais, opcoes.find((o) => chaveNicho(o) === chaveNicho(n)) ?? n]); setNovo('') }
  return (
    <div className="border-t border-borda pt-3">
      <h2 className="text-sm font-semibold">Nichos / usos deste cenário</h2>
      <p className="mt-0.5 text-[0.6875rem] text-apagado">Para que tipo de vídeo ele serve. O Claude usa isto para escolher o cenário certo; sem cenário para o nicho, ele pergunta antes de criar rascunhos.</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {opcoes.map((n) => {
          const on = atuais.some((x) => chaveNicho(x) === chaveNicho(n))
          return <button key={n} type="button" aria-pressed={on} disabled={salvar.isPending} onClick={() => grava(alternarNicho(atuais, n))} className={`${chip(on)} disabled:opacity-60`}>{n}</button>
        })}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); juntar() }} className="mt-2 flex gap-1.5">
        <input value={novo} onChange={(e) => setNovo(e.target.value)} maxLength={40} aria-label="Novo nicho" placeholder="Outro nicho (ex.: Vidro soprado)"
          className="min-w-0 flex-1 rounded-md border border-borda bg-chao px-3 py-1.5 text-sm placeholder:text-apagado focus:border-osso-2 focus:outline-none" />
        <button type="submit" disabled={!limparNicho(novo) || salvar.isPending} className={`${chip(false)} disabled:opacity-40`}>Adicionar</button>
      </form>
      {salvar.error && <p className="mt-1 text-sm text-sangue" role="alert">Não salvou: {salvar.error.message}</p>}
    </div>
  )
}

/* ---------- página de um lugar ---------- */
function Lugar({ item, itens, nichos }: { item: ItemCatalogo; itens: ItemCatalogo[]; nichos: Record<string, string[]> }) {
  const { membro } = useAuth()
  const { data: sessoes = [] } = useSessoes()
  const ativa = sessoes.find((x) => membro && x.autor === membro.id && !x.encerrada_em) ?? null
  const acoes = useAcoesCatalogo(membro!.id, ativa?.id ?? null)
  const { data: notas = [], isLoading } = useNotas(item.id)
  const [novo, setNovo] = useState<PontoMapa | null>(null)
  const [texto, setTexto] = useState('')
  const [foco, setFoco] = useState<string | null>(null)
  const texto_ = useRef<HTMLTextAreaElement>(null)
  const abertas = notas.filter((n) => !n.resolvida)
  const comPonto = abertas.filter((n) => n.ponto)
  const usa = useMemo(() => (item.lugar?.usa ?? []).map((id) => itens.find((i) => i.id === id)).filter((i): i is ItemCatalogo => !!i), [item, itens])
  useEffect(() => { if (novo) texto_.current?.focus() }, [novo])

  const salvar = () => {
    if (!texto.trim()) return
    acoes.anotar.mutate({ item, nota: texto, tempo: null, ponto: novo }, { onSuccess: () => { setTexto(''); setNovo(null) } })
  }
  const erro = acoes.anotar.error ?? acoes.resolver.error ?? acoes.apagar.error ?? acoes.aprovar.error

  return (
    <div>
      <p className="mb-2 text-sm"><Link to="/mapas" className="text-osso-2 underline-offset-4 hover:underline">← Mapas</Link></p>
      <Revisao membro={membro!} ativa={ativa} />
      <div className="mt-4 grid gap-5 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          {item.mapa && item.previa_path ? <Mapa item={item} notas={comPonto} novo={novo} setNovo={setNovo} foco={foco} />
            : <Vazio>Sem mapa ainda. Rode <code className="font-mono">ferramentas\catalogo.bat {item.id}</code> e depois <code className="font-mono">catalogo_central.py --previas</code>.</Vazio>}
        </div>

        <aside className="space-y-4 rounded-lg border border-borda p-4 lg:sticky lg:top-6 lg:max-h-[calc(100dvh-3rem)] lg:overflow-y-auto">
          <div>
            <h1 className="text-lg font-semibold">{item.lugar?.lugar ?? item.nome}</h1>
            <p className="hud mt-0.5 text-apagado">{item.id} · v{item.versao}</p>
            <p className="mt-2 flex items-center gap-1.5 text-xs text-osso-2"><Ponto cor={ETAPA[item.etapa].cor} /><b>{ETAPA[item.etapa].nome}</b>: {ETAPA[item.etapa].dica}</p>
          </div>

          {item.lugar?.lugar ? (
            <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
              <dt className="text-apagado">Status</dt><dd className={travado(item) ? 'font-semibold text-vivo' : 'text-alerta'}>{item.lugar.status}</dd>
              <dt className="text-apagado">Episódios</dt><dd className="font-mono">{item.lugar.episodios}</dd>
              {item.lugar.proximo && (<><dt className="text-apagado">Próximo</dt><dd>{item.lugar.proximo}</dd></>)}
            </dl>
          ) : <p className="text-xs text-apagado">Fora do registro de lugares de gravação (canal/lugares-de-gravacao.md).</p>}
          {travado(item) && <p className="rounded-md border border-vivo/40 p-2 text-xs text-vivo">Lugar travado: aprovado pelo Jose, não trocar. Anote só correção de fidelidade.</p>}

          <Nichos item={item} atuais={nichos[item.id] ?? []} todas={Object.values(nichos)} membro={membro!.id} />

          {/* anotar no ponto */}
          <form onSubmit={(e) => { e.preventDefault(); salvar() }} className="border-t border-borda pt-3">
            <label htmlFor="nota-mapa" className="text-sm font-semibold">Anotar ajuste {ativa && <span className="hud ml-1 text-sangue">· na revisão</span>}</label>
            <p className="mt-0.5 text-[0.6875rem] text-apagado">
              {novo ? <>Ponto marcado: ladrilho ({novo.x.toFixed(1)}, {novo.z.toFixed(1)}) <button type="button" onClick={() => setNovo(null)} className="underline">tirar</button></>
                : 'Clique no mapa para marcar onde (opcional).'}
            </p>
            <textarea id="nota-mapa" ref={texto_} value={texto} onChange={(e) => setTexto(e.target.value)} rows={3}
              onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); salvar() } }}
              className="mt-1 w-full rounded-md border border-borda bg-chao px-3 py-2 text-sm placeholder:text-apagado focus:border-osso-2 focus:outline-none"
              placeholder="Um ajuste por anotação. Ex.: cocho deveria ficar encostado na cerca" />
            <button type="submit" disabled={!texto.trim() || acoes.anotar.isPending} className={`${chip(true)} mt-1.5 disabled:opacity-40`}>
              Salvar <span className="font-normal opacity-70">Ctrl+Enter</span>
            </button>
          </form>

          <div>
            <button onClick={() => acoes.aprovar.mutate(item)} disabled={acoes.aprovar.isPending || item.etapa === 'aprovado'}
              className="w-full rounded-md bg-vivo px-4 py-2 text-sm font-bold text-noite disabled:opacity-40">
              {item.etapa === 'aprovado' ? `Aprovado (v${item.versao})` : abertas.length ? `Aprovar v${item.versao} e resolver ${abertas.length}` : `Aprovar v${item.versao}`}
            </button>
            {item.aprovado_por && <p className="mt-1 text-[0.6875rem] text-apagado">aprovado por {item.aprovado_por} · {data(item.aprovado_em!)}</p>}
            {erro && <p className="mt-2 text-sm text-sangue" role="alert">Não salvou: {erro.message}</p>}
          </div>

          <div className="border-t border-borda pt-3">
            <h2 className="mb-2 text-sm font-semibold">Anotações abertas <span className="font-mono text-osso-2">{abertas.length}</span></h2>
            {isLoading ? <Carregando /> : abertas.length === 0 ? <p className="text-xs text-apagado">Nenhuma.</p> : (
              <div className="space-y-2">
                {abertas.map((n) => (
                  <div key={n.id}>
                    {n.ponto && <button onClick={() => setFoco(n.id)} className="hud text-osso-2 underline-offset-4 hover:underline">pino {comPonto.indexOf(n) + 1} · ver no mapa</button>}
                    <ul><Nota n={n} minha={n.autor_nome === membro!.nome} acoes={acoes} irPara={() => {}} /></ul>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-borda pt-3">
            <h2 className="mb-2 text-sm font-semibold">Elementos do catálogo neste lugar <span className="font-mono text-osso-2">{usa.length}</span></h2>
            {usa.length === 0 ? <p className="text-xs text-apagado">Nenhum item do catálogo achado no código (o resto são sprites do jogo).</p> : (
              <ul className="space-y-1 text-sm">
                {usa.map((u) => (
                  <li key={u.id}>
                    <Link to={`/catalogo?id=${encodeURIComponent(u.id)}`} className="flex items-center gap-2 rounded px-1.5 py-1 hover:bg-chao">
                      <Ponto cor={ETAPA[u.etapa].cor} /><span className="truncate">{u.id}</span>
                      <span className="hud ml-auto shrink-0 text-apagado">{ETAPA[u.etapa].nome}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}

export function Mapas() {
  const { id } = useParams()
  const { data: itens, isLoading, error } = useCatalogo()
  const { data: nichos = {} } = useNichos()
  const [filtro, setFiltro] = useState<string | null>(null)
  const lugares = useMemo(() => (itens ?? []).filter((i) => i.categoria === 'cenario')
    .sort((a, b) => Number(registrado(b)) - Number(registrado(a)) || Number(!!b.mapa) - Number(!!a.mapa) || a.id.localeCompare(b.id)), [itens])
  if (isLoading) return <Carregando />
  if (error) return <Erro erro={error} />
  if (id) {
    const item = lugares.find((i) => i.id === id)
    return item ? <Lugar item={item} itens={itens!} nichos={nichos} /> : <Vazio>Lugar não encontrado. <Link to="/mapas" className="underline">Voltar</Link>.</Vazio>
  }
  const doNicho = (i: ItemCatalogo) => !filtro || (nichos[i.id] ?? []).some((n) => chaveNicho(n) === chaveNicho(filtro))
  // lugar = cenário com mapa ou no registro; o resto do cenário (sprites, raio) e o clima vão para "Elementos dos cenários", abaixo
  const lugar = (i: ItemCatalogo) => registrado(i) || !!i.mapa
  const fora = foraDoCatalogo(itens ?? [])
  const reg = lugares.filter(registrado).filter(doNicho), resto = lugares.filter((i) => !registrado(i) && lugar(i)).filter(doNicho)
  const elementos = (itens ?? []).filter((i) => i.categoria === 'clima' || (i.categoria === 'cenario' && !lugar(i)))
    .sort((a, b) => a.categoria.localeCompare(b.categoria) || a.nome.localeCompare(b.nome))
  const usados = opcoesNichos(Object.values(nichos)).filter((n) => Object.values(nichos).some((l) => l.some((x) => chaveNicho(x) === chaveNicho(n))))
  return (
    <div>
      <h1 className="text-xl font-semibold">Mapas</h1>
      <p className="mt-1 text-sm text-osso-2">Lugares de gravação: mapa grande de cada um, status e elementos. Clique num lugar para arrastar o mapa e anotar no ponto. Abaixo, os elementos que entram nos cenários (clima, neblina, sprites).</p>
      <div className="mt-3 flex flex-wrap items-center gap-1.5" role="group" aria-label="Filtrar por nicho">
        <span className="hud text-apagado">Nicho</span>
        <button onClick={() => setFiltro(null)} aria-pressed={!filtro} className={chip(!filtro)}>Todos</button>
        {usados.map((n) => <button key={n} onClick={() => setFiltro(filtro === n ? null : n)} aria-pressed={filtro === n} className={chip(filtro === n)}>{n}</button>)}
      </div>
      {filtro && reg.length + resto.length === 0 && <p className="mt-3 rounded-md border border-alerta/50 p-3 text-sm text-alerta">Nenhum cenário adaptado a “{filtro}”. Vídeo desse nicho: o Claude pergunta antes de criar rascunhos.</p>}
      <h2 className="hud mt-5 mb-2 text-apagado">No registro ({reg.length})</h2>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{reg.map((i) => <Cartao key={i.id} i={i} nichos={nichos[i.id] ?? []} fora={fora.has(i.id)} />)}</ul>
      {resto.length > 0 && (<>
        <h2 className="hud mt-6 mb-2 text-apagado">Outros cenários do código ({resto.length})</h2>
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{resto.map((i) => <Cartao key={i.id} i={i} nichos={nichos[i.id] ?? []} fora={fora.has(i.id)} />)}</ul>
      </>)}
      {!filtro && elementos.length > 0 && (<>
        <h2 className="hud mt-8 mb-1 text-apagado">Elementos dos cenários ({elementos.length})</h2>
        <p className="mb-2 text-xs text-apagado">Clima, chuva, neblina e sprites do jogo que entram nos lugares. Clique para revisar no catálogo.</p>
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{elementos.map((i) => <CartaoElemento key={i.id} i={i} fora={fora.has(i.id)} />)}</ul>
      </>)}
    </div>
  )
}
