#!/usr/bin/env python3
"""Prévias do catálogo: um arquivo por item, feito com o motor atual ou copiado do jogo.

Rodar SEMPRE pelo ferramentas/catalogo.bat (ajusta placa de vídeo, Chrome e jobs ao PC).

Uso (o .bat repassa os argumentos):
  catalogo.bat                        # tudo o que ainda não tem prévia (ou mudou)
  catalogo.bat animacao.s_pills ...   # só esses ids
  catalogo.bat --refazer              # refaz todas, mesmo sem mudança

Saída: projeto/out/catalogo/<id>.<ext> (fora do git) + previas.json (hash de cada prévia).
Tipos suportados:
  animacao.s_* / z_* / animais -> .mp4 em loop (render.mjs + catalogo.html)
  personagem.* / zumbi.*       -> .jpg do modelo parado (shot.mjs + catalogo.html)
  textura.*                    -> .jpg do ladrilho do jogo repetido no chão (ou as peças em pé), catalogo-prev.js
  objeto/veiculo/modelo (malhas de models.js, assets/pz/itens/, assets/pz/veiculos/) -> .mp4 girando 360°
  animal.*                     -> .mp4 do animal parado girando 360°
  objeto.* de sets.js/cenarios.js -> .mp4 montado em catalogo-prev.js (lista IDS de lá)
  som.*                        -> .mp3 do som do jogo (ffmpeg, sem render)
  tela.<print>                 -> .jpg do print de referencias/telas-do-jogo (sem render)
  clima.* / acao.* / efeito.*  -> .mp4 montado em catalogo-prev.js (lista IDS de lá)
  vegetacao.*                  -> .mp4 montado em vegetacao.js (1 por item: árvore por tamanho, toco, estágio do plantio, desenho do tileset)
  tela.criacao/saude/busca     -> .jpg da tela montada no próprio episódio (render.mjs --still no momento em TELAS)
"""
import os, re, sys, json, subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from progresso import Progresso

PROJ = Path(__file__).resolve().parents[1]
RAIZ = PROJ.parent
OUT = PROJ / 'out' / 'catalogo'
SKILL = Path(os.environ.get('SKILL') or RAIZ / 'ferramentas' / 'motionmaxxing')


# lugares montáveis sozinhos: função de cenarios.js que recebe a origem (x0, z0); casaFora/cercado são peças (recebem C)
LUGARES = set(re.findall(r'^export function (\w+)\(x0, z0', (PROJ / 'cenarios.js').read_text(encoding='utf-8'), re.M))
# clima/ações/efeitos com prévia: a lista IDS do catalogo-prev.js (mesma fonte da página)
_IDS = (PROJ / 'catalogo-prev.js').read_text(encoding='utf-8').split('export const IDS', 1)[1]
EXTRA = {c: set(re.findall(r"'(\w+)'", b)) for c, b in re.findall(r"(\w+): \[([^\]]*)\]", _IDS)}
# telas feitas no código: foto do episódio no momento em que a tela está inteira (página, segundo)
TELAS = {'tela.criacao': ('ep13.html', 9),   # 9 s: tela inteira (como o print); 12 s já é o zoom na coluna
         'tela.saude': ('ep15.html', 31), 'tela.busca': ('ep21.html', 21)}


def trecho(i):
    """(página, início, fim em segundos) do trecho do episódio que mostra uma animação de animacoes.js."""
    chave = i['arquivo'].split('#')[1]
    m = re.search(r"^\s*%s: \{ (.*)$" % chave, (PROJ / 'animacoes.js').read_text(encoding='utf-8'), re.M)
    d = dict(re.findall(r"(\w+): '?(-?[\w.]+)'?", m.group(1).split('uso:')[0].split("',", 1)[1]))
    cfg = (PROJ / ('ep%s.cfg.js' % d['ep'])).read_text(encoding='utf-8')
    off = float(re.search(r'OFF:\s*([\d.]+)', cfg).group(1))
    T = [float(x) for x in re.search(r'\bT:\s*\[([^\]]*)\]', cfg).group(1).split(',')]
    fim_voz = float(re.search(r'END:\s*([\d.]+)', cfg).group(1))
    k = int(d['cena'])
    if k < 0:   # abertura
        return 'ep%s.html' % d['ep'], 0, (round(off * 30) - 3) / 30
    corte = lambda n: 0 if n == 0 else (round((T[n] + off) * 30) - 3) / 30
    a = max(corte(k), (round(off * 30) - 3) / 30)
    b = corte(k + 1) if k + 1 < len(T) else fim_voz + off + .8
    de, ate = float(d.get('de', 0)), float(d.get('ate', 1))
    return 'ep%s.html' % d['ep'], a + (b - a) * de, a + (b - a) * ate


