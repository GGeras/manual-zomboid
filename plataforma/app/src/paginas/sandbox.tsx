import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useAuth } from '../auth'
import { useCatalogo, useNichos } from '../dados'
import { opcoesNichos } from '../nichos'
import type { ItemCatalogo } from '../tipos'
import {
  CLIMAS, LUGARES, TERRENO_LUGAR, type Clima,
  abrirParede, avisos, bordaValida, chaveParede, colocar, conflito, definirAndares, desfazer, definirAnimacao, duplicar, girar,
  iniciarHistorico, lerCena, linhaParede, bordasDaLinha, mover, novaCena, objetoNoTile, pintarPiso, redimensionar,
  redimensionarTerreno, refazer, registrar, remover, comHora, type Cena, type Historico, type Rot,
  tamanhoGirado,
} from '../sandbox/cena'
import * as guardar from '../sandbox/guardar'
import { combina, comRecente, grupoDoItem, lerRecentes, nomeCurto } from '../sandbox/catalogo'
import { MARCADOR, TEXTURAS_PAREDE, TEXTURAS_PISO } from '../sandbox/montador'
import { Miniatura, MiniaturaItem } from '../sandbox/miniatura'
import { estadoSol, formatarHora, NASCER, POR } from '../sandbox/sol'
import { animacoesDaFigura, aoCarregarSprite, carregarLugar, modeloDoItem, pecaParada, spriteTile, tamanhoDoModelo } from '../sandbox/modelos'
import { ALTURA_ANDAR } from '../sandbox/montador'
import { Visor, type Ponto, type Previa } from '../sandbox/visor'
import type * as THREE from 'three'

type Ferramenta = 'selecionar' | 'piso' | 'parede' | 'porta' | 'janela' | 'objeto' | 'apagar'
type DefFerramenta = { id: Ferramenta; nome: string; tecla: string; dica: string; grupo: string; icone: ReactNode }
const ic = (d: string) => <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
const FERRAMENTAS: DefFerramenta[] = [
  { id: 'selecionar', nome: 'Selecionar', tecla: '1', grupo: 'Editar', dica: 'Clique num objeto para selecionar; arraste para mover', icone: ic('M5 3l13 8-6 1.5L9 19z') },
  { id: 'piso', nome: 'Piso', tecla: '2', grupo: 'Construir', dica: 'Arraste para pintar uma área com a textura escolhida', icone: ic('M12 3l9 5-9 5-9-5zM3 13l9 5 9-5') },
  { id: 'parede', nome: 'Parede', tecla: '3', grupo: 'Construir', dica: 'Arraste de um canto a outro do grid (linha reta)', icone: ic('M3 20V8h18v12M3 14h18M9 8v6M15 14v6') },
  { id: 'porta', nome: 'Porta', tecla: '4', grupo: 'Construir', dica: 'Clique numa parede para abrir a porta (de novo fecha)', icone: ic('M6 21V3h12v18M3 21h18M14 12h.01') },
  { id: 'janela', nome: 'Janela', tecla: '5', grupo: 'Construir', dica: 'Clique numa parede para pôr a janela (de novo tira)', icone: ic('M4 4h16v16H4zM12 4v16M4 12h16') },
  { id: 'objeto', nome: 'Colocar', tecla: '6', grupo: 'Mobiliar', dica: 'Escolha no catálogo e clique no grid · R gira antes de colocar', icone: ic('M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5') },
  { id: 'apagar', nome: 'Apagar', tecla: '7', grupo: 'Corrigir', dica: 'Clique em objeto ou parede; arraste no chão para tirar piso', icone: ic('M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13') },
]
const GRUPOS = ['Editar', 'Construir', 'Mobiliar', 'Corrigir']
const CATEGORIAS: [string, string][] = [
  ['movel', 'Móveis'], ['objeto', 'Objetos'], ['veiculo', 'Veículos'], ['animal', 'Animais'],
  ['personagem', 'Personagens'], ['zumbi', 'Zumbis'], ['modelo', 'Modelos'], ['cenario', 'Portas'],
]
/** Ocupação inicial por categoria (ajustável no painel). */
const TAMANHO: Record<string, [number, number]> = { veiculo: [2, 4] }

const SETAS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
const ATALHOS: [string, [string, string][]][] = [
  ['Ferramentas', [['1 a 7', 'escolher ferramenta'], ['R', 'girar'], ['P', 'pegar o item do objeto apontado'], ['Esc', 'cancelar / voltar a Selecionar']]],
  ['Tela', [['T', 'tela cheia'], ['Tab', 'mostrar / esconder o painel']]],
  ['Objeto selecionado', [['Setas', 'andar 1 tile'], ['Ctrl+D', 'duplicar'], ['Del', 'apagar'], ['F', 'chegar perto']]],
  ['Câmera', [['W A S D', 'voar'], ['Espaço / C', 'subir / descer'], ['Shift', 'mais rápido'], ['Botão direito', 'olhar em volta'], ['Alt + direito', 'girar em volta do alvo'], ['Botão do meio', 'arrastar'], ['Roda', 'zoom'], ['Q / E', 'girar a vista 90°']]],
  ['Arquivo', [['Ctrl+S', 'salvar'], ['Ctrl+Z / Ctrl+Y', 'desfazer / refazer'], ['?', 'esta ajuda']]],
]

type Arrasto =
  | { tipo: 'piso' | 'apagar-piso'; a: { x: number; z: number } }
  | { tipo: 'parede'; a: { x: number; z: number } }
  | { tipo: 'mover'; uid: string; dx: number; dz: number }

