"""python -m pytest ferramentas/test_render_par.py  (ou direto: python ferramentas/test_render_par.py, sem pytest)
Conta de quadros do render_par.py = a da página (ep-core.js + impressao.mjs). Diferença de 1 quadro faz a impressão ser recusada e
o vídeo inteiro ser desenhado de novo (EP64, 24/12: 74,03 s a 15 fps = 1110,5 -> página 1111, render 1110)."""
import os, sys, json, subprocess, tempfile
PIPE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'projeto', 'pipeline')
sys.path.insert(0, PIPE)
import render_par as rp


def do_render(casos):   # duration() lê o cfg de verdade; a conta de quadros é a mesma linha do main()
    raiz, saida = rp.ROOT, []
    with tempfile.TemporaryDirectory() as d:
        rp.ROOT = d; feito = {}
        try:
            for end, off, cauda, fps in casos:
                if (end, off, cauda) in feito: dur = feito[end, off, cauda]; saida.append([dur, rp.meio(dur * fps)]); continue
                open(os.path.join(d, 'ep99.cfg.js'), 'w', encoding='utf-8').write(f'window.EP = {{ OFF: {off}, cauda: {cauda}, T: [0], END: {end}, }};')
                dur = feito[end, off, cauda] = rp.duration('ep99.html'); saida.append([dur, rp.meio(dur * fps)])
        finally: rp.ROOT = raiz
    return saida


def da_pagina(casos):   # ep-core.js: VO_END e DUR; impressao.mjs: n
    js = 'const c=JSON.parse(require("fs").readFileSync(0));console.log(JSON.stringify(c.map(([e,o,k,f])=>{const D=(Math.round((e+o)*30)+k)/30;return[D,Math.round(D*f)]})))'
    return json.loads(subprocess.run(['node', '-e', js], input=json.dumps(casos), capture_output=True, text=True, check=True).stdout)


def test_ep64():
    assert do_render([(71.04, 2.0, 30, 15)])[0][1] == 1111


def test_igual_a_pagina():   # de 0,01 em 0,01 s, nos fps usados (antes da correção, 1 em 5 durações dava errado a 15 fps)
    casos = [(round(60 + i / 100, 2), off, 30, fps) for i in range(400) for off in (0.3, 2.0) for fps in (15, 30, 60)]
    a, b = do_render(casos), da_pagina(casos)
    ruins = [(c, x, y) for c, x, y in zip(casos, a, b) if x != y]
    assert not ruins, f'{len(ruins)} de {len(casos)} diferentes, ex.: {ruins[:3]}'


def test_main_usa_a_conta():   # a linha do main() não volta para o round do Python
    assert 'nf = meio(dur * fps)' in open(os.path.join(PIPE, 'render_par.py'), encoding='utf-8').read()


def test_ultimo_trecho():   # render de verdade, página mínima com __DUR = 74,0333 s: o último trecho (72 s ao fim) tem de sair com 31 quadros
    fonte = open(os.path.join(PIPE, 'render_par.py'), encoding='utf-8').read(); assert "'--duration', f'{nf / fps:.6f}'" in fonte
    if not os.environ.get('PZ_CHROME'): print('   (sem PZ_CHROME: render mínimo pulado; rode depois de source ferramentas/env.sh)'); return
    dur = 74 + 1 / 30; nf = rp.meio(dur * 15); skill = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'motionmaxxing')
    with tempfile.TemporaryDirectory() as d:
        pag, sai = os.path.join(d, 'm.html'), os.path.join(d, 'o.mp4')
        open(pag, 'w', encoding='utf-8').write(f'<body style="margin:0"><div id="main" data-composition-id="main">x</div><script>window.__DUR=window.__duration={dur};window.__seek=t=>{{document.getElementById("main").textContent=t}}</script></body>')
        r = subprocess.run(['node', os.path.join(skill, 'scripts', 'render.mjs'), pag, sai, '--from', '72', '--to', f'{nf / 15:.6f}', '--duration', f'{nf / 15:.6f}', '--fps', '15', '--width', '180', '--height', '320'], stdin=subprocess.DEVNULL, capture_output=True, text=True, timeout=90)
        assert r.returncode == 0, r.stderr[-400:]
        n = subprocess.run(['ffprobe', '-v', 'error', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', sai], capture_output=True, text=True, timeout=30).stdout.strip().strip(',')
    assert int(n) == nf - 72 * 15 == 31, n


def test_pedacos_por_tomada():   # cada tomada começa um pedaço, e tomada igual dá os mesmos pedaços mesmo deslocada
    a = rp.pedacos(100, 30, [20, 100], 15); assert a == [(0, 10), (10, 40), (40, 50), (50, 80), (80, 100)], a
    b = rp.pedacos(106, 30, [20, 112], 15); assert [y - x for x, y in b[3:]] == [y - x for x, y in a[3:]], b
    assert rp.pedacos(40, 30, [], 15) == [(0, 30), (30, 40)]
    assert rp.pedacos(60, 120, [15], 60) == [(0, 30), (30, 60)]


def test_corridas():   # vizinhos juntos, buraco separa, nunca mais de 800 quadros num Chrome
    pd = [(i * 120, (i + 1) * 120) for i in range(30)]
    c = rp.corridas(pd, [i for i in range(30) if i != 3], 60, 12, 2)
    assert all(b == a + 1 for r in c for a, b in zip(r, r[1:])) and max(pd[r[-1]][1] - pd[r[0]][0] for r in c) <= 800
    assert sum(c, []) == [i for i in range(30) if i != 3]


if __name__ == '__main__':
    for n, f in list(globals().items()):
        if n.startswith('test_'): f(); print('ok', n)
