import { describe, expect, it } from 'vitest'
import { PERFIS, perfilDe, porFamilia } from './catalogo-perfis'

// categorias que o catalogo.json do repo tem hoje (menos 'camera', que mora na aba Câmeras)
const DO_REPO = ['acao', 'animacao', 'animal', 'cenario', 'ceu', 'clima', 'efeito', 'filtro', 'modelo', 'movel', 'objeto', 'personagem',
  'som', 'tela', 'textura', 'vegetacao', 'veiculo', 'voz', 'zumbi', 'mv_animacao', 'mv_efeito', 'mv_fala', 'mv_meme', 'mv_personagem', 'mv_som']

describe('perfis do catálogo', () => {
  it('toda categoria do repo tem perfil completo', () => {
    for (const c of DO_REPO) {
      const p = PERFIS[c]
      expect(p, c).toBeTruthy()
      expect(p.nome && p.simbolo && p.resumo, c).toBeTruthy()
      expect(p.revisar.length, c).toBeGreaterThan(1)
    }
  })
  it('tipo desconhecido não quebra', () => {
    expect(perfilDe('novo').nome).toBe('novo')
    expect(perfilDe('mv_novo').familia).toBe('multiverso')
  })
  it('agrupa por família na ordem dos perfis, sem perder categoria', () => {
    const g = porFamilia(['som', 'objeto', 'zumbi', 'personagem', 'xyz'])
    expect(g.map((x) => x.familia)).toEqual(['gente', 'coisas', 'tela'])
    expect(g[0].cats).toEqual(['personagem', 'zumbi'])
    expect(g.flatMap((x) => x.cats).sort()).toEqual(['objeto', 'personagem', 'som', 'xyz', 'zumbi'])
  })
})
