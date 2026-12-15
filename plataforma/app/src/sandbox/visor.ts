/**
 * Visor do sandbox: renderer, câmera, grid e o "ponteiro" no chão do andar ativo.
 * Botão esquerdo é das ferramentas. Voo livre: W A S D anda, Espaço sobe, C desce, Shift corre, botão direito olha em volta.
 * Alt+direito gira em volta do alvo, meio arrasta, roda dá zoom.
 */
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js'
import type { Camera, Cena, Lado, Objeto } from './cena'
import { coletarMovimento, coletarPlacas, virarLista, type Movimento } from './modelos'
import { FILTRO_CLIMA } from './clima'
import { CEUS, texturaCeu } from './ceu.js'
import { PosLook } from './look'
import { estadoSol } from './sol'
import { tamanhoGirado } from './cena'
import { ALTURA_ANDAR, PISO_TOPO, montarCena, montarLuz, posicionar, type CacheParedes, type OpcoesMontagem } from './montador'
import { ehPorta, encaixarPorta } from './portas'

const TECLAS_VOO = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'KeyC', 'ShiftLeft', 'ShiftRight'])

/** Onde o ponteiro está no chão do andar ativo. */
export type Ponto = {
  /** tile sob o ponteiro (pode estar fora do terreno) */
  tile: { x: number; z: number }
  /** ponto exato no chão (posição livre) */
  livre: { x: number; z: number }
  /** vértice do grid mais próximo */
  vertice: { x: number; z: number }
  /** borda mais próxima */
  borda: { x: number; z: number; lado: Lado }
  /** objeto sob o ponteiro (raio nos objetos), se houver */
  uid: string | null
}

export type Previa =
  | { tipo: 'tiles'; tiles: { x: number; z: number }[]; ok: boolean }
  | { tipo: 'bordas'; bordas: { x: number; z: number; lado: Lado }[]; ok: boolean }
  | { tipo: 'objeto'; obj: Pick<Objeto, 'x' | 'z' | 'w' | 'd' | 'rot' | 'y' | 'giro'> & Partial<Pick<Objeto, 'item' | 'escala'>>; ok: boolean; modelo?: THREE.Object3D | null }
  | null

export type ModoAlca = 'mover' | 'girar' | null
/** O que a alça mudou no objeto: canto da base, altura sobre o piso e giro livre (graus), como no Objeto da cena. */
export type MudancaAlca = { uid: string; x: number; z: number; y: number; giro: [number, number, number] }

export class Visor {
  readonly renderer: THREE.WebGLRenderer
  readonly scene = new THREE.Scene()
  readonly camera = new THREE.PerspectiveCamera(40, 1, 0.1, 1000)
  readonly controles: OrbitControls
  private cena: Cena | null = null
  private andar = 0
  private conteudo: THREE.Group | null = null
  private luz: THREE.Group | null = null
  private grid: THREE.Group | null = null
  private previa = new THREE.Group()
  private ray = new THREE.Raycaster()
  private ro: ResizeObserver
  private quadro = 0
  private sujo = true
  private teclas = new Set<string>()
  private olhando: { x: number; y: number } | null = null
  private antes = 0
  private solta = new AbortController()
  /** Alça 3D (setas para mover, anéis para girar) no objeto selecionado. */
  private alca: TransformControls
  private modoAlca: ModoAlca = null
  /** grade ligada: a alça leva o canto da base de tile em tile (o centro de um móvel 1×1 fica no meio do ladrilho) */
  private encaixe = false
  private selecionado: string | null = null
  private contorno: THREE.Box3Helper | null = null
  /** O que se mexe e as placas: juntados quando a cena muda (antes a cena inteira era percorrida a cada quadro). */
  private movimento: Movimento = { ossos: [], clima: [] }
  private placas: THREE.Object3D[] = []
  /** Paredes prontas entre uma montagem e outra (só as que mudaram são refeitas). */
  private paredes: CacheParedes = new Map()
  /** Sombra: só refaz quando algo muda (cena, prévia com modelo, alça, figura animada, placa girando). */
  private sombraEm = 0
  private placaPendente = false
  private assinaturaPrevia = ''
  private previaComModelo = false
  onAlca: ((m: MudancaAlca) => void) | null = null
  /** Filtro de cinema (look) e céu 360° dos vídeos 3D: prévia na Sandbox (o vídeo usa pos.py e ceu.js). */
  private pos: PosLook
  private ceu: string | null = null
  private ceuChave = ''
  private ceuTex: THREE.Texture | null = null
  private ceuEspera = 0

