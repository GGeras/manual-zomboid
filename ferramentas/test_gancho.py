"""python ferramentas/test_gancho.py"""
import os, sys, unittest
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gancho as G
CAB = dict(tema='Vaca sem leite', gancho_tipo='perda', serie='Fazenda', proximo='o galo certo')
TXT = '## Ganchos testados\n' + ''.join(f'| {i} | x | 9 |\n' for i in range(1, 6)) + '\n## Outra\n'
R = 'uma frase de recheio com dezesseis palavras aqui para o texto do teste ficar no tempo'
BOM = ['Sua vaca parou de dar leite hoje.'] + [R] * 6 + ['Segue o Manual: no próximo, o galo certo.'] + [R] * 3
class T(unittest.TestCase):
    def tem(s, trecho, falas=BOM, cab=CAB, txt=TXT, ant=None): s.assertTrue(any(trecho in m for _, m in G.do_roteiro(70, falas, cab, txt, ant)), trecho)
    def test_bom(s): s.assertEqual(G.do_roteiro(70, BOM, CAB, TXT), [])
    def test_generico(s): s.tem('GANCHO GENÉRICO', ['Você sabia que a vaca dá leite?'] + BOM[1:]); s.tem('GANCHO GENÉRICO', ['Tudo pode dar errado agora.'] + BOM[1:])
    def test_longo(s): s.tem('GANCHO LONGO', ['Sua vaca ' + 'muito ' * 12 + 'triste.'] + BOM[1:])
    def test_fraco(s): s.tem('GANCHO FRACO', ['Sua vaca vai parar de dar leite hoje de manhã.'] + BOM[1:])
    def test_visual(s):
        t = lambda **v: [{'fala': 'Sua vaca secou. Veja.', **v}]
        s.assertTrue(G.visual(t(), 70)); s.assertTrue(G.visual(t(gancho_visual={'muda': 'o balde fica vazio', 'palavra': 'Veja'}), 70))
        s.assertEqual(G.visual(t(gancho_visual={'muda': 'o balde fica vazio', 'palavra': 'secou'}), 70), []); s.assertEqual(G.visual(t(), 69), [])
    def test_teste(s): s.tem('GANCHO SEM TESTE', txt='')
    def test_repetido(s): s.tem('GANCHO REPETIDO', ant=CAB)
    def test_convite(s):
        s.tem('CONVITE AUSENTE', BOM[:7]); s.tem('CONVITE REPETIDO', BOM + [BOM[7]]); s.tem('CONVITE FORA DO PONTO', [BOM[0], BOM[7]] + BOM[1:7]); s.tem('CONVITE SEM MOTIVO', BOM[:7] + ['Segue o Manual.'] + BOM[8:])
    def test_tempo(s): s.tem('TEXTO FORA DO TEMPO', BOM + [R] * 3); s.assertFalse(any('TEXTO FORA' in m for _, m in G.do_roteiro(70, BOM[:8], CAB, TXT)))
    def test_notas(s):
        F = {'a': 1, 'b': 1}; ln = lambda r, f='a': {'rotulo': r, 'valor': '1', 'fato': f}
        T = lambda **n: [{'fala': 'O ovo gelado', 'notas': {'titulo': 'OVO', 'palavra': 'ovo', 'itens': [ln('X'), ln('Y', 'b')], **n}}]
        s.assertEqual(G.notas(T(), F), [])
        s.assertEqual(G.notas(T(itens=[ln('X')]), F), [])
        tres = T(itens=[ln('X'), ln('Y', 'b'), ln('Z')])
        s.assertTrue(G.notas(tres, F)); s.assertEqual(G.notas(tres, F, nn='76'), [])
        s.assertEqual(G.notas([{'fala': 'x'}], F), [])
        for ruim in (T(itens=[]), T(itens=[ln('X'), ln('Y', 'inventado')]), T(palavra='galo'), T() + T()): s.assertTrue(G.notas(ruim, F), ruim)
    def test_resumo(s):
        s.tem('RESUMO SEM ORDEM', BOM[:-1] + ['Resumindo: galo na mesma zona e ovo longe da geladeira.'])
        s.assertFalse(any('RESUMO' in m for _, m in G.do_roteiro(70, BOM[:-1] + ['Resumindo: deixe o galo na zona.'], CAB, TXT)))
    def test_pedido(s): s.tem('PEDIDO DEMAIS', BOM + ['Manda pra quem cria vaca.'])
    def test_abertura(s):
        s.assertEqual(G.da_montagem(67, 'run()', 'OFF: 0.1, x', .1), [])
        s.assertEqual(len(G.da_montagem(67, 'await prepararAbertura();', 'OFF: 2.0', .1)), 3)
    def test_faixa(s): s.assertFalse(G.vale(66)); s.assertTrue(G.vale(67)); s.assertFalse(G.vale(900))
if __name__ == '__main__': unittest.main()
