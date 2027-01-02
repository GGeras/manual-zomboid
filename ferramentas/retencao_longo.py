#!/usr/bin/env python3
"""Portão de RETENÇÃO do vídeo longo 16:9 (canal/longo/retencao-e-modal.md). Mede o vídeo RENDERIZADO, sem ler o código-fonte.

Uso:
  python ferramentas/retencao_longo.py VIDEO.mp4 [--srt legendas.srt] [--eventos eventos.json]
         [--medidas cache.npz] [--json saida.json] [--so-aviso]

Saída: uma linha por achado "NÍVEL  mm:ss–mm:ss  REGRA  mensagem". Sai com 1 se houver ERRO (0 com --so-aviso).
  ERRO  = pior que o melhor vídeo entregue (25/12, "O caminho da comida"): não publica.
  AVISO = trecho fraco (o entregue também tem alguns): é o que o próximo vídeo precisa superar.

Contrato de layout (o que o portão reconhece na tela; mudou a modal, mude aqui e na regra LM):
  painel de 512 px (640 com zoom .8) em (44,44), faixa de categoria no topo do cartão, contador N/M no canto; número grande embaixo (faixa em y≈805);
  folha 2D = página de papel no centro; fim com preto.
--eventos (opcional, gancho da página, ver o doc §Gancho): caixas das modais e do personagem, para medir se a modal o tampa.
"""
import argparse
import json
import os
import re
import subprocess
import sys

import numpy as np

FPS = 10                      # amostras por segundo
W, H = 480, 270               # quadro inteiro reduzido (1/4)
PW, PH = 320, 380             # recorte do painel (512×608 em 44,44: 640 px com zoom .8)

# ---------- limites: (AVISO, ERRO). Segundos, salvo quando dito. Calibrados no entregue de 25/12 (doc §Medidas): ----------
# ERRO fica logo acima do pior trecho dele (não reprova o que foi aprovado); AVISO é a meta do próximo vídeo.
LIM = {
    'abre_modal':      (3.0, 5.0),     # LR01 1ª modal (entregue 3,1)
    'abre_sem_modal':  (8.0, 19.0),    # LR02 maior buraco sem número nem cartão nos 30 s (entregue 18,1)
    'abre_plano':      (4.0, 6.0),     # LR03 maior plano nos 30 s
    'abre_info':       (8, 5),         # LR04 mínimo de novidades nos 30 s (contagem; entregue 7)
    'info':            (6.0, 10.0),    # LR05 sem informação nova, fora das páginas 2D (entregue 9,0)
    'sem_modal':       (8.0, 12.0),    # LR06 sem modal nem página (entregue 8,2)
    'cobertura':       (0.90, 0.85),   # LR06 fração mínima do tempo com modal ou página (entregue 0,91)
    'plano':           (4.0, 6.0),     # LR07 mesmo plano, fora das páginas (saque v16: 5,7; LQ8)
    'planos_medio':    (3.0, 3.5),     # LR07 duração média do plano (saque v16: 2,5)
    'parado':          (1.0, 2.5),     # LR08 imagem quase parada (entregue 1,7)
    'folha':           (8.0, 24.0),    # LR09 página 2D seguida (entregue 20,8)
    'cap_modal':       (5.0, 12.0),    # LR10 da página de capítulo até a 1ª modal (entregue 4,8)
    'cap_painel':      (5.0, 20.0),    # LM18 da página de capítulo até o painel (entregue 14,6 na mata)
    'silencio':        (2.2, 3.0),     # LR11 buraco de voz (com --srt; entregue ≤ 1,8)
    'fim_modal':       (6.0, 20.0),    # LR14 cauda sem modal nem convite (entregue 7,8)
    'cartao':          (9.0, 15.0),    # LM10 mesmo destaque no painel (entregue 14,5)
    'cartao_curto':    (1.2, None),    # LM11 destaque trocado antes de dar para ler
    'num_curto':       (1.6, 0.8),     # LM12 número grande visível por menos que isto (entregue 1,2)
}

CORES = {'BOM': (143, 224, 74), 'CUIDADO': (255, 90, 100), 'ATENÇÃO': (255, 176, 32), 'ANOTE': (239, 229, 207), 'ANOTE azul': (142, 203, 255)}


def mmss(t):
    return f'{int(t // 60):02d}:{t % 60:04.1f}'


