"""python ferramentas/test_tempos_aceitos.py — exceções dos portões acompanham a voz nova."""
import json, os, tempfile
from tempos_aceitos import aceitos_seguem, remapeia

V, N = [2, 8, 14, 20], [2, 9, 15, 23]
assert remapeia(None, V, N) is None and remapeia(1, V, N) == 1          # sem tempo e abertura não mudam
assert remapeia(8, V, N) == 9 and remapeia(11, V, N) == 12               # começo e meio da mesma tomada
assert remapeia(20, V, N) == 23 and remapeia(21, V, N) == 24             # fim e depois do fim
with tempfile.TemporaryDirectory() as d:
    ep = os.path.join(d, 'ep99.ep.json'); c = lambda t, f: f'OFF: 2.0, T: {t}, END: {f},'
    json.dump({'aceitos': [[8, 11, 'X', 'motivo'], [None, None, 'Y', 'motivo']]}, open(ep, 'w'))
    assert aceitos_seguem(ep, c('[0, 6, 12]', 18), c('[0, 7, 13]', 21)) == 1
    assert json.load(open(ep, encoding='utf-8'))['aceitos'] == [[9, 12, 'X', 'motivo'], [None, None, 'Y', 'motivo']]
    assert aceitos_seguem(ep, c('[0, 7, 13]', 21), c('[0, 7, 13]', 21)) == 0   # mesma voz: não anda de novo
print('ok')
