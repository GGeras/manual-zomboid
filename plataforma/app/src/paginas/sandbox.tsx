import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router'
import { useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../auth'
import { BarraRoteiro } from '../sandbox/barra-roteiro'
import { AbasSandbox } from '../sandbox/abas'
import { AnotarNaSandbox } from '../sandbox/anotar'
import { useCatalogo, useNichos } from '../dados'
import { opcoesNichos } from '../nichos'
import type { ItemCatalogo } from '../tipos'
import {
  CLIMAS, LUGARES, TERRENO_LUGAR, type Clima,
  abrirParede, avisos, bordaValida, encaixes, inserirModelo, type Objeto, chaveParede, colocar, conflito, definirAndares, desfazer, definirAnimacao, duplicar, girar, alternarLuz,
  iniciarHistorico, lerCena, escalar, prenderAoTile, LIMITE_ESCALA, linhaParede, bordasDaLinha, mover, novaCena, objetoNoTile, pintarPiso, redimensionar,
  redimensionarTerreno, refazer, registrar, remover, comHora, type Cena, type Historico, type Rot,
  tamanhoGirado, elevar, girarEixo, posicionarObjeto,
} from '../sandbox/cena'
import * as guardar from '../sandbox/guardar'
import { comRecente, lerRecentes, nomeCurto } from '../sandbox/catalogo'
import { TEXTURAS_PAREDE, TEXTURAS_PISO } from '../sandbox/montador'
import { Miniatura, MiniaturaItem } from '../sandbox/miniatura'
import { PainelCatalogo, Texturas } from '../sandbox/painel'
import { estadoSol, formatarHora, NASCER, POR } from '../sandbox/sol'
import { animacoesDaFigura, variantesVegetal, vegetal, aoCarregarSprite, aquecer, carregarLugar, modeloDoItem, spriteTile, tamanhoDoModelo } from '../sandbox/modelos'
import { ALTURA_ANDAR } from '../sandbox/montador'
import { fonteDeLuz } from '../sandbox/luzes'
import { Visor, type ModoAlca, type Ponto, type Previa } from '../sandbox/visor'
import { CEUS } from '../sandbox/ceu.js'
import { LOOKS } from '../sandbox/look'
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
/** Ocupação inicial por categoria (ajustável no painel). */
const TAMANHO: Record<string, [number, number]> = { veiculo: [2, 4] }

/** com a grade, mover vai de 1/4 de tile (ajuste fino sem pular o tile inteiro) */
const PASSO_GRADE = 0.25
const quarto = (v: number) => Math.round(v / PASSO_GRADE) * PASSO_GRADE
const SETAS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }
const ATALHOS: [string, [string, string][]][] = [
  ['Ferramentas', [['1 a 7', 'escolher ferramenta'], ['R', 'girar 90°'], ['[ ]', 'girar 15° no eixo vertical (Shift: 1°)'], ['G', 'encaixe no grid (passo de 1/4 de tile) ↔ posição livre'], ['H', 'alça no objeto: mover → girar → nenhuma (arraste as setas ou os anéis)'], ['PgUp/PgDn', 'subir/descer o objeto'], ['Setas', 'mover (grade: 1/4 de tile; livre: 0,1; Shift: 0,02)'], ['P', 'pegar o item do objeto apontado'], ['L', 'acender/apagar a luz do objeto (lanterna, fogueira…)'], ['Esc', 'cancelar / voltar a Selecionar']]],
  ['Tela', [['T', 'tela cheia'], ['Tab', 'mostrar / esconder o painel']]],
  ['Objeto selecionado', [['Setas', 'andar 1 tile'], ['Ctrl+D', 'duplicar'], ['Del', 'apagar'], ['F', 'chegar perto']]],
  ['Câmera', [['W A S D', 'voar'], ['Espaço / C', 'subir / descer'], ['Shift', 'mais rápido'], ['Botão direito', 'olhar em volta'], ['Alt + direito', 'girar em volta do alvo'], ['Botão do meio', 'arrastar'], ['Roda', 'zoom'], ['Q / E', 'girar a vista 90°']]],
  ['Arquivo', [['Ctrl+S', 'salvar'], ['Ctrl+Z / Ctrl+Y', 'desfazer / refazer'], ['Arquivo › ⊕', 'cena salva entra como modelo no cursor'], ['?', 'esta ajuda']]],
]

type Arrasto =
  | { tipo: 'piso' | 'apagar-piso'; a: { x: number; z: number } }
  | { tipo: 'parede'; a: { x: number; z: number } }
  | { tipo: 'mover'; uid: string; dx: number; dz: number }

/** Personagem, zumbi e animal ficam sempre no tamanho do jogo (sem controle de tamanho). */
const FIGURA = new Set(['personagem', 'zumbi', 'animal'])
const chaveModelo = (id: string, anim?: string) => (anim ? `${id}|${anim}` : id)

/** Cenário em andamento guardado no navegador: trocar de aba (Catálogo, Mapas…) ou recarregar não perde o trabalho. */
const K_ANDAMENTO = 'mz:sandbox-andamento'
type Andamento = { id: string; cena: string; salva: boolean; andar: number }
function lerAndamento(): { id: string; cena: Cena; salva: boolean; andar: number } | null {
  try {
    const a = JSON.parse(localStorage.getItem(K_ANDAMENTO) ?? 'null') as Andamento | null
    return a ? { id: a.id, cena: lerCena(a.cena), salva: a.salva, andar: a.andar } : null
  } catch { return null }
}

/** Geometria de modelo e lugar é do catálogo (mesma da fonte): a remontagem não a libera, senão tudo subia de novo à placa de vídeo a cada edição. */
function fixar<T extends THREE.Object3D>(o: T): T {
  o.traverse((m) => { const g = (m as THREE.Mesh).geometry; if (g) g.userData.compartilhado = true })
  return o
}