  constructor(private canvas: HTMLCanvasElement) {
    // sem preserveDrawingBuffer: foto() desenha e lê no mesmo instante (o buffer guardado custava a cada quadro)
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    // a câmera andando não muda a sombra: o mapa de sombra só é refeito quando a cena muda (sombra())
    this.renderer.shadowMap.autoUpdate = false
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.pos = new PosLook(this.renderer)
    this.controles = new OrbitControls(this.camera, canvas)
    this.controles.mouseButtons = { LEFT: null as unknown as THREE.MOUSE, MIDDLE: THREE.MOUSE.PAN, RIGHT: THREE.MOUSE.ROTATE }
    this.ligarVoo()
    this.controles.addEventListener('change', () => (this.sujo = true))
    this.alca = new TransformControls(this.camera, canvas)
    this.alca.setSize(0.9)
    this.alca.addEventListener('change', () => (this.sujo = true))
    this.alca.addEventListener('objectChange', () => { this.prenderNoTile(); this.sombra() })
    this.alca.addEventListener('dragging-changed', (e) => {
      this.controles.enabled = !e.value
      if (!e.value) this.soltarAlca()
    })
    this.scene.add(this.alca.getHelper())
    this.previa.name = 'previa'
    this.scene.add(this.previa)
    this.ro = new ResizeObserver(() => this.ajustar())
    this.ro.observe(canvas.parentElement ?? canvas)
    this.ajustar()
    const laco = (agora = 0) => {
      this.quadro = requestAnimationFrame(laco)
      this.voar(Math.min(0.1, (agora - this.antes) / 1000))
      this.antes = agora
      const { ossos, clima } = this.movimento
      for (const f of ossos) f(agora / 1000)   // figuras tocando a animação do jogo
      for (const f of clima) f(agora / 1000)   // chuva, neve, fogo tremendo (não muda sombra)
      if (ossos.length) this.sombra()
      if (this.placaPendente && agora - this.sombraEm > 150) { this.placaPendente = false; this.sombra() }   // a câmera parou: sombra final
      if (this.controles.update() || this.sujo || ossos.length || clima.length) {   // parado não redesenha (o grão do filtro fica parado também: custo zero)
        // placa (árvore) gira com a câmera: a sombra dela muda, mas basta refazer a cada 150 ms enquanto anda
        if (virarLista(this.placas, this.camera)) { if (agora - this.sombraEm > 150) this.sombra(); else this.placaPendente = true }
        if (this.renderer.shadowMap.needsUpdate) this.sombraEm = agora
        this.pos.render(this.scene, this.camera, agora / 1000)
        this.sujo = false
      }
    }
    laco()
  }

  /** Pede o mapa de sombra novo no próximo desenho. */
  private sombra() {
    this.renderer.shadowMap.needsUpdate = true
    this.sujo = true
  }

  /** Junta o que se mexe e as placas da cena e da prévia (uma passada por mudança). */
  private coletar() {
    const raizes: THREE.Object3D[] = []
    if (this.conteudo) raizes.push(this.conteudo)
    if (this.previa) raizes.push(this.previa)
    this.movimento = coletarMovimento(...raizes)
    this.placas = coletarPlacas(...raizes)
  }