def modo(i):
    """Como fazer a prévia do item (None = ainda não suportado)."""
    if i['categoria'].startswith('mv_'):   # Multiverso: prévia fixa em assets/multiverso/previas (pipeline/multiverso.py)
        return 'mvsom' if i['previa'] == 'audio' else 'mvimg'
    if i['arquivo'].startswith('animacoes.js#'):
        return 'trecho'
    if (re.match(r'^animacao\.([sz]|cow|sheep|hen|rooster|pig|deer)_', i['id']) or (i['id'].startswith('animacao.') and i['arquivo'] == 'assets/animais.js')):
        return 'video'
    if i['id'].startswith('animacao.') and i['arquivo'].startswith('assets/pz/clips/a_'):   # 15/12: clipes de animal em lote
        return 'video'
    if i['arquivo'].startswith('assets/ui-jogo/_index.json#'):   # 15/12: família de peças da interface (folha sem navegador)
        return 'ui'
    if i['arquivo'].startswith('extra/') and i['categoria'] in ('efeito', 'modelo'):   # 15/12: marcas, cabelos, clarão e traçante (catalogo-prev.js frentes15)
        return 'video'
    if i['categoria'] in ('objeto', 'veiculo', 'modelo') and ('models.js#' in i['arquivo'] or 'itens/' in i['arquivo'] or 'veiculos/' in i['arquivo']):
        return 'video'
    if i['categoria'] in ('movel', 'vegetacao') or i['id'].startswith('vegetacao.'):   # vegetacao.*: montado em vegetacao.js (1 elemento por item)
        return 'video'
    if i['categoria'] == 'animal':
        return 'video'
    if i['id'].startswith('acao.rosto_'):   # 22/12: expressão facial (expressoes.js)
        return 'video'
    if i['categoria'] in ('personagem', 'zumbi'):
        return 'foto'
    if i['arquivo'].startswith('assets/tiles/paletas.js#'):   # folha de desenhos (cenario.base_*, categoria textura): antes da regra de textura
        return 'folha'
    if i['categoria'] == 'textura':   # ladrilho de cenário do jogo (texturas.js): foto no plano, câmera dos vídeos (catalogo-prev.js)
        return 'foto'
    if i['categoria'] == 'cenario' and (i['nome'] in LUGARES or i['arquivo'].startswith('assets/sandbox/')):
        return 'mapa'
    if i['categoria'] == 'som':
        return 'som'
    if i['categoria'] == 'tela' and i['arquivo'].startswith('referencias/'):
        return 'print'
    if i['id'] in TELAS:
        return 'tela'
    cat, _, nome = i['id'].partition('.')
    if nome in EXTRA.get(cat, ()):
        return 'video'
    return None