def sonda(video):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration',
                        '-of', 'json', video], capture_output=True, text=True, check=True)
    d = json.loads(r.stdout)
    return d['streams'][0]['width'], d['streams'][0]['height'], float(d['format']['duration'])


def _cor(regiao):
    """categoria cuja cor cobre a região (faixa lisa), ou -1"""
    px = regiao.reshape(-1, 3).astype(np.float32)
    med = np.median(px, axis=0)
    for i, c in enumerate(CORES.values()):
        if np.linalg.norm(med - np.array(c, np.float32)) < 42 and (np.linalg.norm(px - med, axis=1) < 40).mean() > .75:
            return i
    return -1


def _faixa(q, esq, dir_):
    """faixa do número grande: a mesma cor nas duas pontas (um objeto colorido na cena não conta)"""
    c = _cor(q[197:205, esq:esq + 7])
    return c if c >= 0 and _cor(q[197:205, dir_:dir_ + 7]) == c else -1


def medir(video):
    """decodifica uma vez e devolve os sinais por amostra"""
    w, h, dur = sonda(video)
    if abs(w / h - 16 / 9) > .01:
        sys.exit(f'ERRO  vídeo {w}×{h}: o portão é só para 16:9')
    pre = f'fps={FPS}' + ('' if (w, h) == (1920, 1080) else ',scale=1920:1080')
    filtro = (f'[0:v]{pre},split=2[a][b];[a]scale={W}:{H}:flags=area,pad={W}:{PH}[x];'
              f'[b]crop=512:608:44:44,scale={PW}:{PH}:flags=area[y];[x][y]hstack=inputs=2,format=rgb24[o]')
    cmd = ['ffmpeg', '-v', 'error', '-hwaccel', 'auto', '-i', video, '-filter_complex', filtro, '-map', '[o]', '-f', 'rawvideo', '-']
    tam = (W + PW) * PH * 3
    s = {k: [] for k in ('d', 'dt', 'lum', 'painel', 'num', 'folha', 'tag', 'hist')}
    ant, visto = None, 99
    p = subprocess.Popen(cmd, stdout=subprocess.PIPE, bufsize=tam)
    while True:
        b = p.stdout.read(tam)
        if len(b) < tam:
            break
        f = np.frombuffer(b, np.uint8).reshape(PH, W + PW, 3)
        q, pn = f[:H, :W], f[:, W:]
        g = q[:, :, 0] * .299 + q[:, :, 1] * .587 + q[:, :, 2] * .114
        mini = q.reshape(27, 10, 48, 10, 3).mean((1, 3)).astype(np.float32)   # 48×27 em cor: pega corte entre fundos parecidos
        # folha: papel (claro e quente) no miolo
        m = q[40:230, 60:420].astype(np.int16)
        papel = ((m[:, :, 0] > 165) & (m[:, :, 1] > 155) & (m[:, :, 2] > 115) & (m[:, :, 0] - m[:, :, 2] > 12)
                 & (m[:, :, 0] >= m[:, :, 1]) & (m[:, :, 0] - m[:, :, 2] < 80)).mean()
        folha = bool(papel > .55)
        painel = _cor(pn[75:90, 16:23]) if not folha else -1
        num = -1
        if not folha:
            num = _faixa(q, 250, 390)
            if num < 0 and painel < 0:
                num = _faixa(q, 164, 308)
        # diferença só do MUNDO (sem a área do painel nem a do número grande)
        mask = np.ones((27, 48), bool)
        visto = 0 if painel >= 0 else visto + 1
        if visto <= FPS and not folha:           # na entrada de um cartão a faixa some por uns quadros: o painel segue fora
            mask[1:20, 1:18] = False
        if num >= 0:
            mask[19:26, 18:47] = False
        dif = np.abs(mini - ant).mean(2) if ant is not None else np.zeros((27, 48))
        dm, dt = dif[mask].mean(), dif.mean()
        ant = mini
        tag = pn[13:32, 266:306].max(axis=2) < 95       # algarismos escuros dentro do chip colorido
        hist = pn[236:272, 53:298].max(axis=2) > 90      # 1ª linha do histórico: muda só quando entra destaque novo
        s['d'].append(dm)
        s['dt'].append(dt)
        s['lum'].append(g.mean())
        s['painel'].append(painel)
        s['num'].append(num)
        s['folha'].append(folha)
        s['tag'].append(np.packbits(tag))
        s['hist'].append(np.packbits(hist))
    p.wait()
    if p.returncode or not s['d']:
        sys.exit('ERRO  ffmpeg não leu o vídeo')
    return {k: np.array(v) for k, v in s.items()} | {'duracao': np.array(dur)}


