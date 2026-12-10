import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useAuth } from '../auth'
import { useCatalogo, useNichos } from '../dados'
import { opcoesNichos } from '../nichos'
import type { ItemCatalogo } from '../tipos'
import {
  abrirParede, avisos, bordaValida, chaveParede, colocar, conflito, definirAndares, desfazer, duplicar, girar,
  iniciarHistorico, lerCena, linhaParede, bordasDaLinha, mover, novaCena, objetoNoTile, pintarPiso, redimensionar,
  redimensionarTerreno, refazer, registrar, remover, type Cena, type Historico, type Luz, type Rot,
} from '../sandbox/cena'
import * as guardar from '../sandbox/guardar'
import { MARCADOR, TEXTURAS_PAREDE, TEXTURAS_PISO } from '../sandbox/montador'
import { aoCarregarSprite, modeloDoItem, spriteTile, tamanhoDoModelo } from '../sandbox/modelos'
import { Visor, type Ponto, type Previa } from '../sandbox/visor'
import type * as THREE from 'three'

type Ferramenta = 'selecionar' | 'piso' | 'parede' | 'porta' | 'janela' | 'objeto' | 'apagar'
const FERRAMENTAS: { id: Ferramenta; nome: string; tecla: string; dica: string }[] = [
  { id: 'selecionar', nome: 'Selec.', tecla: '1', dica: 'Clique para selecionar; arraste para mover' },
  { id: 'piso', nome: 'Piso', tecla: '2', dica: 'Arraste para pintar uma área' },
  { id: 'parede', nome: 'Parede', tecla: '3', dica: 'Arraste de um canto a outro do grid' },
  { id: 'porta', nome: 'Porta', tecla: '4', dica: 'Clique numa parede (de novo tira)' },
  { id: 'janela', nome: 'Janela', tecla: '5', dica: 'Clique numa parede (de novo tira)' },
  { id: 'objeto', nome: 'Objeto', tecla: '6', dica: 'Escolha no catálogo e clique no grid; R gira' },
  { id: 'apagar', nome: 'Apagar', tecla: '7', dica: 'Clique em objeto/parede; arraste para tirar piso' },
]
const CATEGORIAS: [string, string][] = [
  ['movel', 'Móveis'], ['objeto', 'Objetos'], ['veiculo', 'Veículos'], ['animal', 'Animais'],
  ['personagem', 'Personagens'], ['zumbi', 'Zumbis'], ['modelo', 'Modelos'],
]
/** Ocupação inicial por categoria (ajustável no painel). */
const TAMANHO: Record<string, [number, number]> = { veiculo: [2, 4] }

type Arrasto =
  | { tipo: 'piso' | 'apagar-piso'; a: { x: number; z: number } }
  | { tipo: 'parede'; a: { x: number; z: number } }
  | { tipo: 'mover'; uid: string; dx: number; dz: number }