/** Mesmo ponto para a tela (ladrilho, objeto, borda): mover o mouse dentro do ladrilho não redesenha a página. */
const mesmoPonto = (a: Ponto | null, b: Ponto | null) => a === b || (!!a && !!b && a.uid === b.uid && a.tile.x === b.tile.x && a.tile.z === b.tile.z
  && a.vertice.x === b.vertice.x && a.vertice.z === b.vertice.z && a.borda.x === b.borda.x && a.borda.z === b.borda.z && a.borda.lado === b.borda.lado)

export function Sandbox() {
  const [inicio] = useState(lerAndamento)
  const [hist, setHist] = useState<Historico>(() => iniciarHistorico(inicio?.cena ?? novaCena()))
  const cena = hist.atual
  const [id, setId] = useState(() => inicio?.id ?? guardar.novoId())
  const [salvo, setSalvo] = useState<Cena | null>(() => (inicio?.salva ? inicio.cena : null))
  const [ferr, setFerr] = useState<Ferramenta>('selecionar')
  const [texPiso, setTexPiso] = useState('madeira')
  const [texParede, setTexParede] = useState('siding')
  const [item, setItem] = useState<ItemCatalogo | null>(null)
  const [rot, setRot] = useState<Rot>(0)
  /** encaixe no grid (G): desligado = posição livre, vários objetos no mesmo tile, como no jogo */
  const [encaixe, setEncaixeBruto] = useState(() => { try { return localStorage.getItem('mz:sandbox-grade') === '1' } catch { return false } })
  const setEncaixe = (v: boolean) => { setEncaixeBruto(v); try { localStorage.setItem('mz:sandbox-grade', v ? '1' : '0') } catch { /* só nesta sessão */ } }
  /** alça 3D no objeto selecionado (H troca: mover → girar → nenhuma) */
  const [alca, setAlca] = useState<ModoAlca>('mover')
  /** destino do arrasto: o ponto pego acompanha o ponteiro; com a grade, o canto da base vai para o vértice mais perto */
  const destino = (p: Ponto, a: { dx: number; dz: number }) => {
    const x = p.livre.x - a.dx, z = p.livre.z - a.dz
    return encaixe ? { x: quarto(x), z: quarto(z) } : { x: Math.round(x * 100) / 100, z: Math.round(z * 100) / 100 }
  }
  /** onde o objeto cai: canto da base, com o centro sob o ponteiro (livre) ou no tile (encaixe) */
  const base = (p: Ponto, w: number, d: number) => (encaixe ? { x: p.tile.x, z: p.tile.z } : { x: Math.round((p.livre.x - w / 2) * 100) / 100, z: Math.round((p.livre.z - d / 2) * 100) / 100 })
  const [sel, setSel] = useState<string | null>(null)
  const [andar, setAndar] = useState(() => inicio?.andar ?? 0)
  const [ponto, setPontoBruto] = useState<Ponto | null>(null)
  const setPonto = useCallback((p: Ponto | null) => setPontoBruto((a) => (mesmoPonto(a, p) ? a : p)), [])
  /** acoes: o móvel não coube e há lugar perto (em cima ou ao lado) */
  const [toast, setToast] = useState<{ t: string; ok?: boolean; acoes?: { rotulo: string; fazer: () => void }[] } | null>(null)
  const setMsg = useCallback((t: string | null) => setToast(t ? { t } : null), [])
  const avisarOk = (t: string) => setToast({ t, ok: true })
  const [aba, setAba] = useState<'catalogo' | 'cenario'>('catalogo')
  const [recentes, setRecentes] = useState(lerRecentes)
  const [ajuda, setAjuda] = useState(false)
  const [quadro, setQuadro] = useState(false)
  const [telaCheia, setTelaCheia] = useState(false)
  const [painel, setPainel] = useState(true)
  const [largo, setLargo] = useState(() => { try { return localStorage.getItem('mz:sandbox-largo') === '1' } catch { return false } })
  const alargar = () => setLargo((l) => { try { localStorage.setItem('mz:sandbox-largo', l ? '0' : '1') } catch { /* só nesta sessão */ } return !l })
  const canvas = useRef<HTMLCanvasElement>(null)
  const visor = useRef<Visor | null>(null)
  const arrasto = useRef<Arrasto | null>(null)

  const { membro } = useAuth()
  const qc = useQueryClient()
  const [url, setUrl] = useSearchParams()
  const { data: itens = [] } = useCatalogo()
  const { data: nichos = {} } = useNichos()
  const porId = useMemo(() => new Map(itens.map((i) => [i.id, i])), [itens])
  const lista = useMemo(() => avisos(cena, (i) => porId.get(i)?.etapa), [cena, porId])

  const aplicar = useCallback((c: Cena, erro?: string | null) => {
    if (erro) { setMsg(erro); return }
    setHist((h) => registrar(h, c))
  }, [])

  // visor (+ adianta os índices que toda cena usa; a câmera do cenário em andamento volta)
  useEffect(() => {
    const v = new Visor(canvas.current!)
    visor.current = v
    aquecer()
    const cam = inicio?.cena.camera
    if (cam) setTimeout(() => v.usarCamera(cam), 0)
    if (inicio && (inicio.cena.pisos.length || inicio.cena.paredes.length || inicio.cena.objetos.length)) setToast({ t: `“${inicio.cena.nome}” continua de onde parou`, ok: true })
    return () => { v.descartar(); visor.current = null }
  }, [])   // eslint-disable-line react-hooks/exhaustive-deps
  // guarda o andamento meio segundo depois de cada mudança
  useEffect(() => {
    const t = setTimeout(() => {
      try { localStorage.setItem(K_ANDAMENTO, JSON.stringify({ id, cena: JSON.stringify(cena), salva: salvo === cena, andar } satisfies Andamento)) } catch { /* cheio: só nesta aba */ }
    }, 500)
    return () => clearTimeout(t)
  }, [cena, id, salvo, andar])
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
  /** Tamanho uniforme do objeto; os tiles que ele ocupa acompanham a malha. */
  const mudarEscala = (o: Objeto, e: number) => {
    const m = modelos.get(chaveModelo(o.item, o.anim)) ?? modelos.get(o.item)
    const [w, d] = m ? tamanhoDoModelo(m, e) : [o.w, o.d]
    const r = escalar(cena, o.uid, e, { w, d })
    aplicar(r.cena, r.erro)
  }
  const tamanhoInicial = (i: ItemCatalogo): [number, number] => {
    const m = modelos.get(i.id)
    return m ? tamanhoDoModelo(m) : TAMANHO[i.categoria] ?? [1, 1]
  }

  // sprites de piso/parede chegam aos poucos: cada um que chega remonta a cena
  const [spritesVersao, setSpritesVersao] = useState(0)
  useEffect(() => aoCarregarSprite(() => setSpritesVersao((v) => v + 1)), [])

  // cada objeto da cena tem a sua cópia do modelo, que volta pronta na próxima montagem (antes: cópia nova de tudo a cada edição)
  const copias = useRef(new Map<string, { fonte: THREE.Object3D; copia: THREE.Object3D }>())
  // o lugar pronto (milhares de peças) é copiado uma vez só
  const lugarCopia = useMemo(() => (lugarPronto ? { nome: lugarPronto.nome, obj: fixar(lugarPronto.obj.clone()) } : null), [lugarPronto])
  useEffect(() => {
    const vivos = new Set<string>()
    visor.current?.atualizar(cena, andar, {
      modelo: (o) => {
        const m = modelos.get(chaveModelo(o.item, o.anim)) ?? modelos.get(o.item)
        if (!m) return null
        vivos.add(o.uid)
        const c = copias.current.get(o.uid)
        if (c?.fonte === m) return c.copia
        const copia = fixar(m.clone())
        copias.current.set(o.uid, { fonte: m, copia })
        return copia
      },
      sprite: spriteTile,
      lugar: (n) => (lugarCopia?.nome === n ? lugarCopia.obj : null),
    })
    for (const k of copias.current.keys()) if (!vivos.has(k)) copias.current.delete(k)
  }, [cena, andar, modelos, spritesVersao, lugarCopia])
  // céu 360° e filtro de cinema (prévia do vídeo 3D)
  useEffect(() => { visor.current?.usarAmbiente(cena.ceu && CEUS[cena.ceu] ? cena.ceu : null, cena.look && LOOKS[cena.look] ? cena.look : null) }, [cena.ceu, cena.look])
  // selecionar não remonta a cena: só o contorno e a alça
  useEffect(() => { visor.current?.selecionar(sel) }, [sel, cena])
  // alça 3D: só com Selecionar; o fim do arrasto grava posição, altura e giro (com histórico)
  useEffect(() => { visor.current?.usarAlca(ferr === 'selecionar' ? alca : null, encaixe) }, [alca, encaixe, ferr, sel])
  useEffect(() => {
    if (visor.current) visor.current.onAlca = (m) => { const r = posicionarObjeto(cena, m.uid, m); aplicar(r.cena, r.erro) }
  }, [cena, aplicar])
  useEffect(() => { if (andar >= cena.andares) setAndar(cena.andares - 1) }, [cena.andares, andar])
  useEffect(() => { if (sel && !cena.objetos.some((o) => o.uid === sel)) setSel(null) }, [cena, sel])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), toast.acoes ? 7000 : 2800); return () => clearTimeout(t) }, [toast])
  useEffect(() => { setToast((t) => (t?.acoes ? null : t)) }, [cena])   // sugestão vale só para a cena em que foi feita

  const objSel = cena.objetos.find((o) => o.uid === sel) ?? null
  const [anims, setAnims] = useState<string[]>([])
  const [anotando, setAnotando] = useState(false)
  useEffect(() => setAnotando(false), [sel])
  const itemDaFigura = objSel && ['animal', 'zumbi', 'personagem'].includes(objSel.categoria) ? objSel.item : null
  useEffect(() => {
    let vale = true
    setAnims([])
    if (itemDaFigura) animacoesDaFigura(itemDaFigura).then((a) => { if (vale) setAnims(a) })
    return () => { vale = false }
  }, [itemDaFigura])
  // plantio da horta e folhas: estado/estágio ou desenho do tileset (o.anim = nome do sprite; projeto/cena.js spriteVegetal)
  const arqVegetal = objSel && objSel.categoria === 'vegetacao' && vegetal(porId.get(objSel.item)?.arquivo) ? porId.get(objSel.item)!.arquivo! : null
  const [variantes, setVariantes] = useState<[string, string][]>([])
  useEffect(() => {
    let vale = true
    setVariantes([])
    if (arqVegetal) variantesVegetal(arqVegetal).then((v) => { if (vale) setVariantes(v) })
    return () => { vale = false }
  }, [arqVegetal])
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
      const n = { ...o, ...destino(p, a) }
      return { tipo: 'objeto', obj: n, ok: !conflito(cena, n, o.uid) } // o próprio objeto continua na cena: só o chão marca o destino
    }
    if (ferr === 'objeto' && item) {
      const [w, d] = tamanhoInicial(item)
      const g = tamanhoGirado({ w, d, rot })
      const n = { ...base(p, g.w, g.d), w, d, rot, andar, item: item.id, categoria: item.categoria }
      return { tipo: 'objeto', obj: n, ok: !conflito(cena, n), modelo: modelos.get(item.id) }
    }
    if (ferr === 'porta' || ferr === 'janela' || (ferr === 'apagar' && !p.uid && temParede(p.borda)))
      return { tipo: 'bordas', bordas: [p.borda], ok: temParede(p.borda) && ferr !== 'apagar' }
    if (ferr === 'piso' || ferr === 'apagar') return { tipo: 'tiles', tiles: [p.tile], ok: ferr === 'piso' }
    return null
  }

  /** Móvel que não coube: mostra o erro com os lugares livres perto (em cima, ao lado). false = nada a sugerir. */
  function sugerir(erro: string, o: Omit<Objeto, 'uid'>, ignorar: string | undefined, fazer: (e: { x: number; z: number; y: number }) => { cena: Cena; erro: string | null }) {
    const s = o.categoria === 'movel' ? encaixes(cena, o, ignorar) : []
    if (!s.length) return false
    setToast({ t: erro, acoes: s.map((e) => ({ rotulo: e.texto, fazer: () => { const r = fazer(e); aplicar(r.cena, r.erro); if (!r.erro) setRecentes((l) => comRecente(l, o.item)) } })) })
    return true
  }

  function onDown(e: React.PointerEvent) {
    if (e.button !== 0) return
    const p = visor.current?.apontar(e)
    if (!p || visor.current?.sobreAlca()) return
    try { (e.target as Element).setPointerCapture(e.pointerId) } catch { /* Enter do teclado: sem ponteiro */ }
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
        const g = tamanhoGirado({ w, d, rot })
        const novo = { item: item.id, categoria: item.categoria, ...base(p, g.w, g.d), andar, rot, w, d }
        const r = colocar(cena, novo)
        if (r.erro && sugerir(r.erro, novo, undefined, (e) => colocar(cena, { ...novo, x: e.x, z: e.z, ...(e.y ? { y: e.y } : {}) }))) break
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
        if (o) arrasto.current = { tipo: 'mover', uid: o.uid, dx: p.livre.x - o.x, dz: p.livre.z - o.z }
      }
    }
    visor.current?.mostrarPrevia(previa(p))
  }

  // o navegador manda vários movimentos por quadro: só o último vira raio, ponto e prévia
  const movimento = useRef<{ x: number; y: number } | null>(null)
  const quadroMov = useRef(0)
  const previaRef = useRef(previa)
  previaRef.current = previa
  useEffect(() => () => cancelAnimationFrame(quadroMov.current), [])
  function onMove(e: React.PointerEvent) {
    movimento.current = { x: e.clientX, y: e.clientY }
    if (quadroMov.current) return
    quadroMov.current = requestAnimationFrame(() => {
      quadroMov.current = 0
      const m = movimento.current
      if (!m) return
      const p = visor.current?.apontar({ clientX: m.x, clientY: m.y }) ?? null
      setPonto(p)
      visor.current?.mostrarPrevia(previaRef.current(p))
    })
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
        const { x, z } = destino(p, a)
        if (o && (o.x !== x || o.z !== z)) {
          const r = mover(cena, a.uid, x, z)
          if (!(r.erro && sugerir(r.erro, { ...o, x, z }, o.uid, (e) => posicionarObjeto(cena, o.uid, { x: e.x, z: e.z, y: e.y, giro: o.giro ?? [0, 0, 0] })))) aplicar(r.cena, r.erro)
        }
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
        const f = encaixe ? PASSO_GRADE : e.shiftKey ? 0.02 : 0.1   // livre: passo fino (Shift = mais fino)
        const nx = o.x + passo.x * f, nz = o.z + passo.z * f
        const r = mover(cena, sel, encaixe ? quarto(nx) : nx, encaixe ? quarto(nz) : nz)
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
      if (k === 'g') { avisarOk(encaixe ? 'Posição livre' : 'Encaixe no grid'); setEncaixe(!encaixe); return }
      if (e.key === 'Enter' && alvo === canvas.current) {   // teclado: a ferramenta age no ponto sob o cursor ou no centro da vista
        e.preventDefault()
        const r = canvas.current.getBoundingClientRect()
        const ev = { clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerId: 0, target: canvas.current }
        onDown(ev as unknown as React.PointerEvent); onUp(ev as unknown as React.PointerEvent)
        return
      }
      if ((e.key === '[' || e.key === ']') && sel) {   // giro livre no eixo vertical: 15° (Shift: 1°)
        const r = girarEixo(cena, sel, 1, (e.key === ']' ? 1 : -1) * (e.shiftKey ? 1 : 15), true); aplicar(r.cena, r.erro); return
      }
      if ((e.key === 'PageUp' || e.key === 'PageDown') && sel) {   // sobe/desce (Shift: fino)
        e.preventDefault(); const o = cena.objetos.find((x) => x.uid === sel)!
        const r = elevar(cena, sel, (o.y ?? 0) + (e.key === 'PageUp' ? 1 : -1) * (e.shiftKey ? 0.01 : 0.05)); aplicar(r.cena, r.erro); return
      }
      if (k === 'h') {
        const prox: ModoAlca = alca === 'mover' ? 'girar' : alca === 'girar' ? null : 'mover'
        setAlca(prox); avisarOk(prox === 'mover' ? 'Alça: mover' : prox === 'girar' ? 'Alça: girar' : 'Alça desligada'); return
      }
      if (k === 'l' && sel && ferr === 'selecionar') {
        const o = cena.objetos.find((x) => x.uid === sel)
        if (o && fonteDeLuz(o.item)) { aplicar(alternarLuz(cena, sel).cena); avisarOk(o.apagada ? 'Luz acesa' : 'Luz apagada') }
        return
      }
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
  }, [cena, sel, ferr, aplicar, ponto, andar, porId, ajuda, encaixe, item, rot, alca])

  // ---------- arquivo ----------
  const naoSalvo = salvo !== cena
  const vazio = !cena.lugar && !cena.pisos.length && !cena.paredes.length && !cena.objetos.length
  const [salvando, setSalvando] = useState(false)
  async function salvarAgora(): Promise<string | null> {
    if (salvando) return null
    setSalvando(true)
    try {
      const png = visor.current?.foto()
      const r = await guardar.salvar(id, cena, membro?.id ?? null, png ? await guardar.reduzir(png) : null)
      setId(r.id); setSalvo(cena)
      qc.invalidateQueries({ queryKey: ['roteiro'] }); qc.invalidateQueries({ queryKey: ['roteiros'] }); qc.invalidateQueries({ queryKey: ['sandbox-cenarios'] })
      avisarOk(r.onde === 'banco' ? 'Salvo na Central' : 'Salvo neste navegador (tabela do banco ainda não criada)')
      return r.onde === 'banco' ? r.id : null
    } catch (e) { setMsg((e as Error).message); return null } finally { setSalvando(false) }
  }
  /** Para levar o mapa a um roteiro: precisa estar salvo no banco (salva antes, se tiver mudança). */
  async function garantirSalvo(): Promise<string | null> {
    if (vazio) { setMsg('Monte algo no mapa antes de usar num roteiro'); return null }
    if (!naoSalvo && /^[0-9a-f-]{36}$/i.test(id)) return id
    return salvarAgora()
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
  function escolherCampo(k: 'ceu' | 'look', v: string) {
    const { [k]: _, ...sem } = cena
    aplicar(v ? { ...sem, [k]: v } : sem)
  }
  function escolherClima(nome: string) {
    const { clima: _, ...sem } = cena
    aplicar(nome ? { ...sem, clima: nome as Clima } : sem)
  }
  function carregar(c: Cena, novoId: string) {
    setHist(iniciarHistorico(c)); setId(novoId); setSalvo(c); setSel(null); setAndar(0)
    if (c.camera) setTimeout(() => visor.current?.usarCamera(c.camera!), 0)
  }
  // ?cena=<id>: abre um mapa salvo (vem da tela Roteiros ou do anterior/próximo da barra do roteiro)
  const pedido = url.get('cena')
  useEffect(() => {
    if (!pedido) return
    setUrl((u) => { u.delete('cena'); return u }, { replace: true })
    if (pedido === id || !podeDescartar()) return
    guardar.abrir({ id: pedido, onde: 'banco' }).then((c) => carregar(c, pedido)).catch((e: Error) => setMsg(e.message))
  }, [pedido])   // eslint-disable-line react-hooks/exhaustive-deps
  function importar(f: File) {
    if (!podeDescartar()) return
    f.text().then((t) => carregar(lerCena(t), guardar.novoId())).catch((e: Error) => setMsg(e.message))
  }

  const def = FERRAMENTAS.find((f) => f.id === ferr)!
  const itemSel = objSel ? porId.get(objSel.item) : null
  const texturaAtiva = ferr === 'piso' || ferr === 'parede'

  return (
    <div className={`flex flex-col overflow-hidden bg-noite ${telaCheia ? 'fixed inset-0 z-50' : 'h-[calc(var(--area)-1rem)] min-h-[480px] rounded-lg border border-borda lg:h-[calc(var(--area)-1.5rem)]'}`}>
      {/* barra de cima: arquivo à esquerda, histórico, salvar à direita */}
      <div className="flex items-center gap-3 border-b border-borda px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <AbasSandbox />
          <BarraRoteiro cenaId={id} onIr={(t) => setUrl({ cena: t })} garantirSalvo={garantirSalvo} onErro={setMsg} />
          <input
            aria-label="Nome do cenário" value={cena.nome} maxLength={60} placeholder="Nome do cenário"
            onChange={(e) => setHist((h) => ({ ...h, atual: { ...h.atual, nome: e.target.value } }))}
            className="w-40 min-w-0 rounded-md border border-transparent bg-transparent px-2 py-1 text-sm font-semibold xl:w-56 hover:border-borda focus:border-osso-2 focus:outline-none"
          />
          <span className={`hud flex items-center gap-1.5 whitespace-nowrap ${naoSalvo && !vazio ? 'text-alerta' : 'text-apagado'}`}>
            <span className={`size-1.5 rounded-full ${naoSalvo && !vazio ? 'bg-alerta' : 'bg-osso-2/50'}`} />
            {naoSalvo && !vazio ? 'Mudanças não salvas' : salvo ? 'Salvo' : 'Novo'}
          </span>
        </div>
        <div className="flex items-center gap-1 border-l border-borda pl-3">
          <Botao titulo="Desfazer (Ctrl+Z)" onClick={() => setHist(desfazer)} off={!hist.passado.length}>↶<span className="hidden xl:inline"> Desfazer</span></Botao>
          <Botao titulo="Refazer (Ctrl+Y)" onClick={() => setHist(refazer)} off={!hist.futuro.length}>↷</Botao>
        </div>
        <span className="flex-1" />
        <Botao titulo="Mostrar ou esconder o painel (Tab)" onClick={() => setPainel((v) => !v)}>{painel ? 'Esconder painel' : 'Mostrar painel'}</Botao>
        <Botao titulo="Tela cheia (T)" onClick={() => setTelaCheia((v) => !v)}>{telaCheia ? 'Sair da tela cheia' : 'Tela cheia'}</Botao>
        <Arquivo
          onNovo={() => podeDescartar() && carregar(novaCena(), guardar.novoId())}
          onAbrir={(r) => podeDescartar() && guardar.abrir(r).then((c) => carregar(c, r.id)).catch((e: Error) => setMsg(e.message))}
          onInserir={(r) => guardar.abrir(r).then((m) => {
            const t = ponto?.tile ?? { x: 0, z: 0 }
            const n = inserirModelo(cena, m, t.x, t.z, andar)
            if (!n.uids.length && n.cena === cena) { setMsg('Nada coube aqui'); return }
            aplicar(n.cena)
            avisarOk(`"${m.nome}" inserido${n.faltaram ? ` (${n.faltaram} peça(s) não couberam)` : ''}`)
          }).catch((e: Error) => setMsg(e.message))}
          onErro={setMsg}
          onImportar={importar}
          onExportar={() => guardar.baixarJSON(cena)}
        />
        <button onClick={salvarAgora} disabled={salvando || !naoSalvo} title="Salvar (Ctrl+S)"
          className="rounded-md bg-osso px-4 py-1.5 text-sm font-semibold text-noite hover:bg-osso-2 disabled:cursor-default disabled:opacity-50">
          {salvando ? 'Salvando…' : 'Salvar'}
        </button>
      </div>

      <div className={`grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] ${!painel ? 'grid-cols-[76px_minmax(0,1fr)]' : largo ? 'grid-cols-[76px_minmax(0,1fr)_440px] xl:grid-cols-[76px_minmax(0,1fr)_620px]' : 'grid-cols-[76px_minmax(0,1fr)_300px] xl:grid-cols-[76px_minmax(0,1fr)_360px]'}`}>
        {/* ferramentas, em grupos */}
        <nav aria-label="Ferramentas" className="flex flex-col overflow-y-auto border-r border-borda px-1.5 py-2">
          {GRUPOS.map((g) => (
            <div key={g} className="mb-2">
              <p className="hud mb-1 px-1 text-[0.625rem] uppercase tracking-wider text-apagado">{g}</p>
              {FERRAMENTAS.filter((f) => f.grupo === g).map((f) => (
                <button
                  key={f.id} onClick={() => { setFerr(f.id); if (f.grupo === 'Construir' || f.id === 'objeto') { setAba('catalogo'); setPainel(true) } }} title={`${f.nome} (${f.tecla}) — ${f.dica}`} aria-pressed={ferr === f.id}
                  className={`relative mb-0.5 flex w-full flex-col items-center gap-0.5 rounded-md py-1.5 text-[0.6875rem] font-medium transition-colors ${ferr === f.id ? 'bg-osso text-noite' : 'text-osso-2 hover:bg-chao hover:text-osso'}`}
                >
                  {f.icone}{f.nome}
                  <span className={`hud absolute right-1 top-0.5 text-[0.625rem] ${ferr === f.id ? 'text-noite/60' : 'text-apagado'}`}>{f.tecla}</span>
                </button>
              ))}
            </div>
          ))}
          <div className="mt-auto border-t border-borda pt-2">
            <p className="hud mb-1 px-1 text-[0.625rem] uppercase tracking-wider text-apagado">Câmera</p>
            <button className="w-full rounded-md py-1.5 text-[0.6875rem] text-osso-2 hover:bg-chao hover:text-osso" title="Guarda o enquadramento atual como o take do cenário"
              onClick={() => { const c = visor.current?.lerCamera(); if (c) { aplicar({ ...cena, camera: c }); avisarOk('Câmera guardada') } }}>Guardar</button>
            <button className="w-full rounded-md py-1.5 text-[0.6875rem] text-osso-2 hover:bg-chao hover:text-osso disabled:opacity-40" disabled={!cena.camera} title="Volta ao enquadramento guardado"
              onClick={() => cena.camera && visor.current?.usarCamera(cena.camera)}>Ir ao take</button>
            <button className={`w-full rounded-md py-1.5 text-[0.6875rem] ${quadro ? 'bg-osso text-noite' : 'text-osso-2 hover:bg-chao hover:text-osso'}`} aria-pressed={quadro} title="Mostra o recorte 9:16 que aparece no vídeo"
              onClick={() => setQuadro((q) => !q)}>Quadro 9:16</button>
          </div>
        </nav>

        {/* visor */}
        <div className="relative min-w-0 bg-chao">
          <canvas
            ref={canvas} className="block size-full touch-none" tabIndex={0} role="application" aria-roledescription="visor 3D"
            aria-label={`Visor do cenário. Ferramenta: ${FERRAMENTAS.find((f) => f.id === ferr)?.nome}. Enter usa a ferramenta no centro da vista; ? mostra os atalhos.`}
            onContextMenu={(e) => e.preventDefault()}
            onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp}
            onPointerLeave={() => { movimento.current = null; setPonto(null); if (!arrasto.current) visor.current?.mostrarPrevia(null) }}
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
            <div role="status" className={`absolute left-1/2 top-14 flex -translate-x-1/2 items-center gap-2 rounded-md px-3 py-1.5 text-sm font-semibold shadow-lg ${toast.ok ? 'bg-osso text-noite' : 'bg-sangue text-noite'}`}>
              <span>{toast.t}</span>
              {toast.acoes?.map((a) => (
                <button key={a.rotulo} type="button" onClick={() => { setToast(null); a.fazer() }}
                  className="rounded bg-noite/85 px-2 py-0.5 text-xs text-osso hover:bg-noite">{a.rotulo}</button>
              ))}
            </div>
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
            <button onClick={alargar} aria-pressed={largo} title={largo ? 'Estreitar o painel' : 'Alargar o painel'} className="border-l border-borda px-3 text-osso-2 hover:bg-chao hover:text-osso">{largo ? '»' : '«'}</button>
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
              <Linha rotulo="Céu 360°" ajuda="vídeo 3D: céu pintado em código (ceu.js); o sol segue a hora">
                <select value={cena.ceu ?? ''} onChange={(e) => escolherCampo('ceu', e.target.value)}
                  className="w-full rounded-md border border-borda bg-noite px-2 py-1 text-xs">
                  <option value="">Liso (cor da hora)</option>
                  {Object.entries(CEUS).map(([k, c]) => <option key={k} value={k}>{c.nome}</option>)}
                </select>
              </Linha>
              <Linha rotulo="Filtro de cinema" ajuda="prévia do look do vídeo 3D; o final sai do pos.py com o mesmo nome">
                <select value={cena.look ?? ''} onChange={(e) => escolherCampo('look', e.target.value)}
                  className="w-full rounded-md border border-borda bg-noite px-2 py-1 text-xs" title={cena.look ? LOOKS[cena.look]?.desc : undefined}>
                  <option value="">Sem filtro</option>
                  {Object.entries(LOOKS).map(([k, l]) => <option key={k} value={k}>{l.nome}</option>)}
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
          <div className={`max-h-[55%] shrink-0 overflow-y-auto border-t border-borda bg-chao/40 p-3 text-sm ${objSel || (ferr === 'objeto' && item) ? '' : 'hidden'}`}>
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
                      {anims.map((a, i) => <option key={a} value={a}>{!i ? 'parado' : a.startsWith('acao_') ? `ação: ${a.slice(5)}` : a.replace(/^[a-z]+_/, '')}</option>)}
                    </select>
                  </label>
                )}
                {variantes.length > 1 && (
                  <label className="flex items-center gap-2 text-xs text-osso-2">
                    {arqVegetal?.includes('#plantio.') ? 'Estado' : 'Desenho'}
                    <select className="min-w-0 flex-1 rounded-md border border-borda bg-noite px-2 py-1 text-osso" value={objSel.anim ?? variantes[0][0]}
                      onChange={(e) => { const r = definirAnimacao(cena, objSel.uid, e.target.value === variantes[0][0] ? undefined : e.target.value); aplicar(r.cena, r.erro); e.target.blur() }}>
                      {variantes.map(([v, n]) => <option key={v} value={v}>{n}</option>)}
                    </select>
                  </label>
                )}
                <div role="group" aria-label="Alça no visor" className="flex items-center gap-1 text-xs text-osso-2">
                  <span className="mr-1">Alça (H)</span>
                  {([['mover', 'Mover'], ['girar', 'Girar'], [null, 'Nenhuma']] as const).map(([m, n]) => (
                    <button key={n} onClick={() => setAlca(m)} aria-pressed={alca === m}
                      className={`rounded-md border px-2 py-0.5 ${alca === m ? 'border-osso bg-osso text-noite' : 'border-borda hover:border-osso-2'}`}>{n}</button>
                  ))}
                </div>
                <div className="grid grid-cols-4 items-center gap-1 text-xs text-osso-2">
                  <span title="Posição livre em tiles; altura acima do piso">Posição</span>
                  <NumLivre valor={objSel.x} passo={0.1} onChange={(v) => { const r = mover(cena, objSel.uid, v, objSel.z); aplicar(r.cena, r.erro) }} rotulo="x" />
                  <NumLivre valor={objSel.z} passo={0.1} onChange={(v) => { const r = mover(cena, objSel.uid, objSel.x, v); aplicar(r.cena, r.erro) }} rotulo="z" />
                  <NumLivre valor={objSel.y ?? 0} passo={0.05} onChange={(v) => { const r = elevar(cena, objSel.uid, v); aplicar(r.cena, r.erro) }} rotulo="altura" />
                  <span title="Giro livre em graus nos 3 eixos ([ ] gira no vertical)">Giro °</span>
                  {([0, 1, 2] as const).map((ei) => (
                    <NumLivre key={ei} valor={objSel.giro?.[ei] ?? 0} passo={15} onChange={(v) => { const r = girarEixo(cena, objSel.uid, ei, v); aplicar(r.cena, r.erro) }} rotulo={'xyz'[ei]} />
                  ))}
                </div>
                {!FIGURA.has(objSel.categoria) && (
                  <div className="space-y-1 text-xs text-osso-2">
                    <div className="flex items-center gap-2">
                      <span title="Tamanho em relação ao do jogo, igual nos 3 eixos (não distorce)">Tamanho</span>
                      <input type="range" aria-label="Tamanho" className="min-w-0 flex-1 accent-osso" min={Math.log(LIMITE_ESCALA[0])} max={Math.log(LIMITE_ESCALA[1])} step={0.01}
                        value={Math.log(objSel.escala ?? 1)} onChange={(e) => mudarEscala(objSel, Math.exp(Number(e.target.value)))} />
                      <NumLivre valor={Math.round((objSel.escala ?? 1) * 100)} passo={10} onChange={(v) => mudarEscala(objSel, v / 100)} rotulo="%" />
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      <Botao titulo="Volta ao tamanho do jogo (100%)" off={(objSel.escala ?? 1) === 1} onClick={() => mudarEscala(objSel, 1)}>Tamanho do jogo</Botao>
                      <Botao titulo="Leva o canto do objeto para o tile mais perto" off={Number.isInteger(objSel.x) && Number.isInteger(objSel.z)}
                        onClick={() => { const r = prenderAoTile(cena, objSel.uid); aplicar(r.cena, r.erro) }}>Prender ao tile</Botao>
                    </div>
                  </div>
                )}
                <div className="grid grid-cols-3 gap-1">
                  <Botao titulo="Girar (R)" onClick={() => { const r = girar(cena, objSel.uid); aplicar(r.cena, r.erro) }}>⟳ Girar</Botao>
                  <Botao titulo="Duplicar (Ctrl+D)" onClick={() => { const r = duplicar(cena, objSel.uid); aplicar(r.cena, r.erro); if (r.uid) setSel(r.uid) }}>Duplicar</Botao>
                  <Botao titulo="Apagar (Del)" perigo onClick={() => aplicar(remover(cena, objSel.uid))}>Apagar</Botao>
                </div>
                {fonteDeLuz(objSel.item) && (
                  <Botao titulo="Acender/apagar a luz (L)" onClick={() => aplicar(alternarLuz(cena, objSel.uid).cena)}>{objSel.apagada ? '💡 Acender luz' : '🌑 Apagar luz'}</Botao>
                )}
                {itemSel && membro && (anotando
                  ? <AnotarNaSandbox key={objSel.uid} item={itemSel} obj={objSel} membro={membro.id} fechar={() => { setAnotando(false); setMsg('Anotado no catálogo') }} />
                  : <Botao titulo="Anotar um ajuste deste item no Catálogo" onClick={() => setAnotando(true)}>✎ Anotar no catálogo</Botao>)}
              </div>
            ) : ferr === 'objeto' && item ? (
              <div className="flex items-center gap-2.5">
                <MiniaturaItem item={item} className="size-12" />
                <div className="min-w-0 text-xs">
                  <p className="truncate text-sm font-semibold" title={item.nome}>{nomeCurto(item)}</p>
                  <p className="text-osso-2">Clique para colocar · {rot * 90}° · {encaixe ? 'encaixe no grid' : 'posição livre'} (G)</p>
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
        <button type="button" aria-pressed={encaixe} title="G: objetos e móveis presos aos tiles ou em posição livre"
          className={`underline-offset-2 hover:underline ${encaixe ? 'text-osso' : 'hover:text-osso-2'}`}
          onClick={() => { avisarOk(encaixe ? 'Posição livre' : 'Presos ao tile'); setEncaixe(!encaixe) }}>
          {encaixe ? '▦ Presos ao tile' : '✥ Posição livre'} (G)
        </button>
        <span className="hidden xl:inline">{cena.largura}×{cena.profundidade} · {cena.objetos.length} objetos · {formatarHora(cena.hora)}</span>
        <button className="underline-offset-2 hover:text-osso-2 hover:underline" onClick={() => setAjuda((v) => !v)}>? atalhos</button>
        <span className="flex-1" />
        {/* clique: seleciona o próximo objeto com aviso (móveis sobrepostos de cena antiga vêm primeiro) */}
        <button type="button" title={lista.map((a) => a.texto).join('\n')} className={lista.length ? 'text-alerta hover:underline' : ''}
          onClick={() => {
            const com = [...lista.filter((a) => a.tipo === 'sobreposto'), ...lista.filter((a) => a.tipo !== 'sobreposto')].filter((a) => a.uid)
            const i = com.findIndex((a) => a.uid === sel)
            const a = com[(i + 1) % com.length]
            if (a?.uid) { setFerr('selecionar'); setSel(a.uid); setMsg(a.texto) }
          }}>
          {lista.length ? `⚠ ${lista.length} aviso(s): ${lista[0].texto}${lista.length > 1 ? '…' : ''}` : '✓ sem avisos'}
        </button>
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
    <text x={40 + Math.cos(leste + ang) * 37} y={40 + Math.sin(leste + ang) * 37 + 3} textAnchor="middle" className="fill-apagado text-[0.5rem]">{txt}</text>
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
              className={`rounded-md border px-1 py-0.5 text-[0.6875rem] ${Math.abs(hora - v) < 0.01 ? 'border-osso bg-osso text-noite' : 'border-borda text-osso-2 hover:border-osso-2'}`}>{n}</button>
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
    <label className="block">
      <span className="mb-1 block text-xs font-semibold text-osso-2">{rotulo}</span>
      <span className="flex items-center gap-1.5">{children}</span>
      {ajuda && <span className="hud mt-1 block text-apagado">{ajuda}</span>}
    </label>
  )
}