# ---------- dos sinais aos eventos ----------
def trechos(liga, minimo=3, fecha=3):
    """intervalos [i, j) em que o sinal está ligado; fecha buracos curtos e descarta piscadas"""
    out, i, n = [], 0, len(liga)
    while i < n:
        if not liga[i]:
            i += 1
            continue
        j = i
        while j < n and liga[j]:
            j += 1
        if out and i - out[-1][1] <= fecha:
            out[-1][1] = j
        else:
            out.append([i, j])
        i = j
    return [(a, b) for a, b in out if b - a >= minimo]


def cortes(d, folha):
    out = []
    for i in range(1, len(d)):
        viz = np.r_[d[max(0, i - 6):max(0, i - 1)], d[i + 2:i + 7]]
        base = float(np.median(viz)) if len(viz) else 0.0
        pico = max(d[i - 1] if i >= 2 else 0, d[i + 1] if i + 1 < len(d) else 0)
        if d[i] > 5 and d[i] > 2 * base + 2 and d[i] > 1.4 * pico and not folha[i] and (not out or i - out[-1] >= 4):
            out.append(i)
    return out


def trocas_cartao(s, janelas):
    """quadros em que o destaque do painel muda: a 1ª linha do histórico ou o contador N/M (são parados entre uma dica e outra)"""
    partes = (('hist', 36 * 245, .22, 60), ('tag', 19 * 40, .45, 14))
    m = {k: [np.unpackbits(x)[:tam].astype(bool) for x in s[k]] for k, tam, _, _ in partes}

    def mudou(k, i, ref, lim, piso):
        x = m[k][i]
        return (x ^ ref).sum() / max(piso, (x | ref).sum()) > lim

    out = []
    for a, b in janelas:
        out.append(a)
        ref, pend = None, None
        for i in range(a + 4, b - 2):
            if s['painel'][i] < 0:
                continue
            if ref is None:
                ref = {k: m[k][i] for k, *_ in partes}
                continue
            if not any(mudou(k, i, ref[k], lim, piso) for k, _, lim, piso in partes):
                pend = None
                continue
            pend = i if pend is None else pend
            parado = not mudou('hist', i + 2, m['hist'][i], .12, 60) and not mudou('tag', i + 2, m['tag'][i], .2, 14)
            if parado or i - pend >= 8:
                if pend - out[-1] >= 6:
                    out.append(pend)
                ref, pend = {k: m[k][i] for k, *_ in partes}, None
    return out


def le_srt(arq):
    def t(x):
        h, m, r = x.strip().split(':')
        return int(h) * 3600 + int(m) * 60 + float(r.replace(',', '.'))
    out = []
    for bloco in re.split(r'\n\s*\n', open(arq, encoding='utf-8-sig').read().strip()):
        ls = bloco.splitlines()
        for i, linha in enumerate(ls):
            if '-->' in linha:
                a, b = linha.split('-->')
                out.append((t(a), t(b), ' '.join(ls[i + 1:])))
                break
    return out


class Achados:
    def __init__(self):
        self.lista = []

    def poe(self, nivel, a, b, regra, msg):
        self.lista.append((nivel, a, b, regra, msg))

    def mede(self, nome, valor, a, b, regra, msg, menor=False):
        """compara com LIM[nome]; menor=True quando o ruim é ficar abaixo"""
        av, er = LIM[nome]
        pior = (lambda v, lim: v < lim) if menor else (lambda v, lim: v > lim)
        if er is not None and pior(valor, er):
            self.poe('ERRO', a, b, regra, f'{msg} (limite {er})')
        elif av is not None and pior(valor, av):
            self.poe('AVISO', a, b, regra, f'{msg} (meta {av})')


def do_texto(s, eventos):
    """vídeo com letreiro (sem painel): o que está na tela vem da página (eventos.json), não da cor do painel"""
    q = eventos['quadros']
    n = len(s['d'])
    idx = np.clip(np.searchsorted([x['t'] for x in q], np.arange(n) / FPS + 1e-6, 'right') - 1, 0, len(q) - 1)
    s = dict(s)
    s['painel'] = np.array([0 if q[i].get('painel') else -1 for i in idx])
    s['num'] = np.array([0 if q[i].get('grande') else -1 for i in idx])
    trocas = {int(round(float(x['cartao']) * FPS)) for x in q if x.get('painel') and x.get('cartao')}
    return s, sorted(c for c in trocas if 0 <= c < n)


