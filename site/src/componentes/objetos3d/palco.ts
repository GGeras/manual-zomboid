// Palco dos objetos 3D da tela inicial: UM contexto WebGL só (offscreen) desenha todos os objetos do catálogo que estão à vista
// e copia cada quadro para o <canvas> 2D do seu lugar na página (.obj3d). O canvas 2D rola junto com a página (nada de
// "descolar" ao rolar no celular) e não há um contexto WebGL por objeto (o navegador limita a ~16).
// Malhas e texturas ORIGINAIS do jogo (public/jogo/objetos.json, gerado por scripts/gerar-objetos.mjs a partir do catálogo).
// Interação: o objeto gira devagar; o ponteiro é a lanterna (ilumina todos pelo lado de onde está); passar o ponteiro ou focar
// o link levanta e vira o objeto para a frente, com o contorno na cor do caminho; arrastar gira com inércia (sem abrir o link).
// Só desenha o que está na tela; para com a aba escondida.
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

interface Malha { pos: number[]; uv: number[]; idx: number[] | number; nrm?: number[]; tex: string }
/** pose de cada objeto: o que fica em pé, o que encara a câmera (rad, aplicados depois de centralizar) */
// brilho: luz própria da textura (0..1) para objeto de textura escura (rádio militar camuflado) não sumir na noite
const POSE: Record<string, { x?: number; y?: number; z?: number; auto?: boolean; espelho?: boolean; escala?: number; brilho?: number; aspereza?: number; metal?: number }> = {
  // arma deitada, cano para a direita e um pouco para cima; y: π vira a malha no eixo do cano (sem ele, o fuste e a coronha ficavam para cima)
  shotgunsawnoff: { auto: true, y: Math.PI, z: 1.25, aspereza: 0.55, metal: 0.15 },
  revolver: { auto: true, z: -1.2, aspereza: 0.45, metal: 0.35 },
  bookfancyclosed: { auto: true, escala: 0.92 },
  vhs: { auto: true, espelho: true, escala: 0.9 }, // a capa vem espelhada na malha: espelhar em pé deixa "MOVIE" legível
  spiffoplushie: { y: Math.PI }, // o rosto fica em -Z na malha: vira para a câmera
  manpackradio_ground: { auto: true, z: -0.62, brilho: 0.32 }, // antena inclinada: o corpo do rádio cresce no quadro
  radio_black: { y: 0.5, x: 0.12, brilho: 0.18 },
}

interface Lugar {
  el: HTMLElement; tela: HTMLCanvasElement; ctx: CanvasRenderingContext2D; alvo: HTMLElement; obj: THREE.Mesh; cor: THREE.Color
  w: number; h: number; visivel: boolean
  giro: number; vel: number; fase: number; mira: number // mira 0..1 (ponteiro em cima / foco)
  arrasto: { x: number; t: number; moveu: boolean } | null; dentro: boolean; foco: boolean; desfazer: () => void
}