EXT = {'trecho': '.mp4', 'video': '.mp4', 'foto': '.jpg', 'som': '.mp3', 'print': '.jpg', 'mapa': '.jpg', 'tela': '.jpg', 'folha': '.jpg', 'ui': '.jpg', 'mvimg': '.jpg', 'mvsom': '.mp3'}


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    refazer = '--refazer' in sys.argv
    itens = json.loads((PROJ / 'catalogo' / 'catalogo.json').read_text(encoding='utf-8'))['itens']
    if args:
        from fnmatch import fnmatchcase   # aceita curinga: catalogo.bat animacao.s_*
        itens = [i for i in itens if any(fnmatchcase(i['id'], a) for a in args)]
    alvo = [i for i in itens if modo(i)]
    pulados = [i['id'] for i in itens if not modo(i)]
    if pulados:
        print('%d itens sem prévia por enquanto (categoria ainda não suportada)' % len(pulados))
    OUT.mkdir(parents=True, exist_ok=True)
    man_p = OUT / 'previas.json'
    man = json.loads(man_p.read_text(encoding='utf-8')) if man_p.exists() else {}
    fila = [i for i in alvo if refazer or man.get(i['id']) != i['hash'] or not (OUT / (i['id'] + EXT[modo(i)])).exists()]
    print('%d prévias a renderizar (%d já em dia)' % (len(fila), len(alvo) - len(fila)))
    page = (PROJ / 'catalogo.html').as_uri()

    def roda(cmd):
        return subprocess.run(cmd, cwd=PROJ, capture_output=True, text=True, encoding='utf-8', errors='replace')

    def um(i):
        m = modo(i)
        pr.inicia(i['id'])
        dst = OUT / (i['id'] + EXT[m])
        if m == 'video':
            r = roda(['node', str(SKILL / 'scripts' / 'render.mjs'), page + '?id=' + i['id'], str(dst),
                      '--scale', '0.4', '--fps', '30', '--preset', 'veryfast', '--crf', '26'])
        elif m == 'trecho':
            pag, a, b = trecho(i)
            r = roda(['node', str(SKILL / 'scripts' / 'render.mjs'), pag, str(dst), '--from', '%.3f' % a, '--to', '%.3f' % b,
                      '--scale', '0.4', '--fps', '30', '--preset', 'veryfast', '--crf', '26'])
        elif m == 'foto':   # foto do canvas (1080x1920) -> jpg 540x960
            png = OUT / (i['id'] + '.tmp.png')
            r = roda(['node', str(PROJ / 'pipeline' / 'shot.mjs'), 'catalogo.html?id=' + i['id'], str(png), '540', '960'])
            if png.exists():
                r = roda(['ffmpeg', '-v', 'error', '-y', '-i', str(png), '-vf', 'scale=540:-2', '-q:v', '3', str(dst)])
                png.unlink()
        elif m == 'mapa':   # mapa grande emendado (.jpg) + .json com pixel -> mundo
            r = roda(['node', str(PROJ / 'pipeline' / 'mapa_catalogo.mjs'), i['id'], str(dst)])
        elif m == 'tela':   # foto da página do episódio (com o HTML por cima do 3D) -> jpg 540x960
            pag, seg = TELAS[i['id']]
            tmp = OUT / (i['id'] + '.tmp')
            r = roda(['node', str(SKILL / 'scripts' / 'render.mjs'), pag, '--still', str(seg), str(tmp), '--scale', '0.5'])
            png = tmp / ('still_%.2fs.png' % seg)
            if png.exists():
                r = roda(['ffmpeg', '-v', 'error', '-y', '-i', str(png), '-vf', 'scale=540:-2', '-q:v', '3', str(dst)])
            for f in tmp.glob('*'):
                f.unlink()
            if tmp.exists():
                tmp.rmdir()
        elif m == 'folha':  # chãos/paredes-base: folha de amostra com os nomes (sem navegador)
            r = roda([sys.executable, str(PROJ / 'pipeline' / 'pz' / 'tiles_bases.py'), '--previa', i['arquivo'].split('#')[1], str(dst)])
        elif m == 'ui':     # interface do jogo: folha das peças da família (pipeline/pz/ui_folha.py)
            r = roda([sys.executable, str(PROJ / 'pipeline' / 'pz' / 'ui_folha.py'), i['arquivo'].split('#')[1], str(dst)])
        elif m in ('mvimg', 'mvsom'):   # Multiverso: copia a prévia fixa do repo
            r = roda(['ffmpeg', '-v', 'error', '-y', '-i', str(PROJ / 'assets' / 'multiverso' / 'previas' / (i['id'] + EXT[m])), '-c', 'copy', str(dst)])
        elif m == 'som':    # wav/ogg do jogo -> mp3 (o bucket aceita mp3/ogg; mp3 toca em qualquer navegador)
            r = roda(['ffmpeg', '-v', 'error', '-y', '-i', str(PROJ / i['arquivo']), '-codec:a', 'libmp3lame', '-q:a', '4', str(dst)])
        else:               # print de referência -> jpg (largura máx. 1080)
            r = roda(['ffmpeg', '-v', 'error', '-y', '-i', str(RAIZ / i['arquivo']), '-vf', "scale='min(1080,iw)':-2", '-q:v', '3', str(dst)])
        ok = r.returncode == 0 and dst.exists()
        if not ok: pr.log('ERRO  ' + i['id'] + chr(10) + (r.stderr or '')[-600:])
        (pr.ok if ok else pr.erro)(i['id'])
        return i, ok

    # refeitas.json: ids refeitos com --refazer cujo hash não mudou (regra da página de prévia mudou, não o item); o --previas sobe mesmo com o hash igual
    ref_p = OUT / 'refeitas.json'
    refeitas = set(json.loads(ref_p.read_text(encoding='utf-8'))) if ref_p.exists() else set()
    if refazer:
        refeitas -= {i['id'] for i in fila}   # um render que falhar não deixa a prévia velha ser enviada como se fosse nova
    jobs = max(1, int(os.environ.get('RENDER_JOBS') or 2))
    erros = 0
    pr = Progresso(len(fila), 'catalogo')   # barra: feitos/total, ok, erro, rodando, faltam, tempo, previsão, PARADO
    with ThreadPoolExecutor(jobs) as ex:
        for i, ok in ex.map(um, fila):
            if ok:
                man[i['id']] = i['hash']
                man_p.write_text(json.dumps(man, indent=1, ensure_ascii=False), encoding='utf-8')
                if refazer:
                    refeitas.add(i['id']); ref_p.write_text(json.dumps(sorted(refeitas)), encoding='utf-8')
            else:
                erros += 1
    pr.fim()
    print('Fim: %d ok, %d erro(s). Prévias em %s' % (len(fila) - erros, erros, OUT))
    sys.exit(1 if erros else 0)


if __name__ == '__main__':
    main()
