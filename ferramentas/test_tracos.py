"""python ferramentas/test_tracos.py — T22: traço na modal leva os pontos do jogo ao lado."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from conferir_roteiro import tracos_sem_pontos as t

def m(txt, n=None): return dict(i=0, linha=1, n=n, txt={'frase': txt})

def test_certo(): assert not t([m('TRAÇO HERBALISTA −4'), m('TRAÇO SOBREVIVENCIALISTA −8'), m('TRAÇO FUMANTE +3'), m('OU UM TRAÇO (CARACTERÍSTICA)'), m('HERBALISTA')])
def test_errado():
    for x in (m('TRAÇO HERBALISTA'), m('HERBALISTA', 'trait_herbalist'), m('TRAÇO HERBALISTA +4'), m('TRAÇO HERBALISTA −8')): assert len(t([x])) == 1, x

if __name__ == '__main__':
    for n, f in list(globals().items()):
        if n.startswith('test_'): f(); print('ok', n)
