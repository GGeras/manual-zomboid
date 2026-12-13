/**
 * Prévias ao vivo do Catálogo para o que não tem arquivo renderizado: céu 360° (arrastar para olhar em volta)
 * e filtro de cinema (antes × depois numa imagem do catálogo). Carregadas sob demanda: o three.js só baixa
 * quando um desses itens abre.
 */
import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { CEUS, texturaCeu, type Ceu } from '../sandbox/ceu.js'
import { LOOKS, materialLook } from '../sandbox/look'

const caixa = 'relative mx-auto aspect-[9/16] w-full max-h-[56vh] overflow-hidden rounded-md border border-borda bg-chao'

/** Céu 360°: arrastar olha em volta; parado, gira devagar. Embaixo, a textura inteira (2:1). */
export default function VisorCeu({ id, ceu }: { id: string; ceu?: Ceu }) {
  const tela = useRef<HTMLCanvasElement>(null)
  const faixa = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ceu ?? CEUS[id]
    const cv = tela.current!
    if (!c) return
    const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true })
    r.outputColorSpace = THREE.SRGBColorSpace
    const cena = new THREE.Scene()
    const tex = texturaCeu(THREE, c, { largura: 2048, tela: faixa.current! })
    cena.background = tex
    const cam = new THREE.PerspectiveCamera(70, 9 / 16, 0.1, 10)
    let yaw = ((c.sol?.azim ?? 0) * Math.PI) / 180, pitch = 0.15, mexeu = 0, quadro = 0, ant = 0
    const ajustar = () => { const w = cv.clientWidth || 1, h = cv.clientHeight || 1; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix() }
    const ro = new ResizeObserver(ajustar); ro.observe(cv); ajustar()
    const laco = (t = 0) => {
      quadro = requestAnimationFrame(laco)
      if (t - mexeu > 2500) yaw += Math.min(0.05, (t - ant) / 1000) * 0.08
      ant = t
      // azim 0 = norte (-z), 90 = leste (+x): a câmera olha na direção (sin yaw, ·, -cos yaw)
      cam.lookAt(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch))
      r.render(cena, cam)
    }
    laco()
    let arrasto: { x: number; y: number } | null = null
    const baixo = (e: PointerEvent) => { arrasto = { x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId) }
    const move = (e: PointerEvent) => {
      if (!arrasto) return
      yaw -= (e.clientX - arrasto.x) * 0.006; pitch = Math.max(-1.2, Math.min(1.4, pitch + (e.clientY - arrasto.y) * 0.006))
      arrasto = { x: e.clientX, y: e.clientY }; mexeu = performance.now()
    }
    const cima = () => { arrasto = null; mexeu = performance.now() }
    cv.addEventListener('pointerdown', baixo); cv.addEventListener('pointermove', move); cv.addEventListener('pointerup', cima)
    return () => {
      cancelAnimationFrame(quadro); ro.disconnect()
      cv.removeEventListener('pointerdown', baixo); cv.removeEventListener('pointermove', move); cv.removeEventListener('pointerup', cima)
      tex.dispose(); r.dispose()
    }
  }, [id, ceu])
  return (
    <div className="min-w-0 space-y-2">
      <div className={caixa}><canvas ref={tela} className="size-full cursor-grab touch-none active:cursor-grabbing" aria-label="Céu 360°: arraste para olhar em volta" /></div>
      <p className="hud text-center text-apagado">arraste para olhar em volta · textura inteira:</p>
      <canvas ref={faixa} className="w-full rounded border border-borda" aria-label="Textura equirretangular do céu" />
    </div>
  )
}

/** Filtro de cinema numa imagem (blob/URL): divisória arrastável, esquerda = sem filtro, direita = com o look. */
export function VisorFiltro({ look, imagem }: { look: string; imagem: string | null }) {
  const tela = useRef<HTMLCanvasElement>(null)
  const [corte, setCorte] = useState(0.5)
  const mat = useRef<THREE.ShaderMaterial | null>(null)
  const desenhar = useRef<() => void>(() => {})
  useEffect(() => {
    const L = LOOKS[look]
    const cv = tela.current!
    if (!L) return
    const r = new THREE.WebGLRenderer({ canvas: cv, preserveDrawingBuffer: false })
    const cena = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const m = materialLook(L, null, false)
    mat.current = m
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m)
    quad.frustumCulled = false
    cena.add(quad)
    let tex: THREE.Texture | null = null, vivo = true
    desenhar.current = () => { if (vivo && tex) r.render(cena, cam) }
    const usar = (t: THREE.Texture, w: number, h: number) => {
      t.colorSpace = THREE.NoColorSpace   // a imagem fica em sRGB cru: o look trabalha nela como o ffmpeg no vídeo
      tex = t; m.uniforms.tImg.value = t
      const k = Math.min(1, 1280 / Math.max(w, h))
      cv.width = Math.round(w * k); cv.height = Math.round(h * k)
      r.setSize(cv.width, cv.height, false)
      m.uniforms.uRes.value.set(cv.width, cv.height)
      m.uniforms.uTempo.value = 0.37
      desenhar.current()
    }
    if (imagem) new THREE.TextureLoader().load(imagem, (t) => vivo && usar(t, (t.image as HTMLImageElement).width, (t.image as HTMLImageElement).height))
    else {
      // sem imagem: o céu do entardecer serve de amostra
      const pano = document.createElement('canvas')
      const t = texturaCeu(THREE, 'entardecer', { largura: 1024, tela: pano })
      usar(t, pano.width, pano.height)
    }
    return () => { vivo = false; tex?.dispose(); m.dispose(); quad.geometry.dispose(); r.dispose(); mat.current = null }
  }, [look, imagem])
  useEffect(() => { if (mat.current) { mat.current.uniforms.uCorte.value = corte; desenhar.current() } }, [corte])
  return (
    <div className="min-w-0 space-y-2">
      <div className={`${caixa} grid place-items-center`}>
        <canvas ref={tela} className="max-h-full max-w-full" aria-label={`Filtro ${look}: antes à esquerda, depois à direita`} />
      </div>
      <label className="hud flex items-center gap-2 text-apagado">
        <span>sem filtro</span>
        <input type="range" min={0} max={1} step={0.01} value={corte} onChange={(e) => setCorte(Number(e.target.value))} className="flex-1 accent-[var(--color-osso)]" aria-label="Divisória antes e depois" />
        <span>com filtro</span>
      </label>
    </div>
  )
}