  /** Teclado e botão direito do voo livre; tudo é desligado em descartar(). */
  private ligarVoo() {
    const s = { signal: this.solta.signal }
    this.canvas.addEventListener('pointerdown', () => (document.activeElement as HTMLElement | null)?.blur?.(), s)
    // captura: roda antes do OrbitControls, para o botão direito sem Alt só olhar em volta
    this.canvas.addEventListener('pointerdown', (e) => {
      if (e.button !== 2) return
      this.controles.mouseButtons.RIGHT = e.altKey ? THREE.MOUSE.ROTATE : (null as unknown as THREE.MOUSE)
      if (e.altKey) return
      this.olhando = { x: e.clientX, y: e.clientY }
      this.canvas.setPointerCapture(e.pointerId)
    }, { ...s, capture: true })
    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.olhando) return
      this.olhar(e.clientX - this.olhando.x, e.clientY - this.olhando.y)
      this.olhando = { x: e.clientX, y: e.clientY }
    }, s)
    const parar = () => { this.olhando = null }
    this.canvas.addEventListener('pointerup', parar, s)
    this.canvas.addEventListener('pointercancel', parar, s)
    window.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || !TECLAS_VOO.has(e.code)) return
      const alvo = e.target as HTMLElement
      if (alvo.closest?.('input, select, textarea')) return
      if (e.code === 'Space') alvo.closest?.('button')?.blur() // senão o espaço subiria e "clicaria" o botão focado
      e.preventDefault()
      this.teclas.add(e.code)
    }, s)
    window.addEventListener('keyup', (e) => this.teclas.delete(e.code), s)
    window.addEventListener('blur', () => { this.teclas.clear(); parar() }, s)
  }

  /** Vira a câmera sem sair do lugar (o alvo anda em volta dela). */
  olhar(dx: number, dy: number) {
    const v = this.controles.target.clone().sub(this.camera.position)
    const e = new THREE.Spherical().setFromVector3(v)
    e.theta -= dx * 0.004
    e.phi = Math.max(0.02, Math.min(Math.PI - 0.02, e.phi + dy * 0.004))
    this.controles.target.copy(this.camera.position).add(v.setFromSpherical(e))
    this.sujo = true
  }

  /** Anda na direção do olhar conforme as teclas seguradas; câmera e alvo vão juntos. */
  private voar(seg: number) {
    if (!this.teclas.size || !(seg > 0)) return
    const t = (c: string) => (this.teclas.has(c) ? 1 : 0)
    const frente = this.camera.getWorldDirection(new THREE.Vector3())
    const lado = new THREE.Vector3().crossVectors(frente, this.camera.up).normalize()
    const passo = frente.multiplyScalar(t('KeyW') - t('KeyS'))
      .addScaledVector(lado, t('KeyD') - t('KeyA'))
      .addScaledVector(this.camera.up, t('Space') - t('KeyC'))
    if (!passo.lengthSq()) return
    passo.normalize().multiplyScalar(seg * (t('ShiftLeft') || t('ShiftRight') ? 24 : 8))
    this.camera.position.add(passo)
    this.controles.target.add(passo)
    this.sujo = true
  }

  private ajustar() {
    const el = this.canvas.parentElement ?? this.canvas
    const w = Math.max(1, el.clientWidth), h = Math.max(1, el.clientHeight)
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.sujo = true
  }

  /** Remonta a cena (barato o bastante para a escala do sandbox). */
  atualizar(c: Cena, andar: number, op: OpcoesMontagem = {}) {
    const mudouTerreno = !this.cena || this.cena.largura !== c.largura || this.cena.profundidade !== c.profundidade
    const mudouLuz = !this.cena || this.cena.hora !== c.hora || this.cena.rumo !== c.rumo || mudouTerreno
    const mudouAndar = this.andar !== andar
    this.cena = c
    this.andar = andar
    this.canvas.style.filter = c.clima ? FILTRO_CLIMA[c.clima] : ''
    if (this.conteudo) { this.scene.remove(this.conteudo); descartar(this.conteudo) }
    // paredes iguais às da montagem anterior voltam prontas (montador); a seleção é desenhada aqui, não lá
    this.conteudo = montarCena(c, { ...op, selecionado: null, andarVisivel: andar, paredes: this.paredes })
    this.scene.add(this.conteudo)
    if (mudouLuz) {
      if (this.luz) { this.scene.remove(this.luz); descartar(this.luz) }
      this.luz = montarLuz(c)
      this.scene.add(this.luz)
      this.scene.background = this.ceuTex ?? new THREE.Color(this.luz.userData.fundo as string)
      this.ceuChave = ''
      this.pintarCeu()
    }
    if (mudouTerreno || mudouAndar || !this.grid) this.montarGrid()
    if (mudouTerreno) this.vistaIso()
    if (op.selecionado !== undefined) this.selecionado = op.selecionado
    this.desenharSelecao()
    this.coletar()
    this.sombra()
  }

  /** Troca o objeto selecionado sem remontar a cena: só o contorno e a alça mudam. */
  selecionar(uid: string | null) {
    if (uid === this.selecionado && (!uid || this.contorno?.parent)) return
    this.selecionado = uid
    this.desenharSelecao()
  }

  private desenharSelecao() {
    if (this.contorno) { this.contorno.removeFromParent(); this.contorno.geometry.dispose(); this.contorno = null }
    const g = this.selecionado ? this.conteudo?.getObjectByName(`obj:${this.selecionado}`) : null
    const o = g && this.cena?.objetos.find((x) => x.uid === this.selecionado)
    if (g && o) {
      const h = (g.userData.altura as number | undefined) ?? 1
      this.contorno = new THREE.Box3Helper(new THREE.Box3(new THREE.Vector3(-o.w / 2, 0, -o.d / 2), new THREE.Vector3(o.w / 2, h + 0.1, o.d / 2)), new THREE.Color('#ff3d55'))
      this.contorno.name = 'selecao'
      g.add(this.contorno)
    }
    this.prenderAlca()
    this.sujo = true
  }

  /** Liga a alça: mover (setas x/y/z), girar (anéis nos 3 eixos) ou nenhuma. encaixe: passos de 1/4 de tile e 15°. */
  usarAlca(modo: ModoAlca, encaixe = false) {
    this.modoAlca = modo
    this.encaixe = encaixe
    this.alca.setTranslationSnap(null)   // o passo da alça é no centro; o canto vai para o tile em prenderNoTile()
    this.alca.setRotationSnap(encaixe ? Math.PI / 12 : null)
    this.prenderAlca()
  }
  /** Grade ligada e alça de mover: canto da base em passos de 1/4 de tile. */
  private prenderNoTile() {
    const g = this.alca.object, o = g && this.cena?.objetos.find((x) => x.uid === g.userData.uid)
    if (!this.encaixe || this.modoAlca !== 'mover' || !g || !o) return
    const { w, d } = tamanhoGirado(o)
    g.position.x = Math.round((g.position.x - w / 2) * 4) / 4 + w / 2   // passo de 1/4 de tile: ajuste fino sem pular o tile
    g.position.z = Math.round((g.position.z - d / 2) * 4) / 4 + d / 2
  }
  /** O ponteiro está sobre a alça (o clique é dela, não da ferramenta). */
  sobreAlca() { return !!this.alca.object && this.alca.axis !== null }

  private prenderAlca() {
    const g = this.modoAlca && this.selecionado ? this.conteudo?.getObjectByName(`obj:${this.selecionado}`) : null
    if (!g) { this.alca.detach(); this.sujo = true; return }
    this.alca.setMode(this.modoAlca === 'girar' ? 'rotate' : 'translate')
    this.alca.setSpace(this.modoAlca === 'girar' ? 'local' : 'world')
    this.alca.attach(g)
    this.sujo = true
  }

  /** Fim do arrasto: devolve posição, altura e giro no formato da cena (o montador faz a conta inversa). */
  private soltarAlca() {
    const g = this.alca.object, o = g && this.cena?.objetos.find((x) => x.uid === g.userData.uid)
    if (!g || !o || !this.onAlca) return
    const { w, d } = tamanhoGirado(o)
    const e = new THREE.Euler().setFromQuaternion(g.quaternion, 'YXZ')
    const graus = (r: number) => Math.round((((r * 180) / Math.PI + 540) % 360 - 180) * 10) / 10
    const r2 = (n: number) => Math.round(n * 100) / 100
    this.onAlca({
      uid: o.uid, x: r2(g.position.x - w / 2), z: r2(g.position.z - d / 2),
      y: r2(g.position.y - o.andar * ALTURA_ANDAR - 0.05),
      giro: [graus(e.x), graus(e.y + (o.rot * Math.PI) / 2), graus(e.z)],
    })
  }

  private montarGrid() {
    if (!this.cena) return
    if (this.grid) { this.scene.remove(this.grid); descartar(this.grid) }
    const { largura: L, profundidade: P } = this.cena
    const y = this.andar * ALTURA_ANDAR + 0.002
    const g = new THREE.Group()
    g.name = 'grid'
    const pts: number[] = []
    for (let x = 0; x <= L; x++) pts.push(x, y, 0, x, y, P)
    for (let z = 0; z <= P; z++) pts.push(0, y, z, L, y, z)
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3))
    g.add(new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: '#4a463f', transparent: true, opacity: 0.7 })))
    if (this.andar === 0) {
      const chao = new THREE.Mesh(new THREE.PlaneGeometry(L, P), new THREE.MeshStandardMaterial({ color: '#23211d', roughness: 1 }))
      chao.rotation.x = -Math.PI / 2
      chao.position.set(L / 2, -0.001, P / 2)
      chao.receiveShadow = true
      g.add(chao)
    }
    this.grid = g
    this.scene.add(g)
  }

  /** Câmera em vista isométrica do terreno inteiro. */
  vistaIso() {
    if (!this.cena) return
    const { largura: L, profundidade: P } = this.cena
    const r = Math.max(L, P)
    const alvo = new THREE.Vector3(L / 2, this.andar * ALTURA_ANDAR, P / 2)
    this.camera.fov = 40
    // mesma direção da câmera do jogo (engine.js / tiles.js): os sprites dos móveis ficam idênticos ao jogo
    this.camera.position.copy(alvo).add(new THREE.Vector3(1, 0.82, 1).normalize().multiplyScalar(r * 1.7))
    this.controles.target.copy(alvo)
    this.camera.updateProjectionMatrix()
    this.sujo = true
  }

  /** Leva a câmera até um ponto, mantendo o ângulo, e chega perto. */
  focar(x: number, y: number, z: number, distancia = 9) {
    const t = this.controles.target
    const v = this.camera.position.clone().sub(t)
    t.set(x, y, z)
    this.camera.position.copy(t).add(v.setLength(Math.min(v.length(), distancia)))
    this.sujo = true
  }

  /** Para onde as setas andam no grid, conforme o lado que a câmera olha (dx: direita, dy: para baixo). */
  passoNaTela(dx: number, dy: number): { x: number; z: number } {
    const f = this.camera.getWorldDirection(new THREE.Vector3())
    const frente = Math.abs(f.x) > Math.abs(f.z) ? { x: Math.sign(f.x), z: 0 } : { x: 0, z: Math.sign(f.z) || -1 }
    return { x: -frente.z * dx - frente.x * dy, z: frente.x * dx - frente.z * dy }
  }

  /** Gira a câmera 90° em volta do alvo (como no jogo). */
  girarVista(sentido: 1 | -1) {
    const t = this.controles.target
    const v = this.camera.position.clone().sub(t).applyAxisAngle(new THREE.Vector3(0, 1, 0), sentido * Math.PI / 2)
    this.camera.position.copy(t).add(v)
    this.sujo = true
  }

  zoom(fator: number) {
    const t = this.controles.target
    const v = this.camera.position.clone().sub(t).multiplyScalar(fator)
    if (v.length() < 2 || v.length() > 400) return
    this.camera.position.copy(t).add(v)
    this.sujo = true
  }

  lerCamera(): Camera {
    const p = this.camera.position, t = this.controles.target
    const r = (n: number) => Math.round(n * 100) / 100
    return { pos: [r(p.x), r(p.y), r(p.z)], alvo: [r(t.x), r(t.y), r(t.z)], fov: this.camera.fov }
  }
  usarCamera(c: Camera) {
    this.camera.position.set(...c.pos)
    this.controles.target.set(...c.alvo)
    this.camera.fov = c.fov
    this.camera.updateProjectionMatrix()
    this.sujo = true
  }

  /** Ponto no chão do andar ativo sob o mouse. */
  apontar(ev: { clientX: number; clientY: number }): Ponto | null {
    const rect = this.canvas.getBoundingClientRect()
    const ndc = new THREE.Vector2(((ev.clientX - rect.left) / rect.width) * 2 - 1, -((ev.clientY - rect.top) / rect.height) * 2 + 1)
    this.ray.setFromCamera(ndc, this.camera)
    let uid: string | null = null
    let paredeAcertada: { x: number; z: number; lado: Lado } | null = null
    if (this.conteudo) {
      // o primeiro objeto ou parede do andar ativo que o raio acerta
      for (const hit of this.ray.intersectObjects(this.conteudo.children, true)) {
        if (hit.object.userData.copa) continue   // árvore em caixas: só o tronco seleciona
        let o: THREE.Object3D | null = hit.object
        while (o && !o.userData.uid && !o.userData.parede) o = o.parent
        if (!o) continue
        if (o.userData.uid) { uid = o.userData.uid as string; break }
        const pa = o.userData.parede as { x: number; z: number; lado: Lado; andar: number }
        if (pa.andar === this.andar) { paredeAcertada = { x: pa.x, z: pa.z, lado: pa.lado }; break }
      }
    }
    const plano = new THREE.Plane(new THREE.Vector3(0, 1, 0), -this.andar * ALTURA_ANDAR)
    const p = this.ray.ray.intersectPlane(plano, new THREE.Vector3())
    if (!p) return null
    const tile = { x: Math.floor(p.x), z: Math.floor(p.z) }
    const vertice = { x: Math.round(p.x), z: Math.round(p.z) }
    const fx = p.x - tile.x, fz = p.z - tile.z
    // borda mais próxima entre as 4 do tile
    const cands: [number, { x: number; z: number; lado: Lado }][] = [
      [fz, { x: tile.x, z: tile.z, lado: 'n' }],
      [1 - fz, { x: tile.x, z: tile.z + 1, lado: 'n' }],
      [fx, { x: tile.x, z: tile.z, lado: 'o' }],
      [1 - fx, { x: tile.x + 1, z: tile.z, lado: 'o' }],
    ]
    cands.sort((a, b) => a[0] - b[0])
    return { tile, livre: { x: p.x, z: p.z }, vertice, borda: paredeAcertada ?? cands[0][1], uid }
  }

  mostrarPrevia(p: Previa) {
    // o mouse anda dentro do mesmo ladrilho o tempo todo: mesma prévia = nada a fazer
    const assinatura = p ? JSON.stringify({ ...p, modelo: p.tipo === 'objeto' ? p.modelo?.uuid ?? null : undefined, a: this.andar }) : ''
    if (assinatura === this.assinaturaPrevia) return
    this.assinaturaPrevia = assinatura
    // o fantasma usa a geometria guardada do modelo: sai da cena sem liberar; as peças verdes/vermelhas são compartilhadas
    for (const c of [...this.previa.children]) { this.previa.remove(c); if (!c.userData.fantasma) descartar(c) }
    const tinhaModelo = this.previaComModelo
    this.previaComModelo = false
    if (p && this.cena) {
      const mat = p.ok ? PREVIA_OK : PREVIA_ERRO
      const y = this.andar * ALTURA_ANDAR
      if (p.tipo === 'tiles' || p.tipo === 'bordas') {
        // uma malha instanciada para todos os ladrilhos/bordas (arrastar 30×30 de piso eram 900 malhas novas a cada movimento)
        const lista: { x: number; z: number; lado?: Lado }[] = p.tipo === 'tiles' ? p.tiles : p.bordas
        const im = new THREE.InstancedMesh(CUBO, mat, Math.max(1, lista.length))
        im.count = lista.length
        const m = new THREE.Matrix4(), q = new THREE.Quaternion(), giro = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 2)
        lista.forEach((t, i) => {
          if (p.tipo === 'tiles') m.compose(new THREE.Vector3(t.x + 0.5, y + 0.06, t.z + 0.5), q, new THREE.Vector3(0.96, 0.04, 0.96))
          else m.compose(new THREE.Vector3(t.lado === 'n' ? t.x + 0.5 : t.x, y + 0.25, t.lado === 'n' ? t.z : t.z + 0.5), t.lado === 'o' ? giro : q, new THREE.Vector3(1, 0.5, 0.16))
          im.setMatrixAt(i, m)
        })
        im.raycast = () => {}
        this.previa.add(im)
      } else {
        const { w, d } = tamanhoGirado(p.obj)
        const m = new THREE.Mesh(CUBO, mat)
        m.scale.set(w - 0.04, 0.06, d - 0.04)
        m.position.set(p.obj.x + w / 2, y + 0.08, p.obj.z + d / 2)
        this.previa.add(m)
        if (p.modelo) { this.previa.add(fantasma(p.modelo, p.obj, y)); this.previaComModelo = true }
      }
    }
    // o fantasma do modelo faz sombra: só aí a sombra muda
    if (this.previaComModelo || tinhaModelo) { this.coletar(); this.sombra() }
    this.sujo = true
  }

  /** Céu 360° e filtro de cinema da cena (ids de ceu.js e looks.json; null = sem). */
  usarAmbiente(ceu: string | null, look: string | null) {
    if (look !== this.pos.look) { this.pos.usar(look); this.sujo = true }
    if (ceu !== this.ceu) { this.ceu = ceu; this.ceuChave = ''; this.pintarCeu() }
  }

  /** Repinta o céu com o sol na hora da cena (só quando muda o céu ou o sol; espera o arrasto da hora parar). */
  private pintarCeu() {
    clearTimeout(this.ceuEspera)
    const c = this.ceu ? CEUS[this.ceu] : null
    if (!c || !this.cena) {
      if (this.ceuTex) { this.ceuTex.dispose(); this.ceuTex = null }
      if (this.luz) this.scene.background = new THREE.Color(this.luz.userData.fundo as string)
      this.sujo = true
      return
    }
    const [x, y, z] = estadoSol(this.cena.hora, this.cena.rumo).dir
    const sol = { azim: Math.round((Math.atan2(x, -z) * 180) / Math.PI), elev: Math.round((Math.asin(y) * 180) / Math.PI) }
    const chave = `${this.ceu}|${sol.azim}|${sol.elev}`
    if (chave === this.ceuChave) return
    this.ceuEspera = window.setTimeout(() => {
      this.ceuChave = chave
      const t = texturaCeu(THREE, c, { largura: 1024, sol })
      this.ceuTex?.dispose()
      this.ceuTex = t
      this.scene.background = t
      this.sujo = true
    }, this.ceuTex ? 150 : 0)
  }

  /** PNG do quadro atual (miniatura do cenário). */
  foto(): string {
    virarLista(this.placas, this.camera)
    this.renderer.shadowMap.needsUpdate = true
    this.pos.render(this.scene, this.camera)
    return this.canvas.toDataURL('image/png')   // logo depois de desenhar: o buffer ainda está lá
  }

  descartar() {
    this.alca.detach(); this.alca.dispose()
    cancelAnimationFrame(this.quadro)
    this.solta.abort()
    this.ro.disconnect()
    this.controles.dispose()
    descartar(this.scene)
    for (const { g } of this.paredes.values()) liberarTudo(g)
    this.paredes.clear()
    clearTimeout(this.ceuEspera)
    this.ceuTex?.dispose()
    this.pos.descartar()
    this.renderer.dispose()
  }
}

