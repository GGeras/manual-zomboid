import { describe, expect, it } from 'vitest'
import {
  abrirParede, avisos, bordasDaLinha, colocar, conflito, definirAndares, desfazer, duplicar, iniciarHistorico,
  lerCena, linhaParede, mover, novaCena, objetoNoTile, paraJSON, pintarPiso, redimensionarTerreno, refazer, registrar,
  tilesDoObjeto, elevar, girarEixo, faixaDoObjeto, encaixes, sobrepostos, inserirModelo, alternarLuz,
  escalar, prenderAoTile, migrarItem,
} from './cena'
import { dadosDaFonte, fonteDeLuz, mapaCeu, PASSA, QUEDA_CEU } from './luzes'

const obj = { item: 'mesa', categoria: 'objeto', andar: 0, rot: 0 as const, w: 2, d: 1 }
const movel = (sprite: string, x: number, z: number, y?: number) => ({ item: `movel.${sprite}`, categoria: 'movel', andar: 0, rot: 0 as const, w: 1, d: 1, x, z, ...(y ? { y } : {}) })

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
  it('vários objetos no mesmo tile (posição livre); só barra fora do terreno', () => {
    const r = colocar(novaCena('t', 4, 4), { ...obj, x: 0, z: 0 })
    expect(r.erro).toBeNull()
    expect(colocar(r.cena, { ...obj, x: 1, z: 0 }).erro).toBeNull()
    expect(colocar(r.cena, { ...obj, x: 0.35, z: 0.2 }).erro).toBeNull()
    expect(colocar(r.cena, { ...obj, x: 3.5, z: 0 }).erro).toBe('Fora do terreno')
    expect(objetoNoTile(r.cena, 1, 0, 0)?.uid).toBe(r.uid)
  })
  it('posição com fração, altura e giro nos 3 eixos', () => {
    let r = colocar(novaCena('t', 4, 4), { ...obj, x: 0, z: 0 })
    const a = r.uid!
    r = mover(r.cena, a, 1.25, 0.5)
    expect(tilesDoObjeto(r.cena.objetos[0])).toHaveLength(6)   // x 1,25→3,25 e z 0,5→1,5
    r = elevar(r.cena, a, 0.9)
    r = girarEixo(r.cena, a, 0, 90)
    r = girarEixo(r.cena, a, 2, -200, true)
    expect(r.cena.objetos[0]).toMatchObject({ x: 1.25, z: 0.5, y: 0.9, giro: [90, 0, 160] })
    expect(lerCena(paraJSON(r.cena)).objetos[0]).toMatchObject({ y: 0.9, giro: [90, 0, 160] })
    expect(conflito(r.cena, { ...obj, x: 0, z: 0 }, a)).toBeNull()
  })
  it('móveis: fogão e geladeira não dividem o ladrilho; armário de parede e balcão, sim', () => {
    const BALCAO = 'fixtures_counters_01_45', AEREO = 'fixtures_counters_01_26', FOGAO = 'appliances_cooking_01_13', GELADEIRA = 'appliances_refrigeration_01_0'
    expect(faixaDoObjeto(movel(AEREO, 0, 0))![0]).toBeGreaterThan(1)
    let c = colocar(novaCena('t', 4, 4), movel(FOGAO, 0, 0)).cena
    expect(colocar(c, movel(GELADEIRA, 0, 0)).erro).toMatch(/móvel nesse espaço/)
    expect(colocar(c, movel(GELADEIRA, 0.5, 0)).erro).toMatch(/móvel nesse espaço/)
    expect(colocar(c, movel(GELADEIRA, 1, 0)).erro).toBeNull()             // ladrilho do lado: encosta, não invade
    expect(colocar(c, { ...obj, x: 0, z: 0 }).erro).toBeNull()               // objeto solto divide à vontade
    c = colocar(novaCena('t', 4, 4), movel(BALCAO, 0, 0)).cena
    expect(colocar(c, movel(AEREO, 0, 0)).erro).toBeNull()
    expect(colocar(c, movel(FOGAO, 0, 0, 1)).erro).toBeNull()               // suspenso acima do tampo
    const r = colocar(c, movel(FOGAO, 1, 0))
    expect(mover(r.cena, r.uid!, 0, 0).erro).toMatch(/móvel nesse espaço/)  // arrastar para dentro também barra
    const t = JSON.stringify({ ...novaCena('t', 2, 2), objetos: [{ ...movel(FOGAO, 0, 0), uid: 'a' }, { ...movel(GELADEIRA, 0, 0), uid: 'b' }] })
    expect(lerCena(t).objetos).toHaveLength(2)                               // cena guardada não perde nada
    expect(sobrepostos(lerCena(t))).toHaveLength(1)                          // ...mas avisa
    expect(avisos(lerCena(t), () => 'aprovado').map((a) => a.tipo)).toContain('sobreposto')
  })
  it('móvel que não cabe: sugere em cima ou ao lado', () => {
    const BALCAO = 'fixtures_counters_01_45', FOGAO = 'appliances_cooking_01_13'
    const c = colocar(colocar(novaCena('t', 4, 4), movel(BALCAO, 0, 0)).cena, movel(BALCAO, 1, 0)).cena
    const s = encaixes(c, movel(FOGAO, 0, 0))
    expect(s.map((e) => e.texto)).toEqual([expect.stringMatching(/^Em cima/), 'Ao lado'])
    for (const e of s) expect(colocar(c, { ...movel(FOGAO, e.x, e.z), y: e.y }).erro).toBeNull()
    expect(s[1]).toMatchObject({ x: 0, z: 1 })                               // direita ocupada: vai para a frente
  })
  it('modelo: cena pronta entra em outra a partir do ladrilho escolhido', () => {
    let m = pintarPiso(novaCena('cozinha', 6, 6), { x: 2, z: 2 }, { x: 3, z: 3 }, 0, 'madeira')
    m = linhaParede(m, { x: 2, z: 2 }, { x: 4, z: 2 }, 0, 'siding')
    m = colocar(m, { ...obj, x: 2.5, z: 3 }).cena
    const r = inserirModelo(novaCena('casa', 10, 10), m, 5, 5, 0)
    expect(r.faltaram).toBe(0)
    expect(r.cena.pisos.map((p) => [p.x, p.z]).sort()).toEqual([[5, 5], [5, 6], [6, 5], [6, 6]])
    expect(r.cena.paredes).toHaveLength(2)
    expect(r.cena.objetos[0]).toMatchObject({ x: 5.5, z: 6 })
    expect(r.cena.objetos[0].uid).not.toBe(m.objetos[0].uid)
    expect(inserirModelo(novaCena('casa', 10, 10), m, 9, 9, 0).faltaram).toBeGreaterThan(0)   // passa do terreno: corta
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
    const t = JSON.stringify({ ...novaCena('t', 2, 2), objetos: [{ ...obj, uid: 'a', x: 0, z: 0 }, { ...obj, uid: 'b', x: 0, z: 0 }, { ...obj, uid: 'c', x: 5, z: 0 }] })
    expect(lerCena(t).objetos.map((o) => o.uid)).toEqual(['a', 'b'])   // mesmo tile pode; fora do terreno sai
  })
  it('avisa nicho e itens não aprovados', () => {
    const c = colocar(novaCena(), { ...obj, x: 0, z: 0 }).cena
    expect(avisos(c, () => 'a revisar').map((a) => a.tipo)).toEqual(['nicho', 'nao-aprovado'])
    expect(avisos({ ...c, nicho: 'n' }, () => undefined).map((a) => a.tipo)).toEqual(['fora-do-catalogo'])
  })
})