/** Número com fração (posição, altura, giro): aplica ao sair do campo, com Enter ou na rodinha (passo). */
function NumLivre({ valor, onChange, passo, rotulo }: { valor: number; onChange: (v: number) => void; passo: number; rotulo: string }) {
  const [t, setT] = useState(String(valor))
  useEffect(() => setT(String(valor)), [valor])
  const ok = () => { const v = Number(t.replace(',', '.')); if (Number.isFinite(v) && v !== valor) onChange(v); else setT(String(valor)) }
  return (
    <input value={t} inputMode="decimal" title={rotulo} aria-label={rotulo} onChange={(e) => setT(e.target.value)} onBlur={ok}
      onKeyDown={(e) => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur(); else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); onChange(Math.round((valor + (e.key === 'ArrowUp' ? passo : -passo)) * 1000) / 1000) } }}
      className="w-full min-w-0 rounded-md border border-borda bg-noite px-1 py-0.5 text-center text-xs focus:border-osso-2 focus:outline-none" />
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

function Ajuda({ onFechar }: { onFechar: () => void }) {
  const fechar = useRef<HTMLButtonElement>(null)
  useEffect(() => { const antes = document.activeElement as HTMLElement | null; fechar.current?.focus(); return () => antes?.focus?.() }, [])
  return (
    <div role="dialog" aria-modal="true" aria-label="Atalhos" className="absolute inset-0 z-10 grid place-items-center bg-noite/60 p-4" onClick={onFechar}>
      <div className="max-h-full w-full max-w-xl overflow-y-auto rounded-lg border border-borda bg-noite p-4 shadow-xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between">
          <p className="font-semibold">Atalhos</p>
          <button ref={fechar} onClick={onFechar} className="text-sm text-osso-2 hover:text-osso">Fechar (Esc)</button>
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

function Arquivo({ onNovo, onAbrir, onInserir, onImportar, onExportar, onErro }: {
  onNovo: () => void; onAbrir: (r: guardar.Resumo) => void; onInserir: (r: guardar.Resumo) => void; onImportar: (f: File) => void; onExportar: () => void; onErro: (m: string) => void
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
              <button className="px-2 text-apagado hover:text-osso" title="Inserir como modelo nesta cena (no ladrilho sob o cursor, no andar atual)"
                onClick={() => { onInserir(s); setAberto(false) }}>⊕</button>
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
