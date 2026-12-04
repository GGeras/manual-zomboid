import { describe, expect, it } from 'vitest'
import { gerarTxt, nomeDoTxt } from './catalogo-txt'
import type { ItemCatalogo, NotaCatalogo } from './tipos'

const nota = (item_id: string, nota: string, tempo: number | null = null): NotaCatalogo => ({
  id: item_id + nota, item_id, hash: 'abc', versao: 1, nota, tempo, criado_em: '2026-12-04T13:00:00Z', resolvida: false,
  resolvida_em: null, autor_nome: 'Jose', resolvida_por_nome: null, estado: 'anotada', sessao_id: 's1', ponto: null,
})
const item = { id: 'animacao.s_pills', nome: 'Animação do jogo (sobrevivente): s_pills', arquivo: 'assets/pz/models.js', parametros: "pose(h, { clip: ['s_pills'] })", versao: 1, episodios: ['20'] } as ItemCatalogo

describe('gerarTxt', () => {
  const txt = gerarTxt({
    revisor: 'Jose', titulo: 'Revisão', sessaoId: 's1', inicio: '2026-12-04T13:00:00Z', fim: null,
    notas: [nota('animacao.s_pills', 'pés deslizam', 1.25), nota('animacao.s_pills', 'mão\natravessa'), nota('animacao.z_hit', 'cabeça')],
    aprovados: [{ item_id: 'animacao.z_walk', versao: 1 }], itens: [item],
  })
  it('agrupa por item, com código, momento e comando de render', () => {
    expect(txt).toContain('3 anotações em 2 itens · 1 aprovado(s)')
    expect(txt).toContain('[1] animacao.s_pills — Animação do jogo (sobrevivente): s_pills')
    expect(txt).toContain('código: assets/pz/models.js')
    expect(txt).toContain('- [momento 0:01.3] pés deslizam')
    expect(txt).toContain('- mão / atravessa')
    expect(txt).toContain('[2] animacao.z_hit')
    expect(txt).toContain('- animacao.z_walk (v1)')
    expect(txt).toContain('ferramentas\\catalogo.bat animacao.s_pills animacao.z_hit')
  })
  it('anotação no mapa leva o ladrilho', () => {
    const t = gerarTxt({ revisor: 'Jose', titulo: '', sessaoId: 's1', inicio: '2026-12-04T13:00:00Z', fim: null,
      notas: [{ ...nota('cenario.fazenda', 'cocho torto'), ponto: { px: 10, py: 20, x: -6.04, z: -7.5 } }], aprovados: [], itens: [] })
    expect(t).toContain('[no mapa: ladrilho (i, j) ≈ (-6.0, -7.5) da função do lugar em cenarios.js] cocho torto')
  })
  it('etiqueta da anotação vira "onde corrigir"', () => {
    const t = gerarTxt({ revisor: 'Jose', titulo: 'Revisão', notas: [nota('animacao.s_pills', '[Velocidade] mais lenta')], aprovados: [], itens: [item] })
    expect(t).toContain('ONDE CORRIGIR')
    expect(t).toContain('[Velocidade] → pz.js → AJUSTE_CLIP (velocidade)')
    expect(t).toContain('- [Velocidade] mais lenta')
    expect(txt).not.toContain('ONDE CORRIGIR')
  })
  it('nome do arquivo sem acento', () => {
    expect(nomeDoTxt({ revisor: 'José', inicio: '2026-12-04T13:05:00' })).toBe('revisao-catalogo-jose-2026-12-04-1305.txt')
  })
})
