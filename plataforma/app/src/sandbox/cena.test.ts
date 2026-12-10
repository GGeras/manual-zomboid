import { describe, expect, it } from 'vitest'
import {
  abrirParede, avisos, bordasDaLinha, colocar, conflito, definirAndares, desfazer, duplicar, girar, iniciarHistorico,
  lerCena, linhaParede, mover, novaCena, objetoNoTile, paraJSON, pintarPiso, redimensionarTerreno, refazer, registrar,
  tilesDoObjeto,
} from './cena'

const obj = { item: 'mesa', categoria: 'movel', andar: 0, rot: 0 as const, w: 2, d: 1 }

describe('pisos', () => {
  it('pinta retângulo em qualquer direção e corta no terreno', () => {
    const c = pintarPiso(novaCena('t', 5, 5), { x: 6, z: 1 }, { x: 3, z: 0 }, 0, 'madeira')
    expect(c.pisos).toHaveLength(4)
    expect(pintarPiso(c, { x: 3, z: 0 }, { x: 3, z: 1 }, 0, null).pisos).toHaveLength(2)
  })
  it('ignora andar inexistente', () => {
    const c = novaCena()
    expect(pintarPiso(c, { x: 0, z: 0 }, { x: 0, z: 0 }, 1, 'x')).toBe(c)
  })
})

describe('paredes', () => {
  it('linha vira bordas no eixo mais longo', () => {
    expect(bordasDaLinha({ x: 0, z: 2 }, { x: 3, z: 3 })).toEqual([
      { x: 0, z: 2, lado: 'n' }, { x: 1, z: 2, lado: 'n' }, { x: 2, z: 2, lado: 'n' },
    ])
    expect(bordasDaLinha({ x: 4, z: 3 }, { x: 4, z: 1 })).toEqual([{ x: 4, z: 1, lado: 'o' }, { x: 4, z: 2, lado: 'o' }])
  })
  it('aceita a borda final do terreno e corta o resto', () => {
    const c = linhaParede(novaCena('t', 3, 3), { x: 0, z: 3 }, { x: 5, z: 3 }, 0, 'tijolo')
    expect(c.paredes).toHaveLength(3)
  })
  it('porta alterna e se mantém ao repintar', () => {
    let c = linhaParede(novaCena(), { x: 0, z: 0 }, { x: 2, z: 0 }, 0, 'tijolo')
    c = abrirParede(c, 1, 0, 0, 'n', 'porta')
    expect(c.paredes.find((p) => p.x === 1)?.abertura).toBe('porta')
    c = linhaParede(c, { x: 0, z: 0 }, { x: 2, z: 0 }, 0, 'reboco')
    expect(c.paredes.find((p) => p.x === 1)).toMatchObject({ abertura: 'porta', tex: 'reboco' })
    c = abrirParede(c, 1, 0, 0, 'n', 'porta')
    expect(c.paredes.find((p) => p.x === 1)).not.toHaveProperty('abertura')
  })
})

describe('objetos', () => {
  it('ocupa tiles conforme a rotação', () => {
    expect(tilesDoObjeto({ x: 1, z: 1, w: 2, d: 1, rot: 1 })).toEqual([{ x: 1, z: 1 }, { x: 1, z: 2 }])
  })
  it('barra sobreposição e fora do terreno', () => {
    const r = colocar(novaCena('t', 4, 4), { ...obj, x: 0, z: 0 })
    expect(r.erro).toBeNull()
    expect(colocar(r.cena, { ...obj, x: 1, z: 0 }).erro).toBe('Tile ocupado')
    expect(colocar(r.cena, { ...obj, x: 3, z: 0 }).erro).toBe('Fora do terreno')
    expect(objetoNoTile(r.cena, 1, 0, 0)?.uid).toBe(r.uid)
  })
  it('mover e girar respeitam colisão, ignorando o próprio objeto', () => {
    let r = colocar(novaCena('t', 4, 4), { ...obj, x: 0, z: 0 })
    const a = r.uid!
    r = colocar(r.cena, { ...obj, x: 0, z: 1 })
    expect(mover(r.cena, a, 1, 0).erro).toBeNull()
    expect(girar(r.cena, a).erro).toBe('Tile ocupado')
    expect(conflito(r.cena, { ...obj, x: 0, z: 0 }, a)).toBeNull()
  })
  it('duplica no primeiro lado livre', () => {
    const r = colocar(novaCena('t', 4, 4), { ...obj, x: 2, z: 0 })
    const d = duplicar(r.cena, r.uid!)
    expect(d.erro).toBeNull()
    expect(d.cena.objetos.at(-1)).toMatchObject({ x: 2, z: 1 })
  })
})

describe('terreno, andares e histórico', () => {
  it('encolher terreno e andares tira o que sobra', () => {
    let c = definirAndares(novaCena('t', 6, 6), 2)
    c = pintarPiso(c, { x: 0, z: 0 }, { x: 5, z: 5 }, 1, 'm')
    c = colocar(c, { ...obj, x: 4, z: 0 }).cena
    const p = redimensionarTerreno(c, 5, 5)
    expect(p.pisos).toHaveLength(25)
    expect(p.objetos).toHaveLength(0)
    expect(definirAndares(c, 1).pisos).toHaveLength(0)
  })
  it('desfaz e refaz', () => {
    const a = novaCena()
    const b = pintarPiso(a, { x: 0, z: 0 }, { x: 0, z: 0 }, 0, 'm')
    let h = registrar(iniciarHistorico(a), b)
    h = desfazer(h)
    expect(h.atual).toBe(a)
    expect(refazer(h).atual).toBe(b)
  })
})

describe('JSON e avisos', () => {
  it('ida e volta mantém a cena', () => {
    let c = pintarPiso(novaCena('casa', 8, 8), { x: 0, z: 0 }, { x: 3, z: 3 }, 0, 'madeira')
    c = linhaParede(c, { x: 0, z: 0 }, { x: 4, z: 0 }, 0, 'tijolo')
    c = abrirParede(c, 2, 0, 0, 'n', 'janela')
    c = colocar(c, { ...obj, x: 1, z: 1 }).cena
    c = { ...c, nicho: 'cozinha', camera: { pos: [1, 2, 3], alvo: [0, 0, 0], fov: 40 } }
    expect(lerCena(paraJSON(c))).toEqual(c)
  })
  it('recusa lixo e versão errada; descarta o que quebra regra', () => {
    expect(() => lerCena('{')).toThrow('JSON')
    expect(() => lerCena('{"versao":9}')).toThrow('Versão')
    const t = JSON.stringify({ ...novaCena('t', 2, 2), objetos: [{ ...obj, uid: 'a', x: 0, z: 0 }, { ...obj, uid: 'b', x: 0, z: 0 }] })
    expect(lerCena(t).objetos.map((o) => o.uid)).toEqual(['a'])
  })
  it('avisa nicho e itens não aprovados', () => {
    const c = colocar(novaCena(), { ...obj, x: 0, z: 0 }).cena
    expect(avisos(c, () => 'a revisar').map((a) => a.tipo)).toEqual(['nicho', 'nao-aprovado'])
    expect(avisos({ ...c, nicho: 'n' }, () => undefined).map((a) => a.tipo)).toEqual(['fora-do-catalogo'])
  })
})