export function Sandbox() {
  const [hist, setHist] = useState<Historico>(() => iniciarHistorico(novaCena()))
  const cena = hist.atual
  const [id, setId] = useState(() => guardar.novoId())
  const [salvo, setSalvo] = useState<Cena | null>(null)
  const [ferr, setFerr] = useState<Ferramenta>('selecionar')
  const [texPiso, setTexPiso] = useState('madeira')
  const [texParede, setTexParede] = useState('siding')
  const [item, setItem] = useState<ItemCatalogo | null>(null)
  const [rot, setRot] = useState<Rot>(0)
  const [sel, setSel] = useState<string | null>(null)
  const [andar, setAndar] = useState(0)
  const [ponto, setPonto] = useState<Ponto | null>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const visor = useRef<Visor | null>(null)
  const arrasto = useRef<Arrasto | null>(null)

  const { membro } = useAuth()
  const { data: itens = [] } = useCatalogo()
  const { data: nichos = {} } = useNichos()
  const porId = useMemo(() => new Map(itens.map((i) => [i.id, i])), [itens])
  const lista = useMemo(() => avisos(cena, (i) => porId.get(i)?.etapa), [cena, porId])

  const aplicar = useCallback((c: Cena, erro?: string | null) => {
    if (erro) { setMsg(erro); return }
    setHist((h) => registrar(h, c))
  }, [])

  // visor
  useEffect(() => {
    const v = new Visor(canvas.current!)
    visor.current = v
    return () => { v.descartar(); visor.current = null }
  }, [])
  // malhas do jogo: baixa sob demanda; enquanto não chega (ou não existe), fica o marcador
  const [modelos, setModelos] = useState<ReadonlyMap<string, THREE.Object3D | null>>(new Map())
  const pedidos = useRef(new Set<string>())
  const pedirModelo = useCallback((id: string) => {
    if (pedidos.current.has(id) || !porId.has(id)) return
    pedidos.current.add(id)
    modeloDoItem(porId.get(id)!).then((m) => setModelos((a) => new Map(a).set(id, m)))
  }, [porId])
  useEffect(() => { for (const o of cena.objetos) pedirModelo(o.item) }, [cena.objetos, pedirModelo])
  useEffect(() => { if (item) pedirModelo(item.id) }, [item, pedirModelo])
  /** Ocupação inicial: a da malha (se já carregou), senão a padrão da categoria. */
  const tamanhoInicial = (i: ItemCatalogo): [number, number] => {
    const m = modelos.get(i.id)
    return m ? tamanhoDoModelo(m) : TAMANHO[i.categoria] ?? [1, 1]
  }

  // sprites de piso/parede chegam aos poucos: cada um que chega remonta a cena
  const [spritesVersao, setSpritesVersao] = useState(0)
  useEffect(() => aoCarregarSprite(() => setSpritesVersao((v) => v + 1)), [])

  useEffect(() => {
    visor.current?.atualizar(cena, andar, { selecionado: sel, modelo: (o) => modelos.get(o.item)?.clone() ?? null, sprite: spriteTile })
  }, [cena, andar, sel, modelos, spritesVersao])
  useEffect(() => { if (andar >= cena.andares) setAndar(cena.andares - 1) }, [cena.andares, andar])
  useEffect(() => { if (sel && !cena.objetos.some((o) => o.uid === sel)) setSel(null) }, [cena, sel])
  useEffect(() => { if (!msg) return; const t = setTimeout(() => setMsg(null), 2500); return () => clearTimeout(t) }, [msg])

  const objSel = cena.objetos.find((o) => o.uid === sel) ?? null
  const temParede = (b: Ponto['borda']) => cena.paredes.some((p) => chaveParede(p.x, p.z, p.andar, p.lado) === chaveParede(b.x, b.z, andar, b.lado))

  // ---------- ponteiro ----------
  function previa(p: Ponto | null): Previa {
    if (!p) return null
    const a = arrasto.current
    if (a?.tipo === 'piso' || a?.tipo === 'apagar-piso') {
      const tiles = []
      for (let x = Math.min(a.a.x, p.tile.x); x <= Math.max(a.a.x, p.tile.x); x++)
        for (let z = Math.min(a.a.z, p.tile.z); z <= Math.max(a.a.z, p.tile.z); z++) tiles.push({ x, z })
      return { tipo: 'tiles', tiles, ok: a.tipo === 'piso' }
    }
    if (a?.tipo === 'parede') {
      const bordas = bordasDaLinha(a.a, p.vertice).filter((b) => bordaValida(cena, b.x, b.z, b.lado))
      return { tipo: 'bordas', bordas, ok: true }
    }
    if (a?.tipo === 'mover') {
      const o = cena.objetos.find((x) => x.uid === a.uid)!
      const n = { ...o, x: p.tile.x - a.dx, z: p.tile.z - a.dz }
      return { tipo: 'objeto', obj: n, ok: !conflito(cena, n, o.uid) }
    }
    if (ferr === 'objeto' && item) {
      const [w, d] = tamanhoInicial(item)
      const n = { x: p.tile.x, z: p.tile.z, w, d, rot, andar }
      return { tipo: 'objeto', obj: n, ok: !conflito(cena, n) }
    }
    if (ferr === 'porta' || ferr === 'janela' || (ferr === 'apagar' && !p.uid && temParede(p.borda)))
      return { tipo: 'bordas', bordas: [p.borda], ok: temParede(p.borda) && ferr !== 'apagar' }
    if (ferr === 'piso' || ferr === 'apagar') return { tipo: 'tiles', tiles: [p.tile], ok: ferr === 'piso' }
    return null
  }

  function onDown(e: React.PointerEvent) {
    if (e.button !== 0) return
    const p = visor.current?.apontar(e)
    if (!p) return
    ;(e.target as Element).setPointerCapture(e.pointerId)
    switch (ferr) {
      case 'piso': arrasto.current = { tipo: 'piso', a: p.tile }; break
      case 'parede': arrasto.current = { tipo: 'parede', a: p.vertice }; break
      case 'porta': case 'janela':
        if (temParede(p.borda)) aplicar(abrirParede(cena, p.borda.x, p.borda.z, andar, p.borda.lado, ferr))
        else setMsg('Clique numa parede')
        break
      case 'objeto': {
        if (!item) { setMsg('Escolha um item no catálogo'); break }
        const [w, d] = tamanhoInicial(item)
        const r = colocar(cena, { item: item.id, categoria: item.categoria, x: p.tile.x, z: p.tile.z, andar, rot, w, d })
        aplicar(r.cena, r.erro)
        break
      }
      case 'apagar':
        if (p.uid) aplicar(remover(cena, p.uid))
        else if (temParede(p.borda)) {
          const b = p.borda
          aplicar(linhaParede(cena, b, b.lado === 'n' ? { x: b.x + 1, z: b.z } : { x: b.x, z: b.z + 1 }, andar, null))
        } else arrasto.current = { tipo: 'apagar-piso', a: p.tile }
        break
      case 'selecionar': {
        const o = p.uid ? cena.objetos.find((x) => x.uid === p.uid) : objetoNoTile(cena, p.tile.x, p.tile.z, andar)
        setSel(o?.uid ?? null)
        if (o) arrasto.current = { tipo: 'mover', uid: o.uid, dx: p.tile.x - o.x, dz: p.tile.z - o.z }
      }
    }
    visor.current?.mostrarPrevia(previa(p))
  }

  function onMove(e: React.PointerEvent) {
    const p = visor.current?.apontar(e) ?? null
    setPonto(p)
    visor.current?.mostrarPrevia(previa(p))
  }

  function onUp(e: React.PointerEvent) {
    const a = arrasto.current
    arrasto.current = null
    const p = visor.current?.apontar(e)
    if (a && p) {
      if (a.tipo === 'piso') aplicar(pintarPiso(cena, a.a, p.tile, andar, texPiso))
      else if (a.tipo === 'apagar-piso') aplicar(pintarPiso(cena, a.a, p.tile, andar, null))
      else if (a.tipo === 'parede') aplicar(linhaParede(cena, a.a, p.vertice, andar, texParede))
      else if (a.tipo === 'mover') {
        const o = cena.objetos.find((x) => x.uid === a.uid)
        const x = p.tile.x - a.dx, z = p.tile.z - a.dz
        if (o && (o.x !== x || o.z !== z)) { const r = mover(cena, a.uid, x, z); aplicar(r.cena, r.erro) }
      }
    }
    visor.current?.mostrarPrevia(previa(p ?? null))
  }

  // ---------- teclado ----------
  useEffect(() => {
    function tecla(e: KeyboardEvent) {
      const alvo = e.target as HTMLElement
      if (alvo.closest('input, select, textarea')) return
      const k = e.key.toLowerCase()
      if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); setHist(e.shiftKey ? refazer : desfazer); return }
      if ((e.ctrlKey || e.metaKey) && k === 'y') { e.preventDefault(); setHist(refazer); return }
      if ((e.ctrlKey || e.metaKey) && k === 'd' && sel) { e.preventDefault(); const r = duplicar(cena, sel); aplicar(r.cena, r.erro); if (r.uid) setSel(r.uid); return }
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const f = FERRAMENTAS.find((x) => x.tecla === k)
      if (f) { setFerr(f.id); return }
      if (k === 'r') {
        if (sel && ferr === 'selecionar') { const r = girar(cena, sel); aplicar(r.cena, r.erro) }
        else setRot((r) => ((r + 1) % 4) as Rot)
      } else if ((k === 'delete' || k === 'backspace') && sel) aplicar(remover(cena, sel))
      else if (k === 'escape') { setSel(null); arrasto.current = null; visor.current?.mostrarPrevia(null) }
      else if (k === 'q') visor.current?.girarVista(1)
      else if (k === 'e') visor.current?.girarVista(-1)
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [cena, sel, ferr, aplicar])

  // ---------- arquivo ----------
  const naoSalvo = salvo !== cena
  const [salvando, setSalvando] = useState(false)
  async function salvarAgora() {
    if (salvando) return
    setSalvando(true)
    try {
      const r = await guardar.salvar(id, cena, membro?.id ?? null)
      setId(r.id); setSalvo(cena)
      setMsg(r.onde === 'banco' ? 'Salvo na Central' : 'Salvo neste navegador (tabela do banco ainda não criada)')
    } catch (e) { setMsg((e as Error).message) } finally { setSalvando(false) }
  }
  function carregar(c: Cena, novoId: string) {
    setHist(iniciarHistorico(c)); setId(novoId); setSalvo(c); setSel(null); setAndar(0)
    if (c.camera) setTimeout(() => visor.current?.usarCamera(c.camera!), 0)
  }
  function importar(f: File) {
    f.text().then((t) => carregar(lerCena(t), guardar.novoId())).catch((e: Error) => setMsg(e.message))
  }

  const dica = FERRAMENTAS.find((f) => f.id === ferr)!.dica
  const vazio = !cena.pisos.length && !cena.paredes.length && !cena.objetos.length

  return (
    <div className="flex h-[calc(100dvh-8rem)] min-h-[560px] flex-col overflow-hidden rounded-lg border border-borda lg:h-[calc(100dvh-5rem)]">
      {/* barra de cima */}
      <div className="flex flex-wrap items-center gap-2 border-b border-borda px-3 py-2">
        <input
          aria-label="Nome do cenário" value={cena.nome} maxLength={60}
          onChange={(e) => setHist((h) => ({ ...h, atual: { ...h.atual, nome: e.target.value } }))}
          className="w-48 rounded bg-transparent px-1 py-0.5 text-sm font-semibold hover:bg-chao focus:bg-chao"
        />
        <span className="hud text-apagado">{naoSalvo ? 'não salvo' : 'salvo'}</span>
        <span className="flex-1" />
        <Botao titulo="Desfazer (Ctrl+Z)" onClick={() => setHist(desfazer)} off={!hist.passado.length}>↶</Botao>
        <Botao titulo="Refazer (Ctrl+Y)" onClick={() => setHist(refazer)} off={!hist.futuro.length}>↷</Botao>
        <Campo rotulo="Andar">
          <select value={andar} onChange={(e) => setAndar(+e.target.value)} className="bg-transparent">
            {Array.from({ length: cena.andares }, (_, i) => <option key={i} value={i} className="bg-noite">{i}</option>)}
          </select>
          <button title="Mais um andar" className="px-1 text-osso-2 hover:text-osso" onClick={() => { aplicar(definirAndares(cena, cena.andares + 1)); setAndar(cena.andares) }}>+</button>
        </Campo>
        <Campo rotulo="Terreno">
          <NumTerreno valor={cena.largura} onChange={(v) => aplicar(redimensionarTerreno(cena, v, cena.profundidade))} />
          ×
          <NumTerreno valor={cena.profundidade} onChange={(v) => aplicar(redimensionarTerreno(cena, cena.largura, v))} />
        </Campo>
        <Campo rotulo="Luz">
          <select value={cena.luz} onChange={(e) => aplicar({ ...cena, luz: e.target.value as Luz })} className="bg-transparent">
            <option value="dia" className="bg-noite">Dia</option>
            <option value="entardecer" className="bg-noite">Entardecer</option>
            <option value="noite" className="bg-noite">Noite</option>
          </select>
        </Campo>
        <Campo rotulo="Nicho">
          <select value={cena.nicho ?? ''} onChange={(e) => aplicar({ ...cena, nicho: e.target.value || null })} className="max-w-36 bg-transparent">
            <option value="" className="bg-noite">—</option>
            {opcoesNichos(Object.values(nichos)).map((n) => <option key={n} className="bg-noite">{n}</option>)}
          </select>
        </Campo>
        <Arquivo
          onNovo={() => carregar(novaCena(), guardar.novoId())}
          onAbrir={(r) => guardar.abrir(r).then((c) => carregar(c, r.id)).catch((e: Error) => setMsg(e.message))}
          onErro={setMsg}
          onImportar={importar}
          onExportar={() => guardar.baixarJSON(cena)}
        />
        <button onClick={salvarAgora} disabled={salvando} className="rounded-md bg-osso px-3 py-1 text-sm font-semibold text-noite hover:bg-osso-2 disabled:opacity-60">{salvando ? 'Salvando…' : 'Salvar'}</button>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-[64px_minmax(0,1fr)_220px]">
        {/* ferramentas */}
        <div className="flex flex-col gap-1 overflow-y-auto border-r border-borda p-1.5">
          {FERRAMENTAS.map((f) => (
            <button
              key={f.id} onClick={() => setFerr(f.id)} title={`${f.dica} (${f.tecla})`}
              className={`rounded-md px-1 py-2 text-[11px] font-semibold ${ferr === f.id ? 'bg-osso text-noite' : 'text-osso-2 hover:bg-chao'}`}
            >
              <span className="hud block text-[10px] opacity-60">{f.tecla}</span>{f.nome}
            </button>
          ))}
          <div className="mt-auto border-t border-borda pt-1">
            <button className="w-full rounded-md px-1 py-1.5 text-[11px] text-osso-2 hover:bg-chao" title="Guarda a câmera atual como o take do cenário"
              onClick={() => { const c = visor.current?.lerCamera(); if (c) { aplicar({ ...cena, camera: c }); setMsg('Câmera guardada') } }}>Guardar câmera</button>
            <button className="w-full rounded-md px-1 py-1.5 text-[11px] text-osso-2 hover:bg-chao disabled:opacity-40" disabled={!cena.camera}
              onClick={() => cena.camera && visor.current?.usarCamera(cena.camera)}>Ir à câmera</button>
          </div>
        </div>

        {/* visor */}
        <div className="relative min-w-0 bg-chao">
          <canvas
            ref={canvas} className="block size-full touch-none" onContextMenu={(e) => e.preventDefault()}
            onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
            onPointerLeave={() => { setPonto(null); if (!arrasto.current) visor.current?.mostrarPrevia(null) }}
          />
          {vazio && (
            <div className="pointer-events-none absolute inset-x-0 top-4 text-center">
              <p className="text-sm font-semibold">Comece pelo piso ou escolha um item do catálogo</p>
              <p className="hud mt-1 text-apagado">tudo encaixa no tile · R gira · Del apaga · botão direito gira a vista · roda dá zoom</p>
            </div>
          )}
          {msg && <p role="status" className="absolute left-1/2 top-3 -translate-x-1/2 rounded bg-sangue px-3 py-1 text-sm font-semibold text-noite">{msg}</p>}
          <div className="absolute bottom-2 right-2 flex gap-1">
            <Botao titulo="Girar vista (Q)" onClick={() => visor.current?.girarVista(1)}>⟲</Botao>
            <Botao titulo="Aproximar" onClick={() => visor.current?.zoom(0.8)}>+</Botao>
            <Botao titulo="Afastar" onClick={() => visor.current?.zoom(1.25)}>−</Botao>
            <Botao titulo="Vista isométrica" onClick={() => visor.current?.vistaIso()}>Iso</Botao>
          </div>
        </div>

        {/* painel direito */}
        <div className="flex min-h-0 flex-col border-l border-borda">
          {ferr === 'piso' || ferr === 'parede' ? (
            <Texturas
              titulo={ferr === 'piso' ? 'Piso' : 'Parede'}
              opcoes={ferr === 'piso' ? TEXTURAS_PISO : TEXTURAS_PAREDE}
              valor={ferr === 'piso' ? texPiso : texParede}
              onChange={ferr === 'piso' ? setTexPiso : setTexParede}
            />
          ) : (
            <PainelCatalogo itens={itens} item={item} onEscolher={(i) => { setItem(i); setFerr('objeto') }} />
          )}
          <div className="border-t border-borda p-3 text-sm">
            <p className="hud mb-1 text-osso-2">Propriedades</p>
            {objSel ? (
              <div className="space-y-1.5">
                <p className="truncate font-semibold" title={objSel.item}>{porId.get(objSel.item)?.nome ?? objSel.item}</p>
                <p className="hud text-apagado">{objSel.categoria} · tile {objSel.x},{objSel.z} · {objSel.rot * 90}°</p>
                <div className="flex items-center gap-1 text-xs text-osso-2">
                  Ocupa
                  <NumTerreno valor={objSel.w} max={20} onChange={(v) => { const r = redimensionar(cena, objSel.uid, v, objSel.d); aplicar(r.cena, r.erro) }} />×
                  <NumTerreno valor={objSel.d} max={20} onChange={(v) => { const r = redimensionar(cena, objSel.uid, objSel.w, v); aplicar(r.cena, r.erro) }} />
                </div>
                <div className="flex gap-1">
                  <Botao titulo="Girar (R)" onClick={() => { const r = girar(cena, objSel.uid); aplicar(r.cena, r.erro) }}>Girar</Botao>
                  <Botao titulo="Duplicar (Ctrl+D)" onClick={() => { const r = duplicar(cena, objSel.uid); aplicar(r.cena, r.erro); if (r.uid) setSel(r.uid) }}>Duplicar</Botao>
                  <Botao titulo="Apagar (Del)" onClick={() => aplicar(remover(cena, objSel.uid))}>Apagar</Botao>
                </div>
              </div>
            ) : ferr === 'objeto' && item ? (
              <p className="text-xs text-osso-2">Colocando <b>{item.nome}</b> · {rot * 90}° (R gira)</p>
            ) : <p className="text-xs text-apagado">Selecione algo no cenário</p>}
          </div>
        </div>
      </div>

      {/* status */}
      <div className="hud flex flex-wrap gap-4 border-t border-borda px-3 py-1.5 text-apagado">
        <span>{ponto ? `Tile ${ponto.tile.x}, ${ponto.tile.z}` : 'Tile —'}</span>
        <span>{cena.objetos.length} objetos · {cena.paredes.length} paredes · {cena.pisos.length} pisos</span>
        <span>Andar {andar}</span>
        <span className="hidden md:inline">{dica}</span>
        <span className="flex-1" />
        <span title={lista.map((a) => a.texto).join('\n')} className={lista.length ? 'text-alerta' : ''}>
          {lista.length ? `${lista.length} aviso(s): ${lista[0].texto}${lista.length > 1 ? '…' : ''}` : 'sem avisos'}
        </span>
      </div>
    </div>
  )
}