const chaveModelo = (id: string, anim?: string) => (anim ? `${id}|${anim}` : id)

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
  const [toast, setToast] = useState<{ t: string; ok?: boolean } | null>(null)
  const setMsg = useCallback((t: string | null) => setToast(t ? { t } : null), [])
  const avisarOk = (t: string) => setToast({ t, ok: true })
  const [aba, setAba] = useState<'catalogo' | 'cenario'>('catalogo')
  const [recentes, setRecentes] = useState(lerRecentes)
  const [ajuda, setAjuda] = useState(false)
  const [quadro, setQuadro] = useState(false)
  const [telaCheia, setTelaCheia] = useState(false)
  const [painel, setPainel] = useState(true)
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
  const pedirModelo = useCallback((id: string, anim?: string) => {
    const chave = chaveModelo(id, anim)
    if (pedidos.current.has(chave) || !porId.has(id)) return
    pedidos.current.add(chave)
    modeloDoItem(porId.get(id)!, anim).then((m) => setModelos((a) => new Map(a).set(chave, m)))
  }, [porId])
  useEffect(() => { for (const o of cena.objetos) pedirModelo(o.item, o.anim) }, [cena.objetos, pedirModelo])
  useEffect(() => { if (item) pedirModelo(item.id) }, [item, pedirModelo])
  const [lugarPronto, setLugarPronto] = useState<{ nome: string; obj: THREE.Object3D } | null>(null)
  useEffect(() => {
    let vale = true
    const nome = cena.lugar
    if (nome) carregarLugar(nome).then((obj) => {
      if (!vale) return
      if (obj) setLugarPronto({ nome, obj })
      else setMsg('Lugar pronto ainda não subido')
    })
    return () => { vale = false }
  }, [cena.lugar])
  const escolher = (i: ItemCatalogo) => { setItem(i); setFerr('objeto'); setSel(null); setAba('catalogo') }
  /** Ocupação inicial: a da malha (se já carregou), senão a padrão da categoria. */
  const tamanhoInicial = (i: ItemCatalogo): [number, number] => {
    const m = modelos.get(i.id)
    return m ? tamanhoDoModelo(m) : TAMANHO[i.categoria] ?? [1, 1]
  }

  // sprites de piso/parede chegam aos poucos: cada um que chega remonta a cena
  const [spritesVersao, setSpritesVersao] = useState(0)
  useEffect(() => aoCarregarSprite(() => setSpritesVersao((v) => v + 1)), [])

  useEffect(() => {
    visor.current?.atualizar(cena, andar, { selecionado: sel, modelo: (o) => (modelos.get(chaveModelo(o.item, o.anim)) ?? modelos.get(o.item))?.clone() ?? null, sprite: spriteTile, lugar: (n) => (lugarPronto?.nome === n ? lugarPronto.obj.clone() : null) })
  }, [cena, andar, sel, modelos, spritesVersao, lugarPronto])
  useEffect(() => { if (andar >= cena.andares) setAndar(cena.andares - 1) }, [cena.andares, andar])
  useEffect(() => { if (sel && !cena.objetos.some((o) => o.uid === sel)) setSel(null) }, [cena, sel])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 2800); return () => clearTimeout(t) }, [toast])

  const objSel = cena.objetos.find((o) => o.uid === sel) ?? null
  const [anims, setAnims] = useState<string[]>([])
  const itemDaFigura = objSel && ['animal', 'zumbi', 'personagem'].includes(objSel.categoria) ? objSel.item : null
  useEffect(() => {
    let vale = true
    setAnims([])
    if (itemDaFigura) animacoesDaFigura(itemDaFigura).then((a) => { if (vale) setAnims(a) })
    return () => { vale = false }
  }, [itemDaFigura])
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
      return { tipo: 'objeto', obj: n, ok: !conflito(cena, n, o.uid) } // o próprio objeto continua na cena: só o chão marca o destino
    }
    if (ferr === 'objeto' && item) {
      const [w, d] = tamanhoInicial(item)
      const n = { x: p.tile.x, z: p.tile.z, w, d, rot, andar }
      return { tipo: 'objeto', obj: n, ok: !conflito(cena, n), modelo: modelos.get(item.id) }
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
        if (!r.erro) setRecentes((l) => comRecente(l, item.id))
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
      if ((e.ctrlKey || e.metaKey) && k === 's') { e.preventDefault(); salvarRef.current(); return }
      if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); setHist(e.shiftKey ? refazer : desfazer); return }
      if ((e.ctrlKey || e.metaKey) && k === 'y') { e.preventDefault(); setHist(refazer); return }
      if ((e.ctrlKey || e.metaKey) && k === 'd' && sel) { e.preventDefault(); const r = duplicar(cena, sel); aplicar(r.cena, r.erro); if (r.uid) setSel(r.uid); return }
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === '?') { setAjuda((a) => !a); return }
      if (k === 't') { setTelaCheia((v) => !v); return }
      if (e.key === 'Tab' && !alvo.closest('button, a')) { e.preventDefault(); setPainel((v) => !v); return }
      const seta = SETAS[e.key]
      if (seta && sel) {
        e.preventDefault()
        const o = cena.objetos.find((x) => x.uid === sel)!
        const passo = visor.current!.passoNaTela(seta[0], seta[1])
        const r = mover(cena, sel, o.x + passo.x, o.z + passo.z)
        aplicar(r.cena, r.erro)
        return
      }
      if (k === 'p') {
        // pegar: o item do objeto apontado (ou selecionado) vira o item a colocar, com o mesmo giro
        const uid = ponto?.uid ?? (ponto ? objetoNoTile(cena, ponto.tile.x, ponto.tile.z, andar)?.uid : null) ?? sel
        const o = cena.objetos.find((x) => x.uid === uid)
        const i = o ? porId.get(o.item) : null
        if (o && i) { escolher(i); setRot(o.rot) } else setMsg('Aponte para um objeto e aperte P')
        return
      }
      if (k === 'f') {
        const o = cena.objetos.find((x) => x.uid === sel)
        const alvo = o ? { x: o.x + tamanhoGirado(o).w / 2, z: o.z + tamanhoGirado(o).d / 2, andar: o.andar } : ponto ? { x: ponto.tile.x + 0.5, z: ponto.tile.z + 0.5, andar } : null
        if (alvo) visor.current?.focar(alvo.x, alvo.andar * ALTURA_ANDAR + 0.8, alvo.z)
        return
      }
      const f = FERRAMENTAS.find((x) => x.tecla === k)
      if (f) { setFerr(f.id); return }
      if (k === 'r') {
        if (sel && ferr === 'selecionar') { const r = girar(cena, sel); aplicar(r.cena, r.erro) }
        else setRot((r) => ((r + 1) % 4) as Rot)
      } else if ((k === 'delete' || k === 'backspace') && sel) aplicar(remover(cena, sel))
      else if (k === 'escape') {
        // uma coisa por vez: fecha a ajuda, cancela o arrasto, tira a seleção, volta para Selecionar
        if (ajuda) setAjuda(false)
        else if (arrasto.current) arrasto.current = null
        else if (sel) setSel(null)
        else if (ferr !== 'selecionar') setFerr('selecionar')
        else setTelaCheia(false)
        visor.current?.mostrarPrevia(null)
      }
      else if (k === 'q') visor.current?.girarVista(1)
      else if (k === 'e') visor.current?.girarVista(-1)
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [cena, sel, ferr, aplicar, ponto, andar, porId, ajuda])

  // ---------- arquivo ----------
  const naoSalvo = salvo !== cena
  const vazio = !cena.lugar && !cena.pisos.length && !cena.paredes.length && !cena.objetos.length
  const [salvando, setSalvando] = useState(false)
  async function salvarAgora() {
    if (salvando) return
    setSalvando(true)
    try {
      const r = await guardar.salvar(id, cena, membro?.id ?? null)
      setId(r.id); setSalvo(cena)
      avisarOk(r.onde === 'banco' ? 'Salvo na Central' : 'Salvo neste navegador (tabela do banco ainda não criada)')
    } catch (e) { setMsg((e as Error).message) } finally { setSalvando(false) }
  }
  const salvarRef = useRef(salvarAgora)
  salvarRef.current = salvarAgora
  // não perder trabalho: confirma antes de trocar de cenário e ao fechar a aba
  const podeDescartar = () => !naoSalvo || vazio || confirm('O cenário atual tem mudanças não salvas. Descartar?')
  useEffect(() => {
    if (!naoSalvo || vazio) return
    const f = (e: BeforeUnloadEvent) => { e.preventDefault() }
    window.addEventListener('beforeunload', f)
    return () => window.removeEventListener('beforeunload', f)
  }, [naoSalvo, vazio])
  /** Terreno menor apaga o que ficar fora: avisa antes. */
  function mudarTerreno(l: number, p: number) {
    const n = redimensionarTerreno(cena, l, p)
    const perde = cena.pisos.length - n.pisos.length + cena.paredes.length - n.paredes.length + cena.objetos.length - n.objetos.length
    if (perde && !confirm(`O terreno menor apaga ${perde} peça(s) que ficariam fora. Continuar?`)) return
    aplicar(n)
  }
  function escolherLugar(nome: string) {
    if (!nome) { const { lugar: _, ...sem } = cena; aplicar(sem); return }
    const n = redimensionarTerreno(cena, Math.max(cena.largura, TERRENO_LUGAR.largura), Math.max(cena.profundidade, TERRENO_LUGAR.profundidade))
    aplicar({ ...n, lugar: nome })
  }
  function escolherClima(nome: string) {
    const { clima: _, ...sem } = cena
    aplicar(nome ? { ...sem, clima: nome as Clima } : sem)
  }
  function carregar(c: Cena, novoId: string) {
    setHist(iniciarHistorico(c)); setId(novoId); setSalvo(c); setSel(null); setAndar(0)
    if (c.camera) setTimeout(() => visor.current?.usarCamera(c.camera!), 0)
  }
  function importar(f: File) {
    if (!podeDescartar()) return
    f.text().then((t) => carregar(lerCena(t), guardar.novoId())).catch((e: Error) => setMsg(e.message))
  }

  const def = FERRAMENTAS.find((f) => f.id === ferr)!
  const itemSel = objSel ? porId.get(objSel.item) : null
  const texturaAtiva = ferr === 'piso' || ferr === 'parede'

  return (
    <div className={`flex flex-col overflow-hidden bg-noite ${telaCheia ? 'fixed inset-0 z-50' : 'h-[calc(100dvh-8rem)] min-h-[560px] rounded-lg border border-borda lg:h-[calc(100dvh-2rem)]'}`}>
      {/* barra de cima: arquivo à esquerda, histórico, salvar à direita */}
      <div className="flex items-center gap-3 border-b border-borda px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <input
            aria-label="Nome do cenário" value={cena.nome} maxLength={60} placeholder="Nome do cenário"
            onChange={(e) => setHist((h) => ({ ...h, atual: { ...h.atual, nome: e.target.value } }))}
            className="w-56 min-w-0 rounded-md border border-transparent bg-transparent px-2 py-1 text-sm font-semibold hover:border-borda focus:border-osso-2 focus:outline-none"
          />
          <span className={`hud flex items-center gap-1.5 whitespace-nowrap ${naoSalvo && !vazio ? 'text-alerta' : 'text-apagado'}`}>
            <span className={`size-1.5 rounded-full ${naoSalvo && !vazio ? 'bg-alerta' : 'bg-osso-2/50'}`} />
            {naoSalvo && !vazio ? 'Mudanças não salvas' : salvo ? 'Salvo' : 'Novo'}
          </span>
        </div>
        <div className="flex items-center gap-1 border-l border-borda pl-3">
          <Botao titulo="Desfazer (Ctrl+Z)" onClick={() => setHist(desfazer)} off={!hist.passado.length}>↶ Desfazer</Botao>
          <Botao titulo="Refazer (Ctrl+Y)" onClick={() => setHist(refazer)} off={!hist.futuro.length}>↷</Botao>
        </div>
        <span className="flex-1" />
        <Botao titulo="Mostrar ou esconder o painel (Tab)" onClick={() => setPainel((v) => !v)}>{painel ? 'Esconder painel' : 'Mostrar painel'}</Botao>
        <Botao titulo="Tela cheia (T)" onClick={() => setTelaCheia((v) => !v)}>{telaCheia ? 'Sair da tela cheia' : 'Tela cheia'}</Botao>
        <Arquivo
          onNovo={() => podeDescartar() && carregar(novaCena(), guardar.novoId())}
          onAbrir={(r) => podeDescartar() && guardar.abrir(r).then((c) => carregar(c, r.id)).catch((e: Error) => setMsg(e.message))}
          onErro={setMsg}
          onImportar={importar}
          onExportar={() => guardar.baixarJSON(cena)}
        />
        <button onClick={salvarAgora} disabled={salvando || !naoSalvo} title="Salvar (Ctrl+S)"
          className="rounded-md bg-osso px-4 py-1.5 text-sm font-semibold text-noite hover:bg-osso-2 disabled:cursor-default disabled:opacity-50">
          {salvando ? 'Salvando…' : 'Salvar'}
        </button>
      </div>

      <div className={`grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] ${painel ? 'grid-cols-[76px_minmax(0,1fr)_300px] xl:grid-cols-[76px_minmax(0,1fr)_360px]' : 'grid-cols-[76px_minmax(0,1fr)]'}`}>
        {/* ferramentas, em grupos */}
        <nav aria-label="Ferramentas" className="flex flex-col overflow-y-auto border-r border-borda px-1.5 py-2">
          {GRUPOS.map((g) => (
            <div key={g} className="mb-2">
              <p className="hud mb-1 px-1 text-[9px] uppercase tracking-wider text-apagado">{g}</p>
              {FERRAMENTAS.filter((f) => f.grupo === g).map((f) => (
                <button
                  key={f.id} onClick={() => { setFerr(f.id); if (f.grupo === 'Construir' || f.id === 'objeto') { setAba('catalogo'); setPainel(true) } }} title={`${f.nome} (${f.tecla}) — ${f.dica}`} aria-pressed={ferr === f.id}
                  className={`relative mb-0.5 flex w-full flex-col items-center gap-0.5 rounded-md py-1.5 text-[11px] font-medium transition-colors ${ferr === f.id ? 'bg-osso text-noite' : 'text-osso-2 hover:bg-chao hover:text-osso'}`}
                >
                  {f.icone}{f.nome}
                  <span className={`hud absolute right-1 top-0.5 text-[9px] ${ferr === f.id ? 'text-noite/60' : 'text-apagado'}`}>{f.tecla}</span>
                </button>
              ))}
            </div>
          ))}
          <div className="mt-auto border-t border-borda pt-2">
            <p className="hud mb-1 px-1 text-[9px] uppercase tracking-wider text-apagado">Câmera</p>
            <button className="w-full rounded-md py-1.5 text-[11px] text-osso-2 hover:bg-chao hover:text-osso" title="Guarda o enquadramento atual como o take do cenário"
              onClick={() => { const c = visor.current?.lerCamera(); if (c) { aplicar({ ...cena, camera: c }); avisarOk('Câmera guardada') } }}>Guardar</button>
            <button className="w-full rounded-md py-1.5 text-[11px] text-osso-2 hover:bg-chao hover:text-osso disabled:opacity-40" disabled={!cena.camera} title="Volta ao enquadramento guardado"
              onClick={() => cena.camera && visor.current?.usarCamera(cena.camera)}>Ir ao take</button>
            <button className={`w-full rounded-md py-1.5 text-[11px] ${quadro ? 'bg-osso text-noite' : 'text-osso-2 hover:bg-chao hover:text-osso'}`} aria-pressed={quadro} title="Mostra o recorte 9:16 que aparece no vídeo"
              onClick={() => setQuadro((q) => !q)}>Quadro 9:16</button>
          </div>
        </nav>

        {/* visor */}
        <div className="relative min-w-0 bg-chao">
          <canvas
            ref={canvas} className="block size-full touch-none" onContextMenu={(e) => e.preventDefault()}
            onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
            onPointerLeave={() => { setPonto(null); if (!arrasto.current) visor.current?.mostrarPrevia(null) }}
          />
          {quadro && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="mx-auto aspect-[9/16] h-full border-x border-osso/60 shadow-[0_0_0_100vmax_rgba(0,0,0,.5)]" />
            </div>
          )}
          {/* ferramenta ativa e o que fazer */}
          <div className="pointer-events-none absolute left-3 top-3 flex max-w-[70%] items-center gap-2 rounded-md border border-borda bg-noite/85 px-2.5 py-1.5 text-xs backdrop-blur">
            <span className="text-osso">{def.icone}</span>
            <span><b>{def.nome}</b>{ferr === 'objeto' && item ? <> · {nomeCurto(item)} · {rot * 90}°</> : null}
              {texturaAtiva ? <> · {(ferr === 'piso' ? TEXTURAS_PISO[texPiso] : TEXTURAS_PAREDE[texParede])?.nome}</> : null}
              <span className="ml-1.5 text-osso-2">{ferr === 'objeto' && !item ? 'Escolha um item no catálogo à direita' : def.dica}</span></span>
          </div>
          {vazio && ferr === 'selecionar' && (
            <div className="pointer-events-none absolute inset-0 grid place-items-center p-4">
              <div className="pointer-events-auto max-w-sm rounded-lg border border-borda bg-noite/90 p-4 text-center backdrop-blur">
                <p className="text-base font-semibold">Cenário vazio</p>
                <p className="mt-1 text-sm text-osso-2">Chão, depois paredes, depois os itens.</p>
                <div className="mt-3 grid grid-cols-3 gap-1.5">
                  {([['piso', '1. Piso'], ['parede', '2. Paredes'], ['objeto', '3. Itens']] as const).map(([id, nome]) => (
                    <button key={id} onClick={() => { setFerr(id); setAba('catalogo'); setPainel(true) }}
                      className="rounded-md border border-borda px-2 py-1.5 text-xs font-semibold hover:border-osso-2 hover:bg-chao">{nome}</button>
                  ))}
                </div>
                <p className="hud mt-3 text-apagado">aperte ? para ver todos os atalhos</p>
              </div>
            </div>
          )}
          {ajuda && <Ajuda onFechar={() => setAjuda(false)} />}
          {toast && (
            <p role="status" className={`absolute left-1/2 top-14 -translate-x-1/2 rounded-md px-3 py-1.5 text-sm font-semibold shadow-lg ${toast.ok ? 'bg-osso text-noite' : 'bg-sangue text-noite'}`}>{toast.t}</p>
          )}
          {/* andares */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-md border border-borda bg-noite/85 p-1 backdrop-blur">
            <span className="hud px-1 text-apagado">Andar</span>
            {Array.from({ length: cena.andares }, (_, i) => (
              <button key={i} onClick={() => setAndar(i)} aria-pressed={andar === i} title={i === 0 ? 'Térreo' : `${i}º andar`}
                className={`min-w-7 rounded px-1.5 py-0.5 text-xs font-semibold ${andar === i ? 'bg-osso text-noite' : 'text-osso-2 hover:bg-chao'}`}>{i === 0 ? 'T' : i}</button>
            ))}
            <button title="Adicionar um andar" className="rounded px-1.5 py-0.5 text-xs text-osso-2 hover:bg-chao"
              onClick={() => { aplicar(definirAndares(cena, cena.andares + 1)); setAndar(cena.andares) }}>+</button>
          </div>
          <div className="absolute bottom-3 right-3 flex gap-1">
            <Botao titulo="Atalhos (?)" onClick={() => setAjuda((a) => !a)}>?</Botao>
            <Botao titulo="Girar vista (Q / E)" onClick={() => visor.current?.girarVista(1)}>⟲</Botao>
            <Botao titulo="Aproximar" onClick={() => visor.current?.zoom(0.8)}>+</Botao>
            <Botao titulo="Afastar" onClick={() => visor.current?.zoom(1.25)}>−</Botao>
            <Botao titulo="Vista do jogo (isométrica)" onClick={() => visor.current?.vistaIso()}>Iso</Botao>
          </div>
        </div>

        {/* painel direito */}
        <aside className={`min-h-0 flex-col border-l border-borda ${painel ? 'flex' : 'hidden'}`}>
          <div className="flex border-b border-borda text-sm" role="tablist">
            {([['catalogo', texturaAtiva ? (ferr === 'piso' ? 'Pisos' : 'Paredes') : 'Catálogo'], ['cenario', 'Cenário']] as const).map(([k, nome]) => (
              <button key={k} role="tab" aria-selected={aba === k} onClick={() => setAba(k)}
                className={`flex-1 border-b-2 px-3 py-2 font-semibold ${aba === k ? 'border-osso text-osso' : 'border-transparent text-apagado hover:text-osso-2'}`}>{nome}</button>
            ))}
          </div>
          {aba === 'cenario' ? (
            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-3 text-sm">
              <Linha rotulo="Terreno" ajuda="em tiles; diminuir apaga o que ficar fora">
                <NumTerreno valor={cena.largura} onChange={(v) => mudarTerreno(v, cena.profundidade)} />
                <span className="text-apagado">×</span>
                <NumTerreno valor={cena.profundidade} onChange={(v) => mudarTerreno(cena.largura, v)} />
              </Linha>
              <Sol hora={cena.hora} rumo={cena.rumo}
                onHora={(h) => aplicar({ ...cena, ...comHora(h) })}
                onRumo={(r) => aplicar({ ...cena, rumo: r })} />
              <Linha rotulo="Nicho" ajuda={cena.nicho ? undefined : 'obrigatório para usar o cenário num episódio'}>
                <select value={cena.nicho ?? ''} onChange={(e) => aplicar({ ...cena, nicho: e.target.value || null })}
                  className={`w-full rounded-md border bg-noite px-2 py-1 text-xs ${cena.nicho ? 'border-borda' : 'border-alerta'}`}>
                  <option value="">Escolher nicho…</option>
                  {opcoesNichos(Object.values(nichos)).map((n) => <option key={n}>{n}</option>)}
                </select>
              </Linha>
              <Linha rotulo="Lugar pronto" ajuda="cenário dos episódios no centro do terreno; some escolhendo Nenhum">
                <select value={cena.lugar ?? ''} onChange={(e) => escolherLugar(e.target.value)}
                  className="w-full rounded-md border border-borda bg-noite px-2 py-1 text-xs">
                  <option value="">Nenhum</option>
                  {Object.entries(LUGARES).map(([k, nome]) => <option key={k} value={k}>{nome}</option>)}
                </select>
              </Linha>
              <Linha rotulo="Clima" ajuda="aqui é prévia; no vídeo vale o desenho dos episódios">
                <select value={cena.clima ?? ''} onChange={(e) => escolherClima(e.target.value)}
                  className="w-full rounded-md border border-borda bg-noite px-2 py-1 text-xs">
                  <option value="">Normal</option>
                  {Object.entries(CLIMAS).map(([k, nome]) => <option key={k} value={k}>{nome}</option>)}
                </select>
              </Linha>
              <Linha rotulo="Andares"><span className="text-osso-2">{cena.andares}</span><span className="hud text-apagado">(troque no canto do visor)</span></Linha>
              <div className="rounded-md border border-borda p-2 text-xs text-osso-2">
                {cena.pisos.length} pisos · {cena.paredes.length} paredes · {cena.objetos.length} objetos
                {cena.camera ? ' · take guardado' : ' · sem take guardado'}
              </div>
            </div>
          ) : texturaAtiva ? (
            <Texturas
              opcoes={ferr === 'piso' ? TEXTURAS_PISO : TEXTURAS_PAREDE}
              valor={ferr === 'piso' ? texPiso : texParede}
              onChange={ferr === 'piso' ? setTexPiso : setTexParede}
            />
          ) : (
            <PainelCatalogo itens={itens} item={item} recentes={recentes} onEscolher={escolher} />
          )}

          {/* propriedades */}
          <div className={`border-t border-borda bg-chao/40 p-3 text-sm ${objSel || (ferr === 'objeto' && item) ? '' : 'hidden'}`}>
            {objSel ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  {itemSel ? <MiniaturaItem item={itemSel} className="size-12" /> : <Miniatura categoria={objSel.categoria} className="size-12" />}
                  <div className="min-w-0">
                    <p className="truncate font-semibold" title={itemSel?.nome ?? objSel.item}>{itemSel ? nomeCurto(itemSel) : objSel.item}</p>
                    <p className="hud text-apagado">{objSel.categoria} · tile {objSel.x},{objSel.z} · {objSel.rot * 90}°</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs text-osso-2">
                  Ocupa
                  <NumTerreno valor={objSel.w} max={20} onChange={(v) => { const r = redimensionar(cena, objSel.uid, v, objSel.d); aplicar(r.cena, r.erro) }} />×
                  <NumTerreno valor={objSel.d} max={20} onChange={(v) => { const r = redimensionar(cena, objSel.uid, objSel.w, v); aplicar(r.cena, r.erro) }} /> tiles
                </div>
                {anims.length > 0 && (
                  <label className="flex items-center gap-2 text-xs text-osso-2">
                    Animação
                    <select className="min-w-0 flex-1 rounded-md border border-borda bg-noite px-2 py-1 text-osso" value={objSel.anim?.replace('animacao.', '') ?? anims[0]}
                      onChange={(e) => { const r = definirAnimacao(cena, objSel.uid, e.target.value === anims[0] ? undefined : `animacao.${e.target.value}`); aplicar(r.cena, r.erro); e.target.blur() }}>
                      {anims.map((a, i) => <option key={a} value={a}>{i ? a.replace(/^[a-z]+_/, '') : 'parado'}</option>)}
                    </select>
                  </label>
                )}
                <div className="grid grid-cols-3 gap-1">
                  <Botao titulo="Girar (R)" onClick={() => { const r = girar(cena, objSel.uid); aplicar(r.cena, r.erro) }}>⟳ Girar</Botao>
                  <Botao titulo="Duplicar (Ctrl+D)" onClick={() => { const r = duplicar(cena, objSel.uid); aplicar(r.cena, r.erro); if (r.uid) setSel(r.uid) }}>Duplicar</Botao>
                  <Botao titulo="Apagar (Del)" perigo onClick={() => aplicar(remover(cena, objSel.uid))}>Apagar</Botao>
                </div>
              </div>
            ) : ferr === 'objeto' && item ? (
              <div className="flex items-center gap-2.5">
                <MiniaturaItem item={item} className="size-12" />
                <div className="min-w-0 text-xs">
                  <p className="truncate text-sm font-semibold" title={item.nome}>{nomeCurto(item)}</p>
                  <p className="text-osso-2">Clique no grid para colocar · {rot * 90}°</p>
                  <button className="mt-0.5 text-osso-2 underline hover:text-osso" onClick={() => setRot((r) => ((r + 1) % 4) as Rot)}>Girar (R)</button>
                </div>
              </div>
            ) : null}
          </div>
        </aside>
      </div>

      {/* status */}
      <div className="hud flex flex-wrap gap-4 border-t border-borda px-3 py-1.5 text-apagado">
        <span className="w-20">{ponto ? `Tile ${ponto.tile.x}, ${ponto.tile.z}` : 'Tile —'}</span>
        <span>{andar === 0 ? 'Térreo' : `${andar}º andar`}</span>
        <span className="hidden xl:inline">{cena.largura}×{cena.profundidade} · {cena.objetos.length} objetos · {formatarHora(cena.hora)}</span>
        <button className="underline-offset-2 hover:text-osso-2 hover:underline" onClick={() => setAjuda((v) => !v)}>? atalhos</button>
        <span className="flex-1" />
        <span title={lista.map((a) => a.texto).join('\n')} className={lista.length ? 'text-alerta' : ''}>
          {lista.length ? `⚠ ${lista.length} aviso(s): ${lista[0].texto}${lista.length > 1 ? '…' : ''}` : '✓ sem avisos'}
        </span>
      </div>
    </div>
  )
}