/** Peças da prévia (verde = cabe, vermelho = não cabe): as mesmas o tempo todo. */
const CUBO = new THREE.BoxGeometry(1, 1, 1)
CUBO.userData.compartilhado = true
const PREVIA_OK = new THREE.MeshBasicMaterial({ color: '#8fe04a', transparent: true, opacity: 0.35, depthWrite: false })
const PREVIA_ERRO = new THREE.MeshBasicMaterial({ color: '#ff3d55', transparent: true, opacity: 0.35, depthWrite: false })

/** Libera geometrias (materiais do montador são compartilhados e ficam) e o mapa de sombra das luzes (antes ficava na placa de vídeo a cada remontagem). */
function descartar(o: THREE.Object3D) {
  o.traverse((x) => {
    const m = x as THREE.Mesh
    if (m.geometry && !m.geometry.userData.compartilhado) m.geometry.dispose()
    if ((x as THREE.InstancedMesh).isInstancedMesh) (x as THREE.InstancedMesh).dispose()   // matrizes das instâncias
    const l = x as THREE.Light
    if (l.isLight) { l.shadow?.dispose(); l.dispose() }
  })
}
/** Libera mesmo as geometrias marcadas como compartilhadas (paredes que saíram do cache). */
function liberarTudo(o: THREE.Object3D) {
  o.traverse((x) => { const m = x as THREE.Mesh; if (m.geometry) m.geometry.dispose() })
}