describe('luzes', () => {
  it('acende/apaga e mantém ao salvar', () => {
    const c0 = colocar(novaCena(), { ...obj, item: 'modelo.campfirematerials', w: 1, x: 1, z: 1 })
    const c1 = alternarLuz(c0.cena, c0.uid!).cena
    expect(c1.objetos[0].apagada).toBe(true)
    expect(lerCena(paraJSON(c1)).objetos[0].apagada).toBe(true)
    expect(alternarLuz(c1, c0.uid!).cena.objetos[0].apagada).toBeUndefined()
  })
  it('fontes com números do jogo', () => {
    expect(fonteDeLuz('mesa')).toBeNull()
    expect(dadosDaFonte(fonteDeLuz('modelo.campfirematerials')!).raio).toBe(10)
    expect(dadosDaFonte(fonteDeLuz('objeto.flashlightground')!).cone).toBeGreaterThan(0)
    expect(fonteDeLuz('movel.lighting_indoor_01_0')?.tipo).toBe('luminaria')
  })
})

describe('céu dentro de casa', () => {
  const base = { largura: 5, profundidade: 5, andares: 2 }
  const teto = [1, 2, 3].flatMap((x) => [1, 2, 3].map((z) => ({ x, z, andar: 1 })))
  const fechar = (porta?: 'porta') => [1, 2, 3].flatMap((i) => [
    { x: i, z: 1, andar: 0, lado: 'n' as const }, { x: i, z: 4, andar: 0, lado: 'n' as const },
    { x: 1, z: i, andar: 0, lado: 'o' as const, ...(porta && i === 2 ? { abertura: porta } : {}) }, { x: 4, z: i, andar: 0, lado: 'o' as const }])
  const em = (v: Float32Array, x: number, z: number) => v[z * 5 + x]
  it('ar livre = 1; só teto: a luz entra pelos lados e cai', () => {
    const v = mapaCeu({ ...base, pisos: teto, paredes: [] })
    expect(em(v, 0, 0)).toBe(1)
    expect(em(v, 1, 2)).toBeCloseTo(QUEDA_CEU)
    expect(em(v, 2, 2)).toBeCloseTo(QUEDA_CEU ** 2)
  })
  it('teto + paredes = escuro; porta deixa entrar um pouco', () => {
    expect(Math.max(...mapaCeu({ ...base, pisos: teto, paredes: fechar() }).slice(0, 25).filter((_, i) => i % 5 >= 1 && i % 5 <= 3 && i >= 5 && i < 20))).toBe(0)
    const v = mapaCeu({ ...base, pisos: teto, paredes: fechar('porta') })
    expect(em(v, 1, 2)).toBeCloseTo(QUEDA_CEU * PASSA.porta)
    expect(em(v, 3, 2)).toBeLessThan(em(v, 1, 2))
  })
})

