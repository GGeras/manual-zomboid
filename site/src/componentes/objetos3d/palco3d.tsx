'use client'
// Liga o palco dos objetos 3D depois que a página aparece (import dinâmico: o three.js não entra no carregamento da página).
// Não liga com movimento reduzido, economia de dados ou sem placa de vídeo de verdade: ficam os ícones 2D.
import { useEffect } from 'react'

export function Palco3D() {
  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || nav.connection?.saveData || !gpuDeVerdade()) return
    const leve = innerWidth < 768 || (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4
    let vivo = true, ctrl: { destruir(): void } | null = null
    const ligar = async () => {
      try {
        const [{ ligarPalco }, dados] = await Promise.all([import('./palco'), fetch('/jogo/objetos.json').then((r) => (r.ok ? r.json() : Promise.reject()))])
        if (!vivo) return
        ctrl = ligarPalco(dados, leve)
        document.documentElement.dataset.palco3d = ''
      } catch { /* sem 3D: ficam os ícones */ }
    }
    const ric = (window as Window & { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number }).requestIdleCallback
    const id = ric ? ric(ligar, { timeout: 1500 }) : window.setTimeout(ligar, 600)
    return () => { vivo = false; if (!ric) clearTimeout(id); ctrl?.destruir(); delete document.documentElement.dataset.palco3d }
  }, [])
  return null
}

/** WebGL com placa de vídeo de verdade (SwiftShader, llvmpipe, "software" travam a página: ficam os ícones) */
function gpuDeVerdade() {
  const gl = document.createElement('canvas').getContext('webgl2') ?? document.createElement('canvas').getContext('webgl')
  if (!gl) return false
  const info = gl.getExtension('WEBGL_debug_renderer_info')
  const placa = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER))
  gl.getExtension('WEBGL_lose_context')?.loseContext()
  return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(placa)
}