const translucidos = new WeakMap<THREE.Material, THREE.Material>()
function translucido(m: THREE.Material) {
  let t = translucidos.get(m)
  if (!t) {
    t = m.clone()
    Object.assign(t, { transparent: true, opacity: 0.6, depthWrite: false, alphaTest: Math.min(m.alphaTest, 0.2) })
    translucidos.set(m, t)
  }
  return t
}
/** O próprio modelo, meio transparente, onde ele vai cair (mesma posição e giro do montador). */
function fantasma(modelo: THREE.Object3D, o: Pick<Objeto, 'x' | 'z' | 'w' | 'd' | 'rot' | 'y' | 'giro'> & Partial<Pick<Objeto, 'item' | 'escala'>>, y: number) {
  const g = new THREE.Group()
  g.userData.fantasma = true
  posicionar(g, o, y)
  const copia = modelo.clone()
  if (o.item && ehPorta(o.item)) {
    // porta: o fantasma já aparece encaixado na borda, como o montador vai pôr
    copia.scale.setScalar(o.escala ?? 1)
    copia.updateMatrixWorld(true)
    const b = new THREE.Box3().setFromObject(copia)
    if (!b.isEmpty()) {
      const e = encaixarPorta({ ...o, andar: 0 }, { min: b.min.toArray(), max: b.max.toArray() }, y, PISO_TOPO)
      g.position.set(...e.pos)
      g.rotation.set(0, -o.rot * (Math.PI / 2), 0)
    }
  }
  copia.traverse((x) => {
    const me = x as THREE.Mesh
    if (me.material) me.material = Array.isArray(me.material) ? me.material.map(translucido) : translucido(me.material)
  })
  g.add(copia)
  return g
}
