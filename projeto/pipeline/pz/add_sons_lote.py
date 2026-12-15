#!/usr/bin/env python3
"""add_sons_lote.py — sons ORIGINAIS do jogo em lote, por família, no mesmo formato dos sons atuais
(assets/sfx/<Pasta>/<arquivo>.ogg — o pipeline/catalogo.py transforma cada arquivo em `som.<pasta>_<arquivo>`).

De onde vêm: no B42, 3593 dos 3595 eventos de `scripts/generated/sounds` são `fmod:<caminho>`; o áudio está em
media/sound/banks/ZomboidSound.bank (15742 amostras Vorbis com o nome original do arquivo). A pasta media/sound tem só
684 arquivos soltos, quase todos de versões antigas. Este script lê o banco (pipeline/pz/fsbbank.py) e grava o .ogg
com o áudio do jogo intacto (sem recodificar).

Escolha: cada família é uma lista de regex sobre o NOME DA AMOSTRA. As amostras formam grupos de variações
(`object_door_wood_open_01..04`); por padrão entram as 2 primeiras de cada grupo (`--variacoes N`, 0 = todas).
A ligação evento → amostra não está nos scripts (fica dentro do FMOD): os eventos de cada família, com o caminho
FMOD, estão em catalogo/inventario-interface.md e em referencias/dados-do-jogo/sons.json.

Famílias: zumbi, porta, janela, arma, passos, clima, veiculo, animal (pastas em FAMILIAS).
Som que o projeto já tem (mesmo nome de arquivo em qualquer pasta de assets/sfx) não entra de novo.
Origem de cada arquivo novo: assets/sfx/_lote.json {arquivo: {origem, familia, grupo, dur, canais}}.

Uso (de projeto/): python -X utf8 pipeline/pz/add_sons_lote.py "<...>/ProjectZomboid/media" [familia ...] [--listar] [--variacoes N]
                   [--so <regex> ...] [--pasta "<Pasta>"] [--soltos <regex> ...] [--refazer]
  --listar     mostra grupos, variações e tamanho do que entraria (não grava)
  --so         em vez das famílias, as amostras do banco cujo nome casa (vão para --pasta, padrão "Jogo B42")
  --soltos     copia arquivos soltos de media/sound cujo nome casa (wav/ogg, como estão) para --pasta
  --refazer    extrai de novo
Só acrescenta o que falta. Os .ogg/.wav entram no Git LFS (regras do .gitattributes)."""
import json
import os
import re
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import fsbbank

PROJ = os.path.normpath(os.path.join(HERE, '..', '..'))
SFX = os.path.join(PROJ, 'assets', 'sfx')

# família -> (pasta em assets/sfx, [regex no nome da amostra do ZomboidSound.bank])
FAMILIAS = {
    'zumbi': ('Zumbis', [
        r'^zombie_(male|female)_vocal_[ABC]_', r'^Zombie_Female_C_', r'^zombie_vocal_B_', r'^zombie_(male|female).*gore',
        r'^zombie_sprinter_(male|female)_vocal_[AB]_(aggro|attack|idle|death|hurt)', r'^zombie_bite_neck', r'^zombie_scratch_gore',
        r'^zombie_climb_', r'^object_zombie_claw_']),
    'porta': ('Portas e Janelas', [
        r'^object_door_(?!thump|collapse)', r'^object_door_thump_(wood|metal)_', r'^object_door_thump_gate_garage', r'^object_door_collapse_wood',
        r'^object_gate_']),
    'janela': ('Portas e Janelas', [r'^object_window_', r'^object_curtain_', r'^object_barricade_']),
    'arma': ('Armas de Fogo', [r'^firearm_(?!capgun)', r'^meta_gunshots_']),
    'passos': ('Passos', [r'^Player_Fs_']),
    'clima': ('Ambiente e Clima', [
        r'^world_ext_(rain|wind)_', r'^world_ext_os_thunder', r'^world_ext_fog_', r'^world_int_(rain|tent_rain)', r'^world_ext_(city|forest|lake|rural)_bed']),
    'veiculo': ('Veiculos', [r'^VEH(Car|Door|Horn)_', r'^vehicle_']),
    'animal': ('Animais', [r'^animal_']),
}
VAR = re.compile(r'([\s_.]*(\d+[a-z]?|V\d))+[\s_.]*$', re.I)


def grupo(nome):
    """Nome sem o número da variação: object_door_wood_open_03 -> object_door_wood_open; 'zombie_male_vocal_A_aggro_01 V2' -> ..._aggro."""
    g = VAR.sub('', nome)
    return g or nome


def limpo(nome):
    return re.sub(r'[^\w.-]+', '_', nome).strip('._')


def existentes():
    """Nomes (sem extensão, minúsculos) de tudo o que já está em assets/sfx."""
    return {os.path.splitext(f)[0].lower() for _, _, fs in os.walk(SFX) for f in fs}


