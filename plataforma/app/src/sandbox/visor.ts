/**
 * Visor do sandbox: renderer, câmera, grid e o "ponteiro" no chão do andar ativo.
 * Botão esquerdo é das ferramentas; direito gira, meio (ou Shift+direito) arrasta, roda dá zoom.
 */
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import type { Camera, Cena, Lado, Objeto } from './cena'
import { tamanhoGirado } from './cena'
import { ALTURA_ANDAR, montarCena, montarLuz, type OpcoesMontagem } from './montador'

/** Onde o ponteiro está no chão do andar ativo. */
export type Ponto = {
  /** tile sob o ponteiro (pode estar fora do terreno) */
  tile: { x: number; z: number }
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
  | { tipo: 'objeto'; obj: Pick<Objeto, 'x' | 'z' | 'w' | 'd' | 'rot'>; ok: boolean }
  | null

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

  constructor(private canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.controles = new OrbitControls(this.camera, canvas)
    this.controles.mouseButtons = { LEFT: null as unknown as THREE.MOUSE, MIDDLE: THREE.MOUSE.PAN, RIGHT: THREE.MOUSE.ROTATE }
    this.controles.enableDamping = true
    this.controles.maxPolarAngle = Math.PI * 0.49
    this.controles.addEventListener('change', () => (this.sujo = true))
    this.previa.name = 'previa'
    this.scene.add(this.previa)
    this.ro = new ResizeObserver(() => this.ajustar())
    this.ro.observe(canvas.parentElement ?? canvas)
    this.ajustar()
    const laco = () => {
      this.quadro = requestAnimationFrame(laco)
      if (this.controles.update() || this.sujo) { this.renderer.render(this.scene, this.camera); this.sujo = false }
    }
    laco()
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
    if (this.conteudo) { this.scene.remove(this.conteudo); descartar(this.conteudo) }
    this.conteudo = montarCena(c, { ...op, andarVisivel: andar })
    this.scene.add(this.conteudo)
    if (mudouLuz) {
      if (this.luz) this.scene.remove(this.luz)
      this.luz = montarLuz(c)
      this.scene.add(this.luz)
      this.scene.background = new THREE.Color(this.luz.userData.fundo as string)
    }
    if (mudouTerreno || mudouAndar || !this.grid) this.montarGrid()
    if (mudouTerreno) this.vistaIso()
    this.sujo = true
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
    return { tile, vertice, borda: paredeAcertada ?? cands[0][1], uid }
  }

  mostrarPrevia(p: Previa) {
    for (const c of [...this.previa.children]) { this.previa.remove(c); descartar(c) }
    if (p && this.cena) {
      const cor = p.ok ? '#8fe04a' : '#ff3d55'
      const mat = new THREE.MeshBasicMaterial({ color: cor, transparent: true, opacity: 0.35, depthWrite: false })
      const y = this.andar * ALTURA_ANDAR
      if (p.tipo === 'tiles') {
        for (const t of p.tiles) {
          const m = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.04, 0.96), mat)
          m.position.set(t.x + 0.5, y + 0.06, t.z + 0.5)
          this.previa.add(m)
        }
      } else if (p.tipo === 'bordas') {
        for (const b of p.bordas) {
          const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.5, 0.16), mat)
          m.position.set(b.lado === 'n' ? b.x + 0.5 : b.x, y + 0.25, b.lado === 'n' ? b.z : b.z + 0.5)
          if (b.lado === 'o') m.rotation.y = Math.PI / 2
          this.previa.add(m)
        }
      } else {
        const { w, d } = tamanhoGirado(p.obj)
        const m = new THREE.Mesh(new THREE.BoxGeometry(w - 0.04, 0.06, d - 0.04), mat)
        m.position.set(p.obj.x + w / 2, y + 0.08, p.obj.z + d / 2)
        this.previa.add(m)
      }
    }
    this.sujo = true
  }

  /** PNG do quadro atual (miniatura do cenário). */
  foto(): string {
    this.renderer.render(this.scene, this.camera)
    return this.canvas.toDataURL('image/png')
  }

  descartar() {
    cancelAnimationFrame(this.quadro)
    this.ro.disconnect()
    this.controles.dispose()
    descartar(this.scene)
    this.renderer.dispose()
  }
}

/** Libera geometrias (materiais do montador são compartilhados e ficam). */
function descartar(o: THREE.Object3D) {
  o.traverse((x) => {
    const m = x as THREE.Mesh
    if (m.geometry && !m.geometry.userData.compartilhado) m.geometry.dispose()
  })
}
