/**
 * Malha original do jogo para a Sandbox (regra 14): objetos de `assets/pz/itens/<Cat>.js#<malha>`.
 * O arquivo da categoria vem do bucket 'catalogo' (modelos/itens/<Cat>.json, subido por
 * plataforma/scripts/sandbox_modelos.py). Monta igual ao `itemModel` do projeto/pz.js:
 * textura do jogo, matriz `frame`, x espelhado e escala 1,94, pousado no chão e centrado.
 */
import * as THREE from 'three'
import { supabase } from '../supabase'

type Malha = { pos: number[]; nrm?: number[]; uv?: number[]; idx: number[] | number; frame?: number[] | null }
type Arquivo = { mesh: Record<string, Malha>; tex: Record<string, string> }

const ESCALA = 1.94
const RE = /^assets\/pz\/itens\/(\w+)\.js#(.+)$/

/** Fonte da malha de um item do catálogo, ou null (fica o marcador). */
export function fonteDoItem(arquivo: string | undefined): { cat: string; malha: string } | null {
  const m = arquivo ? RE.exec(arquivo) : null
  return m ? { cat: m[1], malha: m[2] } : null
}

const arquivos = new Map<string, Promise<Arquivo | null>>()
function baixar(cat: string): Promise<Arquivo | null> {
  let p = arquivos.get(cat)
  if (!p) {
    p = (async () => {
      const { data, error } = await supabase.storage.from('catalogo').createSignedUrl(`modelos/itens/${cat}.json`, 3600)
      if (error || !data) return null   // ainda não subido: marcador
      const r = await fetch(data.signedUrl)
      return r.ok ? ((await r.json()) as Arquivo) : null
    })().catch(() => null)
    arquivos.set(cat, p)
  }
  return p
}

const texturas = new Map<string, THREE.Texture>()
function textura(src: string) {
  let t = texturas.get(src)
  if (!t) {
    t = new THREE.TextureLoader().load(src)
    t.colorSpace = THREE.SRGBColorSpace
    texturas.set(src, t)
  }
  return t
}

/** Molde pronto por malha; cada uso é um clone (geometria e material compartilhados). */
const moldes = new Map<string, Promise<THREE.Object3D | null>>()

export function carregarModelo(arquivo: string | undefined): Promise<THREE.Object3D | null> {
  const f = fonteDoItem(arquivo)
  if (!f) return Promise.resolve(null)
  const k = `${f.cat}#${f.malha}`
  let p = moldes.get(k)
  if (!p) {
    p = baixar(f.cat).then((a) => {
      const m = a?.mesh[f.malha]
      if (!m) return null
      const g = new THREE.BufferGeometry()
      g.userData.compartilhado = true   // o visor não descarta: os clones usam a mesma
      g.setAttribute('position', new THREE.Float32BufferAttribute(m.pos, 3))
      if (m.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(m.uv, 2))
      g.setIndex(typeof m.idx === 'number' ? Array.from({ length: m.idx }, (_, i) => i) : m.idx)
      if (m.nrm) g.setAttribute('normal', new THREE.Float32BufferAttribute(m.nrm, 3))
      else g.computeVertexNormals()
      const src = a!.tex[f.malha]
      const map = src ? textura(src) : null
      const mat = new THREE.MeshLambertMaterial({ map, color: map ? '#ffffff' : '#999999', alphaTest: 0.5, side: THREE.DoubleSide })
      const me = new THREE.Mesh(g, mat)
      if (m.frame) me.applyMatrix4(new THREE.Matrix4().fromArray(m.frame))
      me.castShadow = me.receiveShadow = true
      const k2 = new THREE.Group()
      k2.scale.set(-ESCALA, ESCALA, ESCALA)   // x espelhado: desfaz o espelhamento do formato do jogo
      k2.add(me)
      const raiz = new THREE.Group()
      raiz.add(k2)
      raiz.updateMatrixWorld(true)
      const bb = new THREE.Box3().setFromObject(raiz)
      k2.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2)
      return raiz
    })
    moldes.set(k, p)
  }
  return p.then((o) => (o ? o.clone() : null))
}

/** Tiles que a malha ocupa (arredonda para cima, mínimo 1). */
export function tamanhoDoModelo(o: THREE.Object3D): [number, number] {
  const s = new THREE.Box3().setFromObject(o).getSize(new THREE.Vector3())
  return [Math.max(1, Math.ceil(s.x - 0.05)), Math.max(1, Math.ceil(s.z - 0.05))]
}
