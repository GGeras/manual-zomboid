"""Leva as exceções com tempo (`aceitos` do epNN.ep.json) para os tempos da voz nova. Usado pelo aplicar_tempos.py."""
import json, os, re


def remapeia(t, velho, novo):
    """Segundo do vídeo na voz velha -> o mesmo ponto da mesma tomada na voz nova. velho/novo: começo de cada tomada no vídeo + o fim."""
    if t is None or t <= velho[0]: return t
    for a, b, c, d in zip(velho, velho[1:], novo, novo[1:]):
        if t <= b: return round(c + (t - a) / max(b - a, 1e-6) * (d - c), 2)
    return round(t + novo[-1] - velho[-1], 2)


def aceitos_seguem(ep, cfg_velho, cfg_novo):
    """Exceções com tempo ("aceitos" do epNN.ep.json) acompanham a voz nova (EP65: ficavam no segundo antigo e o portão reprovava o que já era aceito)."""
    le = lambda x: re.search(r'\bT:\s*(\[[^\]]*\]),\s*END:\s*([0-9.]+)', x); mv, mn = le(cfg_velho), le(cfg_novo)
    if not (mv and mn and os.path.exists(ep)): return 0
    of = float((re.search(r'\bOFF:\s*([0-9.]+)', cfg_novo) or [0, 0])[1]); V, N = ([of + x for x in json.loads(q[1])] + [of + float(q[2])] for q in (mv, mn))
    if V == N or len(V) != len(N): return 0
    txt = open(ep, encoding='utf-8').read(); d = json.loads(txt); L = d.get('aceitos') or []; k = 0
    for x in L:
        y = [remapeia(x[0], V, N), remapeia(x[1], V, N)]
        if y != x[:2]: x[:2] = y; k += 1
    if k: open(ep, 'w', encoding='utf-8', newline='\n').write(json.dumps(d, ensure_ascii=False, indent=1))
    return k