def main():
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    media = a[0]

    def args(flag):
        if flag not in a:
            return None
        v = []
        for x in a[a.index(flag) + 1:]:
            if x.startswith('--'):
                break
            v.append(x)
        return v
    listar, refazer = '--listar' in a, '--refazer' in a
    nvar = int((args('--variacoes') or ['2'])[0])
    so, soltos = args('--so'), args('--soltos')
    pasta_livre = (args('--pasta') or ['Jogo B42'])[0]
    fams = [x for x in a[1:a.index(next((y for y in a[1:] if y.startswith('--')), None)) if any(y.startswith('--') for y in a[1:]) else len(a)] if x in FAMILIAS]
    if so:
        planos = [('avulso', pasta_livre, [re.compile(x, re.I) for x in so])]
    elif soltos and not fams:
        planos = []
    else:
        planos = [(k, FAMILIAS[k][0], [re.compile(x) for x in FAMILIAS[k][1]]) for k in (fams or FAMILIAS)]

    ja = set() if refazer else existentes()
    arq_lote = os.path.join(SFX, '_lote.json')
    try:
        with open(arq_lote, encoding='utf-8') as fh:
            lote = json.load(fh)
    except (OSError, ValueError):
        lote = {}
    bank = fsbbank.caminho(media, 'ZomboidSound')
    tudo = fsbbank.listar(bank) if planos else []
    usados, novos, total_b = set(), 0, 0
    for fam, pasta, rxs in planos:
        grupos = {}
        for fsb, am in tudo:
            if am['nome'] in usados or not any(r.search(am['nome']) for r in rxs):
                continue
            usados.add(am['nome'])
            grupos.setdefault(grupo(am['nome']), []).append((fsb, am))
        n_fam = pulados = b_fam = canais6 = 0
        for g, itens in sorted(grupos.items()):
            itens.sort(key=lambda x: x[1]['nome'])
            for fsb, am in (itens[:nvar] if nvar else itens):
                nome = limpo(am['nome'])
                if am['canais'] > 2:
                    canais6 += 1   # ambiência em 5.1: não entra (o vídeo é estéreo; mixagem para estéreo seria retoque)
                    continue
                if nome.lower() in ja:
                    pulados += 1
                    continue
                n_fam += 1
                b_fam += am['tam']
                if listar:
                    continue
                dados, ext = fsbbank.extrair(bank, fsb, am)
                os.makedirs(os.path.join(SFX, pasta), exist_ok=True)
                rel = '%s/%s.%s' % (pasta, nome, ext)
                with open(os.path.join(SFX, rel), 'wb') as fh:
                    fh.write(dados)
                lote[rel] = {'origem': 'sound/banks/ZomboidSound.bank#' + am['nome'], 'familia': fam, 'grupo': g, 'dur': am['dur'], 'canais': am['canais']}
                ja.add(nome.lower())
                novos += 1
            if listar:
                print('  %-58s %2d variações' % (g, len(itens)))
        total_b += b_fam
        print('%-8s -> %-18s %3d grupos, %4d amostras no jogo; %4d %s (%.1f MB), %d já no projeto%s' % (
            fam, pasta, len(grupos), sum(len(v) for v in grupos.values()), n_fam, 'entrariam' if listar else 'novos', b_fam / 1e6, pulados,
            ', %d em 5.1 fora' % canais6 if canais6 else ''), flush=True)

    if soltos:
        rxs = [re.compile(x, re.I) for x in soltos]
        raiz = os.path.join(media, 'sound')
        for d, _, fs in os.walk(raiz):
            if os.path.basename(d) == 'banks':
                continue
            for f in sorted(fs):
                nome, ext = os.path.splitext(f)
                if ext.lower() not in ('.wav', '.ogg') or not any(r.search(nome) for r in rxs) or nome.lower() in ja:
                    continue
                rel = '%s/%s' % (pasta_livre, f)
                print('  solto: sound/%s -> assets/sfx/%s' % (os.path.relpath(os.path.join(d, f), raiz).replace(os.sep, '/'), rel))
                if listar:
                    continue
                os.makedirs(os.path.join(SFX, pasta_livre), exist_ok=True)
                shutil.copyfile(os.path.join(d, f), os.path.join(SFX, rel))
                lote[rel] = {'origem': 'sound/' + os.path.relpath(os.path.join(d, f), raiz).replace(os.sep, '/'), 'familia': 'solto', 'grupo': grupo(nome)}
                ja.add(nome.lower())
                novos += 1

    if listar:
        print('total que entraria: %.1f MB' % (total_b / 1e6))
        return
    if novos:
        with open(arq_lote + '.tmp', 'w', encoding='utf-8', newline='\n') as fh:
            json.dump(dict(sorted(lote.items())), fh, ensure_ascii=False, indent=1)
            fh.write('\n')
        os.replace(arq_lote + '.tmp', arq_lote)
    print('%d som(ns) novo(s) em assets/sfx' % novos)


if __name__ == '__main__':
    main()