function Botao({ titulo, onClick, off, children }: { titulo: string; onClick: () => void; off?: boolean; children: ReactNode }) {
  return (
    <button title={titulo} aria-label={titulo} onClick={onClick} disabled={off}
      className="rounded-md border border-borda bg-noite/80 px-2 py-1 text-xs text-osso hover:border-osso-2 disabled:opacity-40">
      {children}
    </button>
  )
}

function Campo({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <label className="flex items-center gap-1 rounded-md border border-borda px-2 py-1 text-xs">
      <span className="text-apagado">{rotulo}</span>{children}
    </label>
  )
}

/** Número que só aplica ao sair do campo ou com Enter (não refaz a cena a cada tecla). */
function NumTerreno({ valor, onChange, max = 100 }: { valor: number; onChange: (v: number) => void; max?: number }) {
  const [t, setT] = useState(String(valor))
  useEffect(() => setT(String(valor)), [valor])
  const ok = () => { const v = Number(t); if (Number.isFinite(v) && v >= 1 && v !== valor) onChange(Math.min(max, v)); else setT(String(valor)) }
  return (
    <input value={t} inputMode="numeric" onChange={(e) => setT(e.target.value.replace(/\D/g, ''))} onBlur={ok}
      onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
      className="w-8 rounded bg-transparent text-center hover:bg-chao focus:bg-chao" />
  )
}

