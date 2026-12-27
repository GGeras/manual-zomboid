"""python ferramentas/test_revisao_saida.py"""
from revisao_saida import reaplica, resumo, erros

T = '\n'.join([
    'ERRO     0.3s a   5.6s  OBJETO NO CAMINHO: pé dentro do canteiro',
    'ERRO   12.40s  LUZ PULOU: 9% — cena 2',
    'ERRO    30.1 s a  31.0 s          PRIMEIRO PLANO GRANDE: 20% — cena 5',
    'ACEITO 40.00 s · MUNDO PARADO (P33): 1% — cena 7  [aceito: velho]',
])
VELHO = [39, 41, 'MUNDO PARADO', 'velho']

t, n = reaplica(T, 3, [VELHO], [VELHO, [0, 6, 'OBJETO NO CAMINHO', 'de propósito']])
assert n == 2 and t.splitlines()[0].startswith('ACEITO     0.3s') and t.splitlines()[0].endswith('[aceito: de propósito]')
assert reaplica(T, 3, [VELHO], [VELHO, [None, None, 'PRIMEIRO PLANO', 'x']])[1] == 2   # vírgula/ponto e sem janela
assert reaplica(T, 3, [VELHO], [VELHO, [20, 25, 'LUZ PULOU', 'x']])[1] == 3            # fora da janela
assert reaplica(T, 3, [VELHO], [VELHO, [12.45, 20, 'LUZ PULOU', 'x']]) is None          # beirada
assert reaplica(T, 3, [VELHO], []) is None                                              # tirou exceção em uso
assert reaplica(T, 3, [VELHO, [0, 1, 'NADA', 'y']], [VELHO])[1] == 3                    # tirou exceção sem uso
assert reaplica('Error: Timeout', 1, [], [[None, None, 'X', 'y']]) is None              # portão quebrado

r = resumo('CAB', [('quadro', 3, T), ('casa', 0, 'ok'), ('voz', 1, 'Traceback\nboom')])
assert len(erros(r)) == 3 and 'ACEITO: 1 (MUNDO PARADO (P33) ×1)' in r and 'casa' not in r and 'boom' in r
from revisao_saida import tipo
assert tipo('AVISO: roteiros/ep1.md: x') == 'roteiros/ep1.md' and tipo('ACEITO 1.0s   VAZIO PRETO (9% x) — cena 1') == 'VAZIO PRETO'
print('OK')