function Botao({ titulo, onClick, off, perigo, children }: { titulo: string; onClick: () => void; off?: boolean; perigo?: boolean; children: ReactNode }) {
  return (
    <button title={titulo} aria-label={titulo} onClick={onClick} disabled={off}
      className={`whitespace-nowrap rounded-md border border-borda bg-noite/85 px-2 py-1 text-xs backdrop-blur disabled:opacity-40 ${perigo ? 'text-sangue hover:border-sangue' : 'text-osso hover:border-osso-2'}`}>
      {children}
    </button>
  )
}

const MOMENTOS: [string, number][] = [['Amanhecer', 6.5], ['Manhã', 9], ['Meio-dia', 13], ['Tarde', 16.5], ['Pôr do sol', 19.5], ['Noite', 23]]

/** Hora do dia (o sol anda) e bússola (de onde nasce). Mexer arrastando: o histórico registra cada passo, por isso só ao soltar. */
function Sol({ hora, rumo, onHora, onRumo }: { hora: number; rumo: number; onHora: (h: number) => void; onRumo: (r: number) => void }) {
  const [h, setH] = useState(hora)
  const [r, setR] = useState(rumo)
  useEffect(() => setH(hora), [hora])
  useEffect(() => setR(rumo), [rumo])
  const s = estadoSol(h, r)
  // ponto do sol na bússola (vista de cima): mais perto do centro = mais alto no céu
  const raio = 34 * (1 - s.altura / 90)
  const px = 40 + s.dir[0] / Math.hypot(s.dir[0], s.dir[2] || 1e-6) * raio
  const pz = 40 + s.dir[2] / Math.hypot(s.dir[0], s.dir[2] || 1e-6) * raio
  const leste = (r * Math.PI) / 180
  const marca = (ang: number, txt: string) => (
    <text x={40 + Math.cos(leste + ang) * 37} y={40 + Math.sin(leste + ang) * 37 + 3} textAnchor="middle" className="fill-apagado text-[8px]">{txt}</text>
  )
  return (
    <div className="space-y-3">
      <div>
        <div className="mb-1 flex items-baseline justify-between">
          <p className="text-xs font-semibold text-osso-2">Hora do dia</p>
          <span className="hud text-osso">{formatarHora(h)} · {s.noite ? 'lua' : `sol a ${Math.round(s.altura)}°`}</span>
        </div>
        <input type="range" min={0} max={23.75} step={0.25} value={h} aria-label="Hora do dia"
          onChange={(e) => setH(+e.target.value)} onPointerUp={() => h !== hora && onHora(h)} onKeyUp={() => h !== hora && onHora(h)}
          className="w-full accent-[var(--color-osso)]"
          style={{ background: `linear-gradient(90deg, #1e2840 0%, #1e2840 ${(NASCER - 1) / 24 * 100}%, #ff9a5a ${NASCER / 24 * 100}%, #d4e4f4 ${13 / 24 * 100}%, #ff8a4a ${POR / 24 * 100}%, #1e2840 ${(POR + 1.5) / 24 * 100}%)`, borderRadius: 4, height: 6 }} />
        <div className="mt-1.5 grid grid-cols-3 gap-1">
          {MOMENTOS.map(([n, v]) => (
            <button key={n} onClick={() => onHora(v)}
              className={`rounded-md border px-1 py-0.5 text-[11px] ${Math.abs(hora - v) < 0.01 ? 'border-osso bg-osso text-noite' : 'border-borda text-osso-2 hover:border-osso-2'}`}>{n}</button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-1 text-xs font-semibold text-osso-2">Direção do sol</p>
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 80 80" className="size-20 shrink-0" aria-hidden>
            <circle cx="40" cy="40" r="34" className="fill-noite stroke-borda" />
            <path d={`M${40 + Math.cos(leste) * 34} ${40 + Math.sin(leste) * 34} A34 34 0 0 1 ${40 - Math.cos(leste) * 34} ${40 - Math.sin(leste) * 34}`} className="fill-none stroke-osso-2/40" strokeDasharray="2 2" />
            {marca(0, 'L')}{marca(Math.PI / 2, 'S')}{marca(Math.PI, 'O')}{marca(-Math.PI / 2, 'N')}
            <line x1="40" y1="40" x2={px} y2={pz} stroke={s.sol} strokeWidth="1.5" />
            <circle cx={px} cy={pz} r="5" fill={s.sol} />
            <rect x="35" y="35" width="10" height="10" className="fill-chao stroke-osso-2" />
          </svg>
          <div className="min-w-0 flex-1">
            <input type="range" min={0} max={359} step={1} value={r} aria-label="Rumo do leste"
              onChange={(e) => setR(+e.target.value)} onPointerUp={() => r !== rumo && onRumo(r)} onKeyUp={() => r !== rumo && onRumo(r)}
              className="w-full accent-[var(--color-osso)]" />
            <p className="hud mt-1 text-apagado">gira a bússola: de onde o sol nasce ({r}°). Vista de cima; o quadrado é o terreno.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function Linha({ rotulo, ajuda, children }: { rotulo: string; ajuda?: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-1 text-xs font-semibold text-osso-2">{rotulo}</p>
      <div className="flex items-center gap-1.5">{children}</div>
      {ajuda && <p className="hud mt-1 text-apagado">{ajuda}</p>}
    </div>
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
      className="w-12 rounded-md border border-borda bg-noite px-1 py-0.5 text-center text-xs focus:border-osso-2 focus:outline-none" />
  )
}

function Texturas({ opcoes, valor, onChange }: { opcoes: Record<string, { nome: string; cor: string; grupo: string; sprites: string[] }>; valor: string; onChange: (v: string) => void }) {
  return (
    <div className="min-h-0 flex-1 overflow-y-auto p-3">
      <p className="hud mb-2 text-apagado">sprites do jogo · arraste no visor para aplicar</p>
      {[...new Set(Object.values(opcoes).map((t) => t.grupo))].map((grupo) => (
        <section key={grupo} className="mb-3">
          <h3 className="hud mb-1.5 text-osso-2">{grupo}</h3>
          <ul className="grid grid-cols-2 gap-2">
            {Object.entries(opcoes).filter(([, t]) => t.grupo === grupo).map(([id, t]) => (
              <li key={id}>
                <button onClick={() => onChange(id)} aria-pressed={valor === id}
                  className={`flex w-full flex-col items-center gap-1 rounded-lg border p-1.5 text-xs ${valor === id ? 'border-osso bg-osso/10' : 'border-borda hover:border-osso-2'}`}>
                  <Miniatura sprite={t.sprites[0]} cor={t.cor} className="h-16 w-full" />
                  <span className="w-full truncate text-center" title={t.nome}>{t.nome}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}

function PainelCatalogo({ itens, item, recentes, onEscolher }: { itens: ItemCatalogo[]; item: ItemCatalogo | null; recentes: string[]; onEscolher: (i: ItemCatalogo) => void }) {
  const [cat, setCat] = useState('movel')
  const [grupo, setGrupo] = useState<string | null>(null)
  const [busca, setBusca] = useState('')
  const [soAprovados, setSoAprovados] = useState(true)
  const lista = useRef<HTMLDivElement>(null)
  const visiveis = useMemo(() => itens.filter((i) => MARCADOR[i.categoria] && (i.categoria !== 'cenario' || pecaParada(i.arquivo)) && (!soAprovados || i.etapa === 'aprovado')), [itens, soAprovados])
  const contagem = useMemo(() => {
    const m: Record<string, number> = {}
    for (const i of visiveis) m[i.categoria] = (m[i.categoria] ?? 0) + 1
    return m
  }, [visiveis])
  const grupos = useMemo(() => {
    const m = new Map<string, number>()
    for (const i of visiveis) { const g = i.categoria === cat ? grupoDoItem(i) : null; if (g) m.set(g, (m.get(g) ?? 0) + 1) }
    return [...m].sort((a, b) => a[0].localeCompare(b[0], 'pt-BR'))
  }, [visiveis, cat])
  const filtrados = useMemo(() => {
    if (cat === 'recentes' && !busca.trim()) {
      const porId = new Map(visiveis.map((i) => [i.id, i]))
      return recentes.flatMap((id) => porId.get(id) ?? [])
    }
    const l = busca.trim() ? visiveis.filter((i) => combina(i, busca)) : visiveis.filter((i) => i.categoria === cat && (!grupo || grupoDoItem(i) === grupo))
    return [...l].sort((a, b) => nomeCurto(a).localeCompare(nomeCurto(b), 'pt-BR', { numeric: true }))
  }, [visiveis, cat, grupo, busca, recentes])
  useEffect(() => { lista.current?.scrollTo(0, 0) }, [cat, grupo, busca])
  const aba = (id: string, nome: string, n: number) => (
    <button key={id} onClick={() => { setCat(id); setGrupo(null) }} aria-pressed={cat === id} disabled={!n}
      className={`rounded-full border px-2 py-0.5 text-[11px] disabled:opacity-35 ${cat === id ? 'border-osso bg-osso text-noite' : 'border-borda text-osso-2 hover:border-osso-2'}`}>
      {nome} <span className="opacity-60">{n}</span>
    </button>
  )
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="space-y-2 border-b border-borda p-3">
        <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar em todo o catálogo…" type="search"
          onKeyDown={(e) => { if (e.key === 'Enter' && filtrados[0]) { onEscolher(filtrados[0]); e.currentTarget.blur() } else if (e.key === 'Escape') { setBusca(''); e.currentTarget.blur() } }}
          className="w-full rounded-md border border-borda bg-noite px-2.5 py-1.5 text-sm focus:border-osso-2 focus:outline-none" />
        {!busca && (
          <div className="flex flex-wrap gap-1">
            {aba('recentes', 'Recentes', recentes.length)}
            {CATEGORIAS.map(([id, nome]) => aba(id, nome, contagem[id] ?? 0))}
          </div>
        )}
        {!busca && grupos.length > 1 && (
          <select value={grupo ?? ''} onChange={(e) => { setGrupo(e.target.value || null); e.target.blur() }} aria-label="Grupo"
            className="w-full rounded-md border border-borda bg-noite px-2 py-1 text-xs">
            <option value="">Todos os grupos</option>
            {grupos.map(([g, n]) => <option key={g} value={g}>{g} ({n})</option>)}
          </select>
        )}
        <label className="flex items-center gap-1.5 text-xs text-osso-2">
          <input type="checkbox" checked={soAprovados} onChange={(e) => setSoAprovados(e.target.checked)} />Só aprovados
          <span className="ml-auto hud text-apagado">{filtrados.length} itens{busca && ' · Enter usa o 1º'}</span>
        </label>
      </div>
      <div ref={lista} className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-3">
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(88px,1fr))] gap-1.5">
          {filtrados.slice(0, 120).map((i) => (
            <li key={i.id} className="min-w-0">
              <button onClick={() => onEscolher(i)} title={`${nomeCurto(i)}\n${i.id}${i.etapa !== 'aprovado' ? `\n(${i.etapa})` : ''}`} aria-pressed={item?.id === i.id}
                className={`flex w-full flex-col items-center gap-1 rounded-lg border p-1 text-center ${item?.id === i.id ? 'border-osso bg-osso/10' : 'border-borda hover:border-osso-2 hover:bg-chao'}`}>
                <MiniaturaItem item={i} className="aspect-square w-full" />
                <span className="line-clamp-2 min-h-[2lh] w-full break-words text-[11px] leading-tight">{nomeCurto(i)}</span>
              </button>
            </li>
          ))}
        </ul>
        {!filtrados.length && <p className="py-6 text-center text-xs text-apagado">Nada aqui{soAprovados ? ' aprovado. Desmarque “Só aprovados” para ver o resto.' : '.'}</p>}
        {filtrados.length > 120 && <p className="py-2 text-center text-xs text-apagado">Mostrando 120 de {filtrados.length}: use o grupo ou a busca.</p>}
      </div>
    </div>
  )
}

function Ajuda({ onFechar }: { onFechar: () => void }) {
  return (
    <div role="dialog" aria-label="Atalhos" className="absolute inset-0 z-10 grid place-items-center bg-noite/60 p-4" onClick={onFechar}>
      <div className="max-h-full w-full max-w-xl overflow-y-auto rounded-lg border border-borda bg-noite p-4 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between">
          <p className="font-semibold">Atalhos</p>
          <button onClick={onFechar} className="text-sm text-osso-2 hover:text-osso">Fechar (Esc)</button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {ATALHOS.map(([titulo, l]) => (
            <div key={titulo}>
              <p className="hud mb-1 uppercase text-apagado">{titulo}</p>
              <dl className="space-y-1 text-xs">
                {l.map(([tecla, o]) => <div key={tecla} className="flex gap-2"><dt className="w-28 shrink-0 font-semibold">{tecla}</dt><dd className="text-osso-2">{o}</dd></div>)}
              </dl>
            </div>
          ))}
        </div>
      </div>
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
      <button onClick={() => setAberto((a) => !a)} className="whitespace-nowrap rounded-md border border-borda px-2 py-1 text-xs hover:border-osso-2" aria-expanded={aberto}>Arquivo ▾</button>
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