function Texturas({ titulo, opcoes, valor, onChange }: { titulo: string; opcoes: Record<string, { nome: string; cor: string }>; valor: string; onChange: (v: string) => void }) {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto p-3">
      <p className="mb-2 text-sm font-semibold">{titulo}</p>
      <p className="hud mb-2 text-apagado">sprites do jogo (paleta dos cenários do canal)</p>
      <ul className="grid grid-cols-2 gap-1.5">
        {Object.entries(opcoes).map(([id, t]) => (
          <li key={id}>
            <button onClick={() => onChange(id)}
              className={`flex w-full items-center gap-2 rounded-md border px-2 py-1.5 text-xs ${valor === id ? 'border-osso' : 'border-borda hover:border-osso-2'}`}>
              <span className="size-4 shrink-0 rounded-sm" style={{ background: t.cor }} />{t.nome}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PainelCatalogo({ itens, item, onEscolher }: { itens: ItemCatalogo[]; item: ItemCatalogo | null; onEscolher: (i: ItemCatalogo) => void }) {
  const [cat, setCat] = useState('movel')
  const [busca, setBusca] = useState('')
  const [soAprovados, setSoAprovados] = useState(true)
  const contagem = useMemo(() => {
    const m: Record<string, number> = {}
    for (const i of itens) if (!soAprovados || i.etapa === 'aprovado') m[i.categoria] = (m[i.categoria] ?? 0) + 1
    return m
  }, [itens, soAprovados])
  const filtrados = useMemo(() => {
    const b = busca.trim().toLowerCase()
    return itens.filter((i) => (b ? MARCADOR[i.categoria] && (i.nome.toLowerCase().includes(b) || i.id.toLowerCase().includes(b)) : i.categoria === cat)
      && (!soAprovados || i.etapa === 'aprovado'))
  }, [itens, cat, busca, soAprovados])
  return (
    <div className="flex min-h-0 flex-1 flex-col p-3">
      <p className="mb-2 text-sm font-semibold">Catálogo</p>
      <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar item"
        className="mb-1.5 rounded-md border border-borda bg-transparent px-2 py-1 text-xs" />
      <label className="mb-2 flex items-center gap-1.5 text-xs text-osso-2">
        <input type="checkbox" checked={soAprovados} onChange={(e) => setSoAprovados(e.target.checked)} />Só aprovados
      </label>
      {!busca && (
        <div className="mb-2 flex flex-wrap gap-1">
          {CATEGORIAS.map(([id, nome]) => (
            <button key={id} onClick={() => setCat(id)}
              className={`rounded px-1.5 py-0.5 text-[11px] ${cat === id ? 'bg-osso text-noite' : 'text-osso-2 hover:bg-chao'}`}>
              {nome} <span className="opacity-60">{contagem[id] ?? 0}</span>
            </button>
          ))}
        </div>
      )}
      <ul className="min-h-0 flex-1 space-y-0.5 overflow-y-auto">
        {filtrados.slice(0, 300).map((i) => (
          <li key={i.id}>
            <button onClick={() => onEscolher(i)} title={`${i.nome} (${i.id})`}
              className={`w-full truncate rounded px-1.5 py-1 text-left text-xs ${item?.id === i.id ? 'bg-osso text-noite' : 'hover:bg-chao'}`}>
              {i.nome}
            </button>
          </li>
        ))}
        {!filtrados.length && <li className="px-1.5 py-2 text-xs text-apagado">Nada aqui{soAprovados ? ' aprovado' : ''}.</li>}
      </ul>
    </div>
  )
}

function Arquivo({ onNovo, onAbrir, onImportar, onExportar, onErro }: {
  onNovo: () => void; onAbrir: (r: guardar.Resumo) => void; onImportar: (f: File) => void; onExportar: () => void; onErro: (m: string) => void
}) {
  const [aberto, setAberto] = useState(false)
  const [salvos, setSalvos] = useState<guardar.Resumo[] | null>(null)
  const arq = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (!aberto) return
    let vivo = true
    setSalvos(null)
    guardar.listar().then((l) => vivo && setSalvos(l)).catch((e: Error) => { onErro(e.message); if (vivo) setSalvos([]) })
    return () => { vivo = false }
  }, [aberto, onErro])
  const item = 'block w-full px-3 py-1.5 text-left text-sm hover:bg-chao'
  return (
    <div className="relative">
      <button onClick={() => setAberto((a) => !a)} className="rounded-md border border-borda px-2 py-1 text-xs hover:border-osso-2" aria-expanded={aberto}>Arquivo ▾</button>
      <input ref={arq} type="file" accept=".json,application/json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) onImportar(f); e.target.value = '' }} />
      {aberto && (
        <div className="absolute right-0 z-10 mt-1 w-60 rounded-md border border-borda bg-noite py-1 shadow-lg" onMouseLeave={() => setAberto(false)}>
          <button className={item} onClick={() => { onNovo(); setAberto(false) }}>Novo cenário</button>
          <button className={item} onClick={() => { arq.current?.click(); setAberto(false) }}>Importar JSON…</button>
          <button className={item} onClick={() => { onExportar(); setAberto(false) }}>Exportar JSON</button>
          <p className="hud border-t border-borda px-3 pb-1 pt-2 text-apagado">cenários salvos</p>
          {salvos === null ? <p className="px-3 py-1.5 text-sm text-apagado">Carregando…</p>
            : salvos.length ? salvos.map((s) => (
            <div key={`${s.onde}:${s.id}`} className="flex items-center hover:bg-chao">
              <button className="flex-1 truncate px-3 py-1.5 text-left text-sm" onClick={() => { onAbrir(s); setAberto(false) }}>
                {s.nome}{s.onde === 'navegador' && <span className="hud ml-1 text-apagado">navegador</span>}
              </button>
              <button className="px-2 text-apagado hover:text-sangue" title="Apagar" onClick={() => {
                if (confirm(`Apagar "${s.nome}"? Não dá para desfazer.`)) guardar.apagar(s).then(() => setAberto(false)).catch((e: Error) => onErro(e.message))
              }}>×</button>
            </div>
          )) : <p className="px-3 py-1.5 text-sm text-apagado">Nenhum ainda</p>}
        </div>
      )}
    </div>
  )
}