describe('tamanho e encaixe', () => {
  it('escala é igual nos 3 eixos, limitada, e 1 some do JSON', () => {
    let c = colocar(novaCena(), { ...obj, x: 1, z: 1 }).cena
    const uid = c.objetos[0].uid
    c = escalar(c, uid, 0.5).cena
    expect(c.objetos[0].escala).toBe(0.5)
    expect(escalar(c, uid, 99).cena.objetos[0].escala).toBe(5)
    c = escalar(c, uid, 1, { w: 3, d: 2 }).cena
    expect(c.objetos[0]).toMatchObject({ w: 3, d: 2 })
    expect('escala' in c.objetos[0]).toBe(false)
    expect(lerCena(paraJSON(escalar(c, uid, 1.5).cena)).objetos[0].escala).toBe(1.5)
  })
  it('prender ao tile leva o canto ao vértice mais perto', () => {
    let c = colocar(novaCena(), { ...movel('fogao', 2.37, 4.62) }).cena
    c = prenderAoTile(c, c.objetos[0].uid).cena
    expect(c.objetos[0]).toMatchObject({ x: 2, z: 5 })
  })
})

describe('migrarItem (17/12: 1 elemento por item)', () => {
  it('árvore antiga: o tamanho do anim vira o item; sem anim, o padrão (XL nas árvores em caixas)', () => {
    expect(migrarItem('vegetacao.arvore_canadianhemlock', 'xxl')).toEqual({ item: 'vegetacao.arvore_canadianhemlock_xxl' })
    expect(migrarItem('vegetacao.arvore_canadianhemlock')).toEqual({ item: 'vegetacao.arvore_canadianhemlock_normal' })
    expect(migrarItem('vegetacao.arvore_redmaple')).toEqual({ item: 'vegetacao.arvore_redmaple_xl' })
  })
  it('tileset antigo: o desenho do anim vira o item (sem símbolo no id)', () => {
    expect(migrarItem('vegetacao.f_bushes_1', 'f_bushes_1_5')).toEqual({ item: 'vegetacao.f_bushes_1_5' })
    expect(migrarItem('vegetacao.trash_junk_01', 'trash&junk_01_8')).toEqual({ item: 'vegetacao.trash_junk_01_8' })
  })
  it('plantio antigo: o estágio vira o item e o estado fica no anim', () => {
    expect(migrarItem('vegetacao.plantio_Cabbages', 'vegetation_farming_01_21').item).toMatch(/^vegetacao\.plantio_Cabbages_\d$/)
    expect(migrarItem('vegetacao.plantio_Cabbages')).toEqual({ item: 'vegetacao.plantio_Cabbages_8' })
  })
  it('faixa e itens novos', () => {
    expect(migrarItem('objeto.faixa_rua', '3')).toEqual({ item: 'objeto.faixa_rua_4' })
    expect(migrarItem('vegetacao.arvore_dogwood_muda')).toEqual({ item: 'vegetacao.arvore_dogwood_muda' })
    expect(migrarItem('animal.cow', 'animacao.cow_walk')).toEqual({ item: 'animal.cow', anim: 'animacao.cow_walk' })
  })
})
