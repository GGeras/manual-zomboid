import os, tempfile, revisao_limite as RL
def r(e_rot=0, e_cena=3): return [('roteiro', e_rot, ''), ('voz', 0, ''), ('quadro', e_cena, 'ERRO 1.00 s · X\n' * e_cena)]
d = tempfile.mkdtemp()
assert RL.decide(d, r(), set(), set(), 'previa')[0] is False              # 1ª revisão
assert RL.decide(d, r(), {'quadro'}, set(), 'previa')[0] is False         # tudo do cache: não conta
assert RL.decide(d, r(), set(), set(), None)[0] is False                  # 2ª, mas não é prévia (final)
assert RL.decide(d, r(), {'quadro'}, set(), 'previa')[0] is True and os.path.exists(d + '/sobrou.txt')
assert RL.decide(d, r(e_rot=1), set(), set(), 'previa')[0] is False       # roteiro sempre barra
assert RL.decide(d, r(), set(), {'quadro'}, 'previa')[0] is False         # portão estourou o tempo
assert RL.decide(d, r(e_cena=0), set(), set(), 'previa')[0] is False and not os.path.exists(d + '/sobrou.txt')
assert RL.decide(d, r(), set(), set(), 'previa')[0] is False              # aprovou: zerou a contagem
print('revisao_limite: ok')
