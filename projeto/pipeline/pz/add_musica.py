#!/usr/bin/env python3
"""add_musica.py — músicas ORIGINAIS do jogo (regra 2), sem duplicar o que o projeto já tem.

O jogo guarda música em dois lugares:
  1. media/music/**/*.ogg — 39 arquivos soltos (trilha antiga; 37 nomes, `ambient1`/`ambient2` aparecem duas vezes).
     Nenhum script do jogo cita esses arquivos (conferido em scripts/generated/sounds e em media/lua).
     O projeto JÁ tem os 37 em assets/music (com index.json de volume e aprovadas.json): não são copiados de novo;
     o índice aponta para assets/music/<nome>.ogg.
  2. media/sound/banks/ZomboidMusic.bank — 317 amostras (a trilha dinâmica do B42: cada faixa em camadas
     low/mid/high, laços e pontes). O único evento de música dos scripts é `MusicCombined` (fmod: Music/Main,
     scripts/generated/sounds/sounds_music.txt); a escolha da camada é feita dentro do FMOD, fora dos scripts.
     São ~640 MB: por padrão só entram no ÍNDICE (nome, duração, canais). `--banco <regex>` extrai as pedidas
     para assets/musica-jogo/<amostra>.ogg (Vorbis do jogo, sem recodificar — pipeline/pz/fsbbank.py).

Saída: assets/musica-jogo/_index.json =
  [{"id": "musica.<nome>", "arquivo": caminho em projeto/ ou null (ainda no banco), "duracao": s, "evento": ... ou null,
    "origem": arquivo do jogo, "canais", "hz", "faixa"/"camada" (banco), "ja": true (já estava em assets/music)}]
Duração: do cabeçalho do banco; nos .ogg soltos, do index.json do projeto ou do ffprobe (se existir no PATH).

Uso (de projeto/): python -X utf8 pipeline/pz/add_musica.py "<...>/ProjectZomboid/media" [--listar] [--banco <regex> ...] [--so nome ...] [--refazer]
  --listar   mostra o que existe e o que falta (não grava)
  --banco    extrai do ZomboidMusic.bank as amostras cujo nome casa (ex.: --banco "the_horde.*high" "^mx_menu")
  --so       só estes arquivos soltos (nome sem .ogg)
  --refazer  copia/extrai de novo
Só acrescenta o que falta. Os .ogg entram no Git LFS (regra de *.ogg no .gitattributes)."""
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import fsbbank

PROJ = os.path.normpath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(PROJ, 'assets', 'musica-jogo')
JA = os.path.join(PROJ, 'assets', 'music')
EVENTO = 'MusicCombined (fmod: Music/Main)'
CAMADA = re.compile(r'_(low|mid|high|intense)(?=_|$)', re.I)


def sha_ou_ponteiro(p):
    """sha256 do arquivo; se for ponteiro LFS (ogg não baixado), o oid do ponteiro."""
    with open(p, 'rb') as fh:
        ini = fh.read(200)
        m = re.match(rb'version https://git-lfs[^\n]*\noid sha256:([0-9a-f]{64})', ini)
        if m:
            return m.group(1).decode()
        h = hashlib.sha256(ini)
        for b in iter(lambda: fh.read(1 << 20), b''):
            h.update(b)
    return h.hexdigest()


def duracao(p):
    if not shutil.which('ffprobe'):
        return None
    try:
        r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True, timeout=30)
        return round(float(r.stdout.strip()), 2)
    except Exception:
        return None


def faixa_camada(nome):
    """mx_action_the_horde_140bpm_high_v2 -> ('action_the_horde', 'high'). Só separa o que está escrito no nome."""
    m = CAMADA.search(nome)
    base = re.sub(r'^mx_', '', nome)
    base = re.sub(r'_v\d+$', '', base)
    base = CAMADA.sub('', base)
    base = re.sub(r'_\d+(\.\d+)?_?bpm', '', base, flags=re.I)
    return base, (m.group(1).lower() if m else None)