def avalia(s, srt=None, eventos=None):
    A, seg = Achados(), lambda i: i / FPS
    trocas = None
    if eventos and eventos['quadros'] and eventos['quadros'][0].get('estilo') == 'texto':
        s, trocas = do_texto(s, eventos)
    n = len(s['d'])
    fim = float(s['duracao'])
    folha = s['folha'].astype(bool)
    jan_f = trechos(folha, 4, 2)
    for a, b in jan_f:
        folha[a:b] = True
    jan_p = trechos(s['painel'] >= 0, 5, 8)
    jan_n = trechos(s['num'] >= 0, 4, 2)
    cs = cortes(s['d'], folha)
    cartoes = trocas_cartao(s, jan_p) if trocas is None else sorted({a for a, _ in jan_p} | {c for c in trocas if any(a <= c < b for a, b in jan_p)})
    modal = folha.copy()
    for a, b in jan_p + jan_n:
        modal[a:b] = True
    preto = s['lum'] < 14

    # planos: entre cortes e bordas de folha
    marcas = sorted({0, n, *cs, *[x for j in jan_f for x in j]})
    planos = [(a, b) for a, b in zip(marcas, marcas[1:]) if not folha[a] and b - a >= 2]
    for a, b in planos:
        A.mede('plano', seg(b - a), seg(a), seg(b), 'LR07', f'mesmo plano por {seg(b - a):.1f}s')
    medio = float(np.mean([seg(b - a) for a, b in planos])) if planos else 0.0
    A.mede('planos_medio', medio, 0, fim, 'LR07', f'plano médio de {medio:.1f}s')

    # novidade de informação: cartão novo, número entrando, página entrando/saindo
    info = sorted({*cartoes, *[a for a, _ in jan_n], *[x for j in jan_f for x in j]})
    for a, b in zip([0, *info], [*info, n]):
        if folha[min(n - 1, a):b].all():
            continue
        A.mede('info', seg(b - a), seg(a), seg(b), 'LR05', f'{seg(b - a):.1f}s sem informação nova na tela')
    for a, b in trechos(~modal, 1, 1):
        A.mede('sem_modal', seg(b - a), seg(a), seg(b), 'LR06', f'{seg(b - a):.1f}s sem nenhuma modal')
    cob = float(modal[:max(1, n - 15)].mean())
    A.mede('cobertura', cob, 0, fim, 'LR06', f'modal ou página em {cob:.0%} do tempo', menor=True)
    for a, b in trechos((s['dt'] < .45) & ~preto, 3, 1):
        A.mede('parado', seg(b - a), seg(a), seg(b), 'LR08', f'imagem parada por {seg(b - a):.1f}s')
    for a, b in trechos(folha, 4, 12):
        A.mede('folha', seg(b - a), seg(a), seg(b), 'LR09', f'página 2D por {seg(b - a):.1f}s seguidos')

    # cartão do painel
    for a, b in jan_p:
        ms = [c for c in cartoes if a <= c < b]
        for x, y in zip(ms, [*ms[1:], b]):
            A.mede('cartao', seg(y - x), seg(x), seg(y), 'LM10', f'mesmo destaque no painel por {seg(y - x):.1f}s')
            if y < b:
                A.mede('cartao_curto', seg(y - x), seg(x), seg(y), 'LM11', f'destaque na tela por só {seg(y - x):.1f}s', menor=True)
    # número grande: tempo de leitura e concorrência com o painel
    for a, b in jan_n:
        A.mede('num_curto', seg(b - a), seg(a), seg(b), 'LM12', f'número grande por só {seg(b - a):.1f}s', menor=True)
        velho = [c for c in cartoes if c <= a + 5]
        if s['painel'][a:b].max(initial=-1) >= 0 and velho and a - velho[-1] > 2 * FPS and not any(a - 5 < c < b for c in cartoes):
            A.poe('AVISO', seg(a), seg(b), 'LM13', f'número grande com o painel aceso em assunto de {seg(a - velho[-1]):.1f}s atrás (dois focos)')

    # primeiros 30 s
    f30 = min(n, 30 * FPS)
    m1 = [a for a, _ in jan_n + jan_p]
    t1 = seg(min(m1)) if m1 else fim
    A.mede('abre_modal', t1, 0, t1, 'LR01', f'1ª modal só aos {t1:.1f}s')
    so_modal = np.zeros(n, bool)
    for a, b in jan_p + jan_n:
        so_modal[a:b] = True
    buracos = trechos(~so_modal[:f30], 1, 1)
    if buracos:
        a, b = max(buracos, key=lambda j: j[1] - j[0])
        A.mede('abre_sem_modal', seg(b - a), seg(a), seg(b), 'LR02', f'abertura: {seg(b - a):.1f}s sem modal')
    longos = [(a, min(b, f30)) for a, b in planos if a < f30]
    if longos:
        a, b = max(longos, key=lambda j: j[1] - j[0])
        A.mede('abre_plano', seg(b - a), seg(a), seg(b), 'LR03', f'abertura: plano de {seg(b - a):.1f}s')
    nov = len([i for i in info if i < f30])
    A.mede('abre_info', nov, 0, 30, 'LR04', f'{nov} novidades de informação nos 30 s', menor=True)
    if preto[:3].any():
        A.poe('ERRO', 0, .3, 'LR01', 'o vídeo abre em preto')
    if not jan_p:
        A.poe('ERRO', 0, fim, 'LM01', 'nenhum painel reconhecido: a modal saiu do padrão (posição, cores) ou não entrou')

    # capítulos: página 2D curta (página de capítulo) → 1ª modal do mundo
    for a, b in jan_f:
        if seg(b - a) > 4.5 or b >= n - 5 * FPS:
            continue
        prox = [x for x in [*[j[0] for j in jan_p], *[j[0] for j in jan_n]] if x >= b - 2]
        if prox:
            g = seg(min(prox) - b)
            A.mede('cap_modal', max(0, g), seg(b), seg(min(prox)), 'LR10', f'{g:.1f}s entre a página e a 1ª modal')
        painel = [j[0] for j in jan_p if j[1] > b]
        if painel:
            g = seg(max(0, min(painel) - b))
            A.mede('cap_painel', g, seg(b), seg(b) + g, 'LM18', f'capítulo {g:.1f}s sem o painel depois da página')

    # fechamento
    ult = np.flatnonzero(so_modal | folha)
    vivo = np.flatnonzero(~preto)
    fim_vis = int(vivo[-1]) if len(vivo) else n - 1
    sobra = seg(fim_vis - int(ult[-1])) if len(ult) else fim
    A.mede('fim_modal', sobra, seg(int(ult[-1]) if len(ult) else 0), seg(fim_vis), 'LR14', f'fim: {sobra:.1f}s sem convite, modal ou página')

    if srt:
        for (_, f0, _), (i1, _, txt) in zip(srt, srt[1:]):
            A.mede('silencio', i1 - f0, f0, i1, 'LR11', f'{i1 - f0:.1f}s sem voz antes de "{txt[:40]}"')
        if srt[0][0] > .4:
            A.poe('ERRO', 0, srt[0][0], 'LR01', f'a voz só começa aos {srt[0][0]:.1f}s (máximo 0,4)')

    if eventos:
        avalia_eventos(A, eventos)

    resumo = {
        'duracao_s': round(fim, 1), 'cortes': len(cs), 'planos': len(planos), 'plano_medio_s': round(medio, 2),
        'plano_maximo_s': round(max((seg(b - a) for a, b in planos), default=0), 1), 'trocas_de_cartao': len(cartoes), 'numeros_grandes': len(jan_n),
        'paginas_2d': len(jan_f), 'novidades': len(info), 'intervalo_medio_novidade_s': round(fim / max(1, len(info)), 2),
        'cobertura_modal': round(cob, 3), 'primeira_modal_s': round(t1, 1), 'novidades_30s': nov,
    }
    sinais = {'cortes_s': [seg(c) for c in cs], 'cartoes_s': [seg(c) for c in cartoes], 'numeros_s': [[seg(a), seg(b)] for a, b in jan_n],
              'painel_s': [[seg(a), seg(b)] for a, b in jan_p], 'paginas_s': [[seg(a), seg(b)] for a, b in jan_f]}
    return A.lista, resumo, sinais


