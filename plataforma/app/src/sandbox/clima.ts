/**
 * Prévia do clima na Sandbox. No vídeo quem desenha é o código dos episódios (sets.js rain, cenarios.js
 * neve/neblina/calor, extra/clima2.js vento/tempestade/incêndio): aqui vão as partículas com as mesmas contas e o tom da imagem por filtro.
 * Vento e incêndio não têm partícula aqui (o balanço da vegetação e o fogo só aparecem no vídeo).
 */
import * as THREE from 'three'
import type { Clima } from './cena'

/** Filtro do canvas (os mesmos tons das camadas do vídeo, simplificados). */
export const FILTRO_CLIMA: Record<Clima, string> = {
  chuva: 'saturate(.8) brightness(.85)',
  neve: 'saturate(.85) brightness(1.08)',
  neblina: 'saturate(.6) contrast(.7) brightness(1.2)',
  calor: 'saturate(1.22) sepia(.14) brightness(1.09) contrast(1.04)',
  vento: 'saturate(.95) brightness(.97)',
  tempestade: 'saturate(.6) brightness(.62) contrast(1.05)',
  incendio: 'saturate(1.15) sepia(.3) brightness(.8)',
}

const R = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }

/** Chuva ou neve sobre o terreno; `userData.mover(segundos)` anima. null = clima sem partículas. */
export function montarClima(clima: Clima, largura: number, profundidade: number): THREE.Object3D | null {
  if (clima !== 'chuva' && clima !== 'neve' && clima !== 'tempestade') return null
  const lx = largura + 4, lz = profundidade + 4, cx = largura / 2, cz = profundidade / 2
  const chuva = clima !== 'neve'   // tempestade: a chuva forte
  const n = Math.min(clima === 'tempestade' ? 6000 : 4000, Math.round(lx * lz * (clima === 'tempestade' ? 4 : chuva ? 2.6 : 1.5)))
  const pos = new Float32Array(n * (chuva ? 6 : 3))
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  const o = chuva
    ? new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#c8d6e6', transparent: true, opacity: 0.55, depthWrite: false }))
    : new THREE.Points(g, new THREE.PointsMaterial({ color: '#ffffff', size: 4, sizeAttenuation: false, transparent: true, opacity: 0.9, depthWrite: false }))
  o.frustumCulled = false
  o.name = `clima:${clima}`
  o.raycast = () => {}   // não atrapalha o clique nos objetos
  o.userData.mover = (segundos: number) => {
    const f = segundos * 30
    for (let i = 0; i < n; i++) {
      const x = cx + (R(i) - 0.5) * lx, z = cz + (R(i + 900) - 0.5) * lz
      if (chuva) {
        const perto = R(i + 33), y = 7 - ((f * (0.45 + perto * 0.3) + R(i + 400) * 7) % 7), l = 0.25 + perto * 0.4, v = 0.1 + 0.06 * Math.sin(f * 0.013)
        pos.set([x + v * y, y, z + v * y * 0.4, x + v * (y - l), y - l, z + v * (y - l) * 0.4], i * 6)
      } else {
        const queda = (f * (0.035 + R(i + 77) * 0.03) + R(i + 9) * 8) % 8, balanco = Math.sin(f * (0.04 + R(i + 3) * 0.03) + i) * 0.28, v = queda * 0.2
        pos.set([x + balanco - v, 8 - queda, z + balanco * 0.6 - v * 0.45], i * 3)
      }
    }
    g.attributes.position.needsUpdate = true
  }
  o.userData.mover(0)
  return o
}