export function ligarPalco(dados: { obj: Record<string, Malha> }, leve: boolean) {
  const DPR = Math.min(devicePixelRatio || 1, 2)
  // superamostragem: desenha maior e reduz no canvas 2D (bordas lisas, textura nítida). Os lugares são pequenos: sai barato
  const SS = leve ? 1.25 : 1.6
  const gl = document.createElement('canvas')
  const renderer = new THREE.WebGLRenderer({ canvas: gl, antialias: true, alpha: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(1); renderer.setClearColor(0x000000, 0); renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.2
  renderer.setScissorTest(true)
  let W = 0, H = 0
  const crescer = (w: number, h: number) => { if (w <= W && h <= H) return; W = Math.max(W, w); H = Math.max(H, h); renderer.setSize(W, H, false) }

  const cena = new THREE.Scene()
  // reflexo suave de ambiente (sala neutra pré-filtrada): dá volume e brilho de material, sem textura nova
  const pm = new THREE.PMREMGenerator(renderer); const amb = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose()
  cena.environment = amb; cena.environmentIntensity = 0.22
  cena.add(new THREE.HemisphereLight('#c9d6ea', '#3a2c20', 1.45)) // noite: céu frio, chão quente
  const chave = new THREE.DirectionalLight('#fff1e2', 1.5); chave.position.set(-1.5, 2, 2.5); cena.add(chave)
  const lanterna = new THREE.PointLight('#ffe2bd', 0, 9, 1.4); cena.add(lanterna) // o ponteiro
  const contorno = new THREE.DirectionalLight('#ffffff', 0); contorno.position.set(1.2, 1, -2.5); cena.add(contorno) // cor do caminho
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 20); camera.position.set(0, 0.06, 2.35); camera.lookAt(0, 0, 0)

  // ---- malhas: centraliza, deixa em pé e normaliza o tamanho (o maior lado = 1) ----
  const modelos: Record<string, THREE.Mesh> = {}
  const carga = new THREE.TextureLoader()
  const geometrias: THREE.BufferGeometry[] = [], materiais: THREE.Material[] = [], texturas: THREE.Texture[] = []
  function modelo(nome: string) {
    if (modelos[nome]) return modelos[nome]
    const m = dados.obj[nome]; if (!m) return null
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(m.pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(m.uv, 2))
    g.setIndex(typeof m.idx === 'number' ? Array.from({ length: m.idx }, (_, i) => i) : m.idx)
    if (m.nrm) g.setAttribute('normal', new THREE.Float32BufferAttribute(m.nrm, 3)); else g.computeVertexNormals()
    g.computeBoundingBox(); const c = g.boundingBox!.getCenter(new THREE.Vector3()); g.translate(-c.x, -c.y, -c.z)
    const p = POSE[nome] ?? {}
    if (p.auto) {
      // o maior lado fica em pé (Y), o mais fino aponta para a câmera (Z): machado em pé, livro e fita de frente
      const s = g.boundingBox!.getSize(new THREE.Vector3()), eixos = [['x', s.x], ['y', s.y], ['z', s.z]] as const
      const ord = [...eixos].sort((a, b) => b[1] - a[1]).map((e) => e[0]) // [maior, meio, menor]
      const col = (e: 'x' | 'y' | 'z') => new THREE.Vector3(e === 'x' ? 1 : 0, e === 'y' ? 1 : 0, e === 'z' ? 1 : 0)
      const X = col(ord[1]), Y = col(ord[0]), Z = new THREE.Vector3().crossVectors(X, Y) // base direita: nada espelhado
      g.applyMatrix4(new THREE.Matrix4().makeBasis(X, Y, Z).transpose())
    }
    if (p.espelho) g.scale(1, -1, 1) // espelha em pé (o DoubleSide mantém as faces visíveis)
    g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(p.x ?? 0, p.y ?? 0, p.z ?? 0)))
    g.computeBoundingBox(); const s = g.boundingBox!.getSize(new THREE.Vector3()), c2 = g.boundingBox!.getCenter(new THREE.Vector3())
    g.translate(-c2.x, -c2.y, -c2.z); g.scale(1 / Math.max(s.x, s.y, s.z), 1 / Math.max(s.x, s.y, s.z), 1 / Math.max(s.x, s.y, s.z))
    if (p.escala) g.scale(p.escala, p.escala, p.escala)
    // medidas para enquadrar girando em Y: meia altura e o maior raio no plano do chão
    const P = g.attributes.position as THREE.BufferAttribute; let hx = 0, hy = 0, hz = 0, rxz = 0
    for (let i = 0; i < P.count; i++) { hx = Math.max(hx, Math.abs(P.getX(i))); hy = Math.max(hy, Math.abs(P.getY(i))); hz = Math.max(hz, Math.abs(P.getZ(i))); rxz = Math.max(rxz, Math.hypot(P.getX(i), P.getZ(i))) }
    g.userData.medida = { hx, hy, hz, rxz }
    const t = carga.load(m.tex); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.minFilter = THREE.LinearMipmapLinearFilter
    const mat = new THREE.MeshStandardMaterial({ map: t, roughness: p.aspereza ?? 0.72, metalness: p.metal ?? 0.05, alphaTest: 0.3, side: THREE.DoubleSide,
      emissive: new THREE.Color('#000'), emissiveMap: t })
    mat.userData.brilho = p.brilho ?? 0.06
    geometrias.push(g); materiais.push(mat); texturas.push(t)
    return (modelos[nome] = new THREE.Mesh(g, mat))
  }

  // ---- lugares na página ----
  const lugares = new Map<HTMLElement, Lugar>()
  let px = -1, py = -1, temPonteiro = false
  const io = new IntersectionObserver((es) => { for (const e of es) { const l = lugares.get(e.target as HTMLElement); if (l) l.visivel = e.isIntersecting } acordar() }, { rootMargin: '80px' })
  const ro = new ResizeObserver((es) => { for (const e of es) { const l = lugares.get(e.target as HTMLElement); if (l) medir(l) } acordar() })
  function medir(l: Lugar) {
    const r = l.el.getBoundingClientRect(); l.w = Math.max(1, Math.round(r.width * DPR)); l.h = Math.max(1, Math.round(r.height * DPR))
    l.tela.width = l.w; l.tela.height = l.h; l.ctx.imageSmoothingEnabled = true; l.ctx.imageSmoothingQuality = 'high'
  }
  function registrar(el: HTMLElement) {
    if (lugares.has(el)) return
    const base = modelo(el.dataset.obj3d ?? ''); const tela = el.querySelector('canvas'); const ctx = tela?.getContext('2d')
    if (!base || !tela || !ctx) return
    const obj = base.clone(); obj.material = (base.material as THREE.MeshStandardMaterial).clone(); materiais.push(obj.material as THREE.Material)
    const alvo = (el.closest('a,button') as HTMLElement | null) ?? el
    const l: Lugar = { el, tela, ctx, alvo, obj, cor: new THREE.Color(getComputedStyle(el).getPropertyValue('--cor').trim() || '#ff3d55'), w: 1, h: 1, visivel: false,
      giro: 0, vel: 0, fase: Math.random() * 10, mira: 0, arrasto: null, dentro: false, foco: false, desfazer: () => {} }
    // arrastar gira (horizontal; a rolagem vertical continua com o navegador: touch-action pan-y no CSS)
    const baixo = (e: PointerEvent) => { if (e.button) return; l.arrasto = { x: e.clientX, t: performance.now(), moveu: false } }
    const mover = (e: PointerEvent) => {
      const a = l.arrasto; if (!a) return
      const dx = e.clientX - a.x, dt = Math.max(1, performance.now() - a.t)
      if (Math.abs(dx) > 4) { a.moveu = true; el.setPointerCapture?.(e.pointerId) }
      if (a.moveu) { l.giro += dx * 0.012; l.vel = THREE.MathUtils.clamp((dx * 0.012) / (dt / 1000), -14, 14) }
      a.x = e.clientX; a.t = performance.now(); acordar()
    }
    // o clique que o navegador manda logo após soltar (se mandar) é engolido; depois disso o link volta a abrir normal
    const cima = () => { const a = l.arrasto; l.arrasto = null; if (a?.moveu) { l.el.dataset.arrastou = '1'; setTimeout(() => delete l.el.dataset.arrastou, 0) } }
    // arrastou: o clique que vem junto não abre o link
    const clique = (e: MouseEvent) => { if (l.el.dataset.arrastou) { e.preventDefault(); e.stopPropagation(); delete l.el.dataset.arrastou } }
    const entra = () => { l.dentro = true; acordar() }, sai = () => { l.dentro = false }
    const foca = () => { l.foco = true; acordar() }, desfoca = () => { l.foco = false }
    el.addEventListener('pointerdown', baixo); el.addEventListener('pointermove', mover); el.addEventListener('pointerup', cima); el.addEventListener('pointercancel', cima)
    l.alvo.addEventListener('click', clique, true); l.alvo.addEventListener('pointerenter', entra); l.alvo.addEventListener('pointerleave', sai)
    l.alvo.addEventListener('focusin', foca); l.alvo.addEventListener('focusout', desfoca)
    l.desfazer = () => {
      el.removeEventListener('pointerdown', baixo); el.removeEventListener('pointermove', mover); el.removeEventListener('pointerup', cima); el.removeEventListener('pointercancel', cima)
      l.alvo.removeEventListener('click', clique, true); l.alvo.removeEventListener('pointerenter', entra); l.alvo.removeEventListener('pointerleave', sai)
      l.alvo.removeEventListener('focusin', foca); l.alvo.removeEventListener('focusout', desfoca)
    }
    lugares.set(el, l); medir(l); io.observe(el); ro.observe(el)
  }
  function soltar(el: HTMLElement) { const l = lugares.get(el); if (!l) return; l.desfazer(); io.unobserve(el); ro.unobserve(el); lugares.delete(el); delete el.dataset.pronto }
  const varrer = () => {
    document.querySelectorAll<HTMLElement>('[data-obj3d]').forEach(registrar)
    for (const el of [...lugares.keys()]) if (!el.isConnected) soltar(el)
  }
  const mo = new MutationObserver(varrer); mo.observe(document.body, { childList: true, subtree: true }); varrer()

  const aoMover = (e: PointerEvent) => { if (e.pointerType === 'touch') return; px = e.clientX; py = e.clientY; temPonteiro = true; acordar() }
  addEventListener('pointermove', aoMover, { passive: true })

  // ---- laço: só roda com algo à vista; para com a aba escondida ----
  let pedido = 0, antes = performance.now()
  const v = new THREE.Vector3()
  function quadro(agora: number) {
    pedido = 0
    const dt = Math.min(0.05, (agora - antes) / 1000); antes = agora
    let algum = false
    for (const l of lugares.values()) {
      if (!l.visivel || document.hidden) continue
      const r = l.el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) continue
      algum = true
      // giro: parado, balança perto da frente (sempre legível: arma de lado, Spiffo de rosto); arrastado, gira livre e a
      // inércia freia até voltar à frente mais próxima; mirado, encara a câmera
      const quer = l.dentro || l.foco ? 1 : 0
      l.mira += (quer - l.mira) * Math.min(1, dt * 7)
      if (!l.arrasto) {
        l.vel *= Math.exp(-dt * 2.2); l.giro += l.vel * dt
        if (Math.abs(l.vel) < 0.6) {
          const frente = Math.round(l.giro / (Math.PI * 2)) * Math.PI * 2 + Math.sin(l.fase * 0.45) * 0.75 * (1 - l.mira * 0.7)
          l.giro += (frente - l.giro) * Math.min(1, dt * (1.2 + l.mira * 3))
        }
      }
      l.fase += dt
      const o = l.obj
      o.rotation.set(Math.sin(l.fase * 0.8) * 0.06 - l.mira * 0.08, l.giro, Math.sin(l.fase * 0.6) * 0.04)
      o.position.set(0, Math.sin(l.fase * 1.3) * 0.02 + l.mira * 0.03, 0)
      o.scale.setScalar(1 + l.mira * 0.06)
      // lanterna = o ponteiro, vista deste lugar (perto ilumina forte; longe, um resto de luz vindo daquele lado)
      if (temPonteiro) {
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2, s = Math.max(r.width, r.height)
        const dx = (px - cx) / s, dy = (py - cy) / s, d = Math.hypot(dx, dy)
        v.set(THREE.MathUtils.clamp(dx, -2.5, 2.5), THREE.MathUtils.clamp(-dy, -2.5, 2.5), 1.6)
        lanterna.position.copy(v); lanterna.intensity = 2.6 * Math.max(0.25, 1 - d / 2.2) + l.mira * 1
      } else { lanterna.position.set(-0.5, 0.7, 1.7); lanterna.intensity = 3.4 + l.mira * 1.5 } // toque: luz fixa de frente
      contorno.color.copy(l.cor); contorno.intensity = 0.4 + l.mira * 1.6
      const mat = o.material as THREE.MeshStandardMaterial; const b = mat.userData.brilho as number
      mat.emissive.setRGB(b, b, b).lerp(l.cor, l.mira * 0.25).multiplyScalar(1 + l.mira * 0.5)
      camera.aspect = l.w / l.h; camera.updateProjectionMatrix()
      // enquadra o objeto como ele fica parado (de frente, balançando): largura pela meia largura, com folga para o balanço;
      // girando inteiro (arrasto) ele pode encostar na borda por um instante, mas não fica minúsculo no lugar
      const { hx, hy, hz, rxz } = o.geometry.userData.medida as { hx: number; hy: number; hz: number; rxz: number }
      const tv = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)), th = tv * camera.aspect
      const dist = hz + Math.max((hy * 1.28 + 0.05) / tv, (Math.max(hx, rxz * 0.85) * 1.28) / th)
      camera.position.set(0, 0.04, dist); camera.lookAt(0, 0, 0)
      cena.add(o)
      const rw = Math.round(l.w * SS), rh = Math.round(l.h * SS); crescer(rw, rh)
      renderer.setViewport(0, H - rh, rw, rh); renderer.setScissor(0, H - rh, rw, rh); renderer.clear(); renderer.render(cena, camera)
      cena.remove(o)
      l.ctx.clearRect(0, 0, l.w, l.h); l.ctx.drawImage(gl, 0, 0, rw, rh, 0, 0, l.w, l.h)
      if (!l.el.dataset.pronto) l.el.dataset.pronto = ''
    }
    if (algum) pedido = requestAnimationFrame(quadro)
  }
  function acordar() { if (!pedido && !document.hidden) { antes = performance.now(); pedido = requestAnimationFrame(quadro) } }
  const aoVer = () => acordar()
  document.addEventListener('visibilitychange', aoVer)
  acordar()

  return {
    destruir() {
      cancelAnimationFrame(pedido); mo.disconnect(); io.disconnect(); ro.disconnect()
      for (const el of [...lugares.keys()]) soltar(el)
      removeEventListener('pointermove', aoMover); document.removeEventListener('visibilitychange', aoVer)
      geometrias.forEach((g) => g.dispose()); materiais.forEach((m) => m.dispose()); texturas.forEach((t) => t.dispose()); amb.dispose(); renderer.dispose()
    },
  }
}