def avalia_eventos(A, ev):
    """ev = {"quadros": [{"t": s, "modais": [[x,y,w,h]], "personagem": [x,y,w,h] | null, "clipe": str, "pos": [x,z]}]} em px 1920×1080.
    LM08: painel sobre o personagem, ou número grande sobre cabeça/tronco. LR12: cabeça cortada. LR13: personagem sem mudar de clipe nem de lugar."""
    qs = ev.get('quadros', [])
    cobre, encosta, corta, parado = [], [], [], []
    ref = None
    for q in qs:
        c, t = q.get('personagem'), q['t']
        if not c:
            ref = None
            continue
        x, y, w, h = c
        area = max(1, w * h)
        # painel: nada do corpo; número grande (caixa que começa abaixo de y=700): pode cobrir as pernas, nunca cabeça nem tronco
        tampa = sum(max(0, min(x + w, mx + mw) - max(x, mx)) * max(0, min(y + (h * .6 if my >= 700 else h), my + mh) - max(y, my))
                    for mx, my, mw, mh in q.get('modais', []))
        # encostar na borda é meta a superar; tampar de verdade (mais de 8% do corpo) reprova
        cobre.append((t, tampa / area > .08))
        encosta.append((t, .02 < tampa / area <= .08))
        corta.append((t, y < 0 and y + h > 0 and h < 1080))
        chave = (q.get('clipe'), tuple(round(v, 1) for v in q.get('pos', [])))
        if ref is None or ref[0] != chave:
            ref = (chave, t)
        parado.append((t, t - ref[1]))

    def junta(serie, regra, nivel, msg, minimo):
        ini = ult = None
        for t, v in serie + [(1e9, False)]:
            if v and (ini is None or t - ult < .6):
                ini, ult = (t if ini is None else ini), t
                continue
            if ini is not None and ult - ini >= minimo:
                A.poe(nivel, ini, ult, regra, msg)
            ini, ult = (t, t) if v else (None, None)

    junta(cobre, 'LM08', 'ERRO', 'modal por cima do personagem', .3)
    junta(encosta, 'LM08', 'AVISO', 'modal encostando no personagem', .3)
    junta(corta, 'LR12', 'AVISO', 'cabeça do personagem fora do quadro', .5)
    junta([(t, d > 4) for t, d in parado], 'LR13', 'AVISO', 'personagem na mesma ação e no mesmo lugar há mais de 4 s', .5)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('video')
    ap.add_argument('--srt')
    ap.add_argument('--eventos')
    ap.add_argument('--medidas', help='cache .npz dos sinais (cria se não existir; apague se o vídeo mudou)')
    ap.add_argument('--json', help='grava resumo, sinais e achados')
    ap.add_argument('--so-aviso', action='store_true', help='não reprova (rascunho)')
    a = ap.parse_args()
    for f in (sys.stdout, sys.stderr):
        f.reconfigure(encoding='utf-8')
    if not os.path.isfile(a.video):
        sys.exit(f'ERRO  não achei o vídeo: {a.video}')
    if a.medidas and os.path.exists(a.medidas) and os.path.getmtime(a.medidas) >= os.path.getmtime(a.video):
        s = dict(np.load(a.medidas))
    else:
        s = medir(a.video)
        if a.medidas:
            np.savez_compressed(a.medidas, **s)
    ev = json.load(open(a.eventos, encoding='utf-8')) if a.eventos else None
    achados, resumo, sinais = avalia(s, le_srt(a.srt) if a.srt else None, ev)
    achados.sort(key=lambda x: (x[0] != 'ERRO', x[1], x[3]))
    erros = sum(x[0] == 'ERRO' for x in achados)
    print(f'RETENÇÃO · {os.path.basename(a.video)}')
    print('  ' + ' · '.join(f'{k}={v}' for k, v in resumo.items()))
    for nivel, ini, f1, regra, msg in achados:
        print(f'{nivel:5} {mmss(ini)}–{mmss(f1)}  {regra}  {msg}')
    print(f'{erros} ERRO(S), {len(achados) - erros} AVISO(S)' + ('' if erros else ' · APROVADO'))
    if not ev:
        print('sem --eventos: LM08 (modal sobre o personagem), LR12 e LR13 ficam com o revisor-retencao')
    if a.json:
        json.dump({'resumo': resumo, 'sinais': sinais, 'achados': [list(x) for x in achados]},
                  open(a.json, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    sys.exit(1 if erros and not a.so_aviso else 0)


if __name__ == '__main__':
    main()
