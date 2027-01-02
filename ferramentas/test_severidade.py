"""python ferramentas/test_severidade.py"""
import severidade as S
BARRA = ['ERRO roteiro: 1.0 s · T1 · NÚMERO SEM FATO: 4', 'ERRO 1.0s  PERSONAGEM CORTADO NA BORDA', 'ERRO 1.0s  CABEÇA ATRÁS DO TÍTULO',
         'ERRO 1.0s  PERSONAGEM ATRAVESSANDO MÓVEL: x', 'ERRO 1.0s  SOM SEM CAUSA NO QUADRO: x', 'ERRO 1.0s  OBJETO NO CAMINHO: x',
         'ERRO 1.0s  PERSONAGEM FORA DO QUADRO', 'ERRO roteiro: DURAÇÃO FORA DE 60–75 s: x', 'ERRO página: TypeError', 'ERRO TypeError: x is undefined', 'ERRO Error: falhou']
AVISO = ['ERRO 1.0s  PERSONAGEM MAIS ESCURO QUE O FUNDO (1)', 'ERRO 1.0s  CHÃO LISO (13%)', 'ERRO 1.0s  NADA NOVO NA TELA',
         'ERRO 1.0s  PISCA NO VÍDEO', 'ERRO 1.0s  BICHO DE FUNDO CORTADO: x', 'ERRO 1.0s  AÇÃO DE COSTAS NA PAREDE: T1',
         'ERRO 1.0s  COSTURA NA ÁGUA / LINHA DE EMENDA: x', 'ERRO 1.0s  PERSONAGEM ESCURO DEMAIS', '  9.20 s · pose 13.5 cm · corpo 2.3 cm']
for l in BARRA: assert S.barra(l), l
for l in AVISO: assert not S.barra(l), l
n, t = S.aplica('quadro', 3, '\n'.join([BARRA[1], AVISO[0], AVISO[1]]))
assert n == 1 and t.count('AVISO ') == 2
assert S.aplica('luz', 1, 'Traceback: estourou') == (1, 'Traceback: estourou')   # portão quebrado continua barrando
assert S.aplica('voz', 2, 'ERRO pausa longa') == (2, 'ERRO pausa longa')
assert S.aplica('roteiro', 1, 'ERRO catálogo: x', extras=['ERRO catálogo: x'])[0] == 1
print('severidade: ok')
