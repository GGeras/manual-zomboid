/**
 * Móveis têm um desenho por lado (o jogo desenha até 4). Qual aparece depende do giro do objeto E do quadrante da câmera,
 * como no jogo ao girar a vista. Lados na ordem [S, E, N, W]: S = +z, E = +x, N = -z, W = -x.
 */
import * as THREE from 'three'

const QUARTO = Math.PI / 2
const mod4 = (n: number) => ((Math.round(n) % 4) + 4) % 4

/** 0 = vista do jogo (câmera em +x +z); cada passo é a câmera 90° adiante. */
export const quadrante = (dx: number, dz: number) => mod4((Math.atan2(dx, dz) - Math.PI / 4) / QUARTO)

/** base: lado do sprite do catálogo; anguloObjeto: rotation.y do objeto na cena (-rot · 90°). */
export const ladoVisivel = (base: number, anguloObjeto: number, q: number) => mod4(base + anguloObjeto / QUARTO - q)

/**
 * Vira para a câmera os móveis dentro de `raiz`: cada um tem 4 filhos (um por lado) e `userData.giros.base`.
 * A caixa acompanha a câmera, para o desenho continuar nas faces de frente.
 */
export function orientarSprites(raiz: THREE.Object3D, q: number) {
  raiz.traverse((o) => {
    const g = o.userData.giros as { base: number } | undefined
    if (!g || !o.parent) return
    const angulo = o.parent.rotation.y
    const lado = ladoVisivel(g.base, angulo, q)
    o.children.forEach((c, i) => (c.visible = i === lado))
    o.rotation.y = q * QUARTO - angulo
  })
}
