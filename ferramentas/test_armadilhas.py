"""python -m unittest ferramentas/test_armadilhas.py"""
import os, re, sys, unittest
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import armadilhas as A

CENARIO = '## Cenário\n' + ''.join(f'- {z}: peça\n' for z in ('Fundo', 'Meio', 'Frente', 'Chão', 'Paredes', 'Fora', 'Vivo', 'Surpresa', 'Não entra'))

class Testes(unittest.TestCase):
    def test_cenario_completo(self):
        self.assertEqual(A.cenario(CENARIO), [])
    def test_cenario_ausente_ou_com_zona_vazia(self):
        self.assertIn('fundo', A.cenario('## Decupagem\n')[0])
        self.assertIn('surpresa', A.cenario(CENARIO.replace('- Surpresa: peça', '- Surpresa:'))[0])
    def test_peca_na_decupagem_e_no_codigo(self):
        r = A.pecas('## Decupagem\n`movel.fixtures_counters_01_13`\n', 'neblina(f);')
        self.assertEqual(sorted(n for n, _ in r), ['AVISO', 'ERRO'])
    def test_comentario_no_codigo_e_texto_fora_da_decupagem_nao_contam(self):
        self.assertEqual(A.pecas('## Notas\ns_lootlow\n## Decupagem\nnada\n', '// neblina(f) saiu'), [])
    def test_lista_bem_formada(self):
        for a in A.lista():
            self.assertTrue(all(a.get(k) for k in ('id', 'nivel', 're', 'diz', 'use', 'origem')), a); re.compile(a['re'])
    def test_vale_do_69_em_diante(self):
        self.assertFalse(A.vale(68)); self.assertTrue(A.vale(69))

if __name__ == '__main__': unittest.main()