def main():
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    media = a[0]
    listar, refazer = '--listar' in a, '--refazer' in a

    def args(flag):
        if flag not in a:
            return None
        v = []
        for x in a[a.index(flag) + 1:]:
            if x.startswith('--'):
                break
            v.append(x)
        return v
    so, banco_rx = args('--so'), args('--banco')
    banco_rx = [re.compile(x, re.I) for x in banco_rx] if banco_rx else []
    vol = {}
    if os.path.exists(os.path.join(JA, 'index.json')):
        vol = json.load(open(os.path.join(JA, 'index.json'), encoding='utf-8'))
    arq_idx = os.path.join(OUT, '_index.json')
    antes = {e['id']: e for e in json.load(open(arq_idx, encoding='utf-8'))} if os.path.exists(arq_idx) else {}
    idx, novos = [], 0

    # 1. arquivos soltos
    raiz = os.path.join(media, 'music')
    soltos = sorted(os.path.relpath(os.path.join(d, f), raiz).replace(os.sep, '/') for d, _, fs in os.walk(raiz) for f in fs if f.lower().endswith('.ogg'))
    vistos = {}
    for rel in soltos:
        nome = os.path.basename(rel)[:-4]
        if so is not None and nome not in so:
            continue
        orig = os.path.join(raiz, rel)
        h = sha_ou_ponteiro(orig)
        if nome in vistos:
            if vistos[nome] == h:
                continue   # mesmo arquivo em duas pastas do jogo (ambient1/ambient2)
            nome = nome + '_' + os.path.dirname(rel).replace('/', '_')
        vistos[nome] = h
        e = {'id': 'musica.' + nome.lower(), 'arquivo': None, 'duracao': None, 'evento': None, 'origem': 'music/' + rel}
        existente = os.path.join(JA, nome + '.ogg')
        dest = os.path.join(OUT, nome + '.ogg')
        if os.path.exists(existente) and sha_ou_ponteiro(existente) == h:
            e['arquivo'], e['ja'] = 'assets/music/%s.ogg' % nome, True
        else:
            e['arquivo'] = 'assets/musica-jogo/%s.ogg' % nome
            if os.path.exists(existente):
                e['nota'] = 'assets/music tem um arquivo com este nome e conteúdo diferente'
            if not listar and (refazer or not os.path.exists(dest)):
                os.makedirs(OUT, exist_ok=True)
                shutil.copyfile(orig, dest)
                novos += 1
        e['duracao'] = (vol.get(nome) or {}).get('dur') or (antes.get(e['id']) or {}).get('duracao') or duracao(orig)
        idx.append(e)

    # 2. banco FMOD
    bank = fsbbank.caminho(media, 'ZomboidMusic')
    if os.path.exists(bank) and so is None:
        nomes = {}
        for fsb, am in fsbbank.listar(bank):
            nome = am['nome']
            nomes[nome] = nomes.get(nome, 0) + 1
            if nomes[nome] > 1:
                nome = '%s__%d' % (nome, nomes[nome])   # o banco repete alguns nomes
            faixa, camada = faixa_camada(am['nome'])
            e = {'id': 'musica.' + nome.lower(), 'arquivo': None, 'duracao': am['dur'], 'evento': EVENTO if am['nome'].startswith('mx_') else None,
                 'origem': 'sound/banks/ZomboidMusic.bank#%s' % am['nome'], 'canais': am['canais'], 'hz': am['freq'], 'faixa': faixa}
            if camada:
                e['camada'] = camada
            dest = os.path.join(OUT, nome + '.ogg')
            if os.path.exists(dest) and not refazer:
                e['arquivo'] = 'assets/musica-jogo/%s.ogg' % nome
            elif not listar and any(r.search(am['nome']) for r in banco_rx):
                dados, ext = fsbbank.extrair(bank, fsb, am)
                os.makedirs(OUT, exist_ok=True)
                with open(dest[:-3] + ext, 'wb') as fh:
                    fh.write(dados)
                e['arquivo'] = 'assets/musica-jogo/%s.%s' % (nome, ext)
                novos += 1
            idx.append(e)
    elif so is not None:
        idx += [e for k, e in antes.items() if 'banks/' in e['origem']]

    ja = sum(1 for e in idx if e.get('ja'))
    no_banco = [e for e in idx if 'banks/' in e['origem']]
    print('soltos: %d arquivos do jogo, %d nomes; %d já em assets/music' % (len(soltos), len(idx) - len(no_banco), ja))
    print('banco:  %d amostras, %d faixas, %.0f min; %d extraídas' % (len(no_banco), len({e['faixa'] for e in no_banco}),
                                                                       sum(e['duracao'] or 0 for e in no_banco) / 60, sum(1 for e in no_banco if e['arquivo'])))
    if listar:
        for e in idx:
            print('%-58s %7s s  %s' % (e['id'], e['duracao'], e['arquivo'] or '(no banco)'))
        return
    os.makedirs(OUT, exist_ok=True)
    with open(arq_idx, 'w', encoding='utf-8', newline='\n') as fh:
        json.dump(idx, fh, ensure_ascii=False, indent=1)
        fh.write('\n')
    print('%d arquivo(s) novo(s) em assets/musica-jogo; índice com %d entradas' % (novos, len(idx)))


if __name__ == '__main__':
    main()
