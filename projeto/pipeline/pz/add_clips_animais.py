#!/usr/bin/env python3
"""add_clips_animais.py — clipes ORIGINAIS de animal (media/anims_X/<bicho>) que o add_animais.py NÃO traz, em LOTES sob demanda:
assets/pz/clips/a_<pasta>.js ({clips: {...}}) + assets/pz/clips/_index_animais.js ({clipe: [lote, quadros, arquivo do jogo, malha]}).
O assets/animais.js (carregado sempre) não é tocado. Mesma função de clipe do add_animais.py (add_clips.clip: mesma escala, mesmos ossos,
30 fps), então o clipe serve direto em PZ.animalClip depois de PZ.addClips('cow_runtoidle').
O que falta = todo .x da pasta que não está em add_animais.ANIMAIS. Bicho/idade sai do prefixo do arquivo (PREFIXOS, igual ao add_animais:
Chk_Cock_ = rooster_, CowCalf_ = calf_, Deer_ = doe_...). Sufixo no padrão dos que já existem (SUFIXOS: _attack, _hit, _sit2...); sem regra =
resto do nome do arquivo em minúsculas. Pasta DeerDead (cervo já morto, mesmos nomes da Deer): clipe <bicho>dead_<sufixo>; arquivo
byte a byte igual ao da Deer não entra (seria cópia; na B42.20 são os 47). Sheep_RamFleece.x/Sheep_RamSheared.x = ram_fleece/ram_sheared (carneiro)
e CowCalf_Body.x = calf_body: arquivos de malha que trazem um clipe junto. Arquivo sem animação fica de fora e é listado.
Cópia de conteúdo também fica de fora (conferência 15/12): arquivo diferente em bytes mas cujo clipe extraído sai IGUAL a um do mesmo bicho
já no assets/animais.js (na B42.20: Rabbit/Rabbit_Run.x = rabbit_run e Sheep/Sheep_RamFleece.x = ram_walk); se já estava no lote, sai dele.
Uso (de projeto/): python -X utf8 pipeline/pz/add_clips_animais.py "<...>/ProjectZomboid/media" [--listar] [--so clipe ...] [--refazer]"""
import os, re, sys, json
sys.path.insert(0, os.path.dirname(__file__))
from add_clips import clip
from add_animais import ANIMAIS
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', '..', 'assets', 'pz', 'clips'); IDX_ARQ = '_index_animais.js'
# pasta em anims_X -> (lote, [(prefixo do arquivo, prefixo do clipe, malha do catálogo)]); o 1º prefixo que casa vale (o mais longo vem antes)
PASTAS = {
    'Chicken':      ('a_chicken',  [('Chk_Chick_', 'chick', 'A_chick'), ('Chk_Cock_', 'rooster', 'A_rooster'), ('Chk_', 'hen', 'A_hen')]),
    'Cow':          ('a_cow',      [('CowCalf_', 'calf', 'A_calf'), ('Cow_', 'cow', 'A_cow')]),
    'Deer':         ('a_deer',     [('DeerFawn_', 'fawn', 'A_fawn'), ('DeerStag_', 'deer', 'A_deer'), ('Deer_', 'doe', 'A_doe')]),
    'DeerDead':     ('a_deerdead', [('DeerFawn_', 'fawndead', 'A_fawn'), ('DeerStag_', 'deerdead', 'A_deer'), ('Deer_', 'doedead', 'A_doe')]),
    'Sheep':        ('a_sheep',    [('SheepLamb_', 'lamb', 'A_lamb'), ('SheepRam_', 'ram', 'A_ram'), ('Sheep_Ram', 'ram', 'A_ram'), ('Sheep_', 'sheep', 'A_sheep')]),
    'Pig':          ('a_pig',      [('FarmPig_', 'pig', 'A_pig'), ('Piglet_', 'piglet', 'A_piglet')]),
    'Rabbit':       ('a_rabbit',   [('RabKitten_', 'kitten', 'A_kitten'), ('Rab_', 'rabbit', 'A_rabbit'), ('Rabbit_', 'rabbit', 'A_rabbit')]),
    'Raccoon':      ('a_raccoon',  [('Rac_', 'raccoon', 'A_raccoon')]),
    'Rat':          ('a_rat',      [('Rat_', 'rat', 'A_rat')]),
    'Mouse':        ('a_mouse',    [('Mouse_', 'mouse', 'A_mouse')]),
    'Turkey':       ('a_turkey',   [('Turk_', 'turkey', 'A_turkey')]),
    'Turkey_Poult': ('a_poult',    [('TurkPoult_', 'poult', 'A_poult')]),
}
# resto do nome do arquivo -> sufixo do clipe, no padrão do add_animais.py (1ª regra que casa)
SUFIXOS = [
    (r'^Attack_.*$', 'attack'), (r'^HitReaction$', 'hit'), (r'^Dead$', 'dead'), (r'^Death$', 'death'),
    (r'^Idle$', 'idle0'), (r'^Idle01$', 'idle'), (r'^Idle0(\d)$', r'idle\1'),
    (r'^(Idle)?Eating(01)?$', 'eat'), (r'^(Idle)?Eating02$', 'eat2'), (r'^IdleFeeding$', 'feed'), (r'^(IdlePetting|PettingIdle)$', 'pet'),
    (r'^Sit_?Idle01$', 'sit'), (r'^Sit_?Idle0(\d)$', r'sit\1'), (r'^Sit_In$', 'sitin'), (r'^Sit_Out$', 'sitout'),
    (r'^SatIdle01$', 'sat'), (r'^SatIdle0(\d)$', r'sat\1'),
    (r'^IdleToSitting$', 'sitin'), (r'^SittingIdle$', 'sit'), (r'^SittingToStanding$', 'sitout'), (r'^SittingToDeath$', 'sitdeath'),
    (r'^AlertLookFwd$', 'alert'), (r'^AlertLookLeft$', 'alertl'), (r'^AlertLookRight$', 'alertr'),
    (r'^OnHook$', 'onhook'), (r'^RunToIdle$', 'runtoidle'), (r'^WalkToIdle$', 'walktoidle'), (r'^WalkLimp$', 'walklimp'),
    (r'^RunFast$', 'runfast'), (r'^Run$', 'run'), (r'^Walk$', 'walk'), (r'^JumpSkip$', 'jump'),
]
JA = {a.lower(): k for _m, (_f, cs) in ANIMAIS.items() for k, a in cs.items()}   # 'cow/cow_walk.x' -> 'cow_walk' (já no animais.js)
NOMES_JA = set(JA.values())
_ANI = {}


def copia_de(c, pre):
    """nome do clipe do mesmo bicho (prefixo pre_) no assets/animais.js com o MESMO conteúdo de c, ou None."""
    if not _ANI: _ANI.update(load(os.path.join(HERE, '..', '..', 'assets', 'animais.js')).get('clips', {}))
    return next((k for k, v in _ANI.items() if k.startswith(pre + '_') and v == c), None)


def sufixo(resto):
    for rx, s in SUFIXOS:
        if re.match(rx, resto): return re.sub(rx, s, resto)
    return re.sub(r'[^a-z0-9]', '', resto.lower())


def faltantes(media):
    """[(clipe, lote, 'Pasta/Arquivo.x', malha)] de tudo que o add_animais.py não traz + [(arquivo, motivo)] do que fica de fora."""
    out, fora, usados = [], [], set(NOMES_JA)
    for pasta, (lote, pres) in PASTAS.items():
        base = os.path.join(media, 'anims_X', pasta)
        for f in sorted(os.listdir(base)):
            rel = pasta + '/' + f
            if not f.lower().endswith('.x') or rel.lower() in JA: continue
            hit = next(((p, c, m) for p, c, m in pres if f.startswith(p)), None)
            if not hit: fora.append((rel, 'prefixo desconhecido')); continue
            if pasta == 'DeerDead':
                g = os.path.join(media, 'anims_X', 'Deer', f)
                if os.path.exists(g) and open(g, 'rb').read() == open(os.path.join(base, f), 'rb').read(): fora.append((rel, 'igual byte a byte a Deer/' + f)); continue
            nome = hit[1] + '_' + sufixo(f[len(hit[0]):-2])
            if nome in usados:   # nome já usado por outro arquivo (Rabbit_Run x Rab_Run): cópia fica de fora; diferente entra com o nome do arquivo
                dono = next((a for a, k in JA.items() if k == nome), None); g = dono and os.path.join(media, 'anims_X', dono)
                if g and os.path.exists(g) and open(g, 'rb').read() == open(os.path.join(base, f), 'rb').read(): fora.append((rel, 'igual byte a byte a ' + dono)); continue
                nome = hit[1] + '_' + re.sub(r'[^a-z0-9]', '', f[:-2].lower())
            usados.add(nome); out.append((nome, lote, rel, hit[2]))
    return out, fora


def load(p):
    if not os.path.exists(p): return {}
    s = open(p, encoding='utf8').read(); return json.loads(s[s.index('{'):s.rindex('}') + 1])
def save(p, d): open(p, 'w', encoding='utf8', newline='\n').write('export default ' + json.dumps(d, separators=(',', ':')) + ';\n')


if __name__ == '__main__':
    a = sys.argv[1:]; media = a[0].rstrip('/' + chr(92)); so = a[a.index('--so') + 1:] if '--so' in a else None; refazer = '--refazer' in a
    os.makedirs(OUT, exist_ok=True); IDX = load(os.path.join(OUT, IDX_ARQ)); mud = {}; tirar = {}; n_idx = len(IDX)
    lista, fora = faltantes(media)
    for nome, lote, rel, malha in lista:
        if so is not None and nome not in so: continue
        try: c = clip(os.path.join(media, 'anims_X', rel))
        except Exception as e: fora.append((rel, 'erro ao ler: %s' % e)); continue
        if not c['b']: fora.append((rel, 'sem animação (malha solta na pasta de animações)')); continue
        c = json.loads(json.dumps(c)); igual = copia_de(c, nome.split('_')[0])
        if igual:
            fora.append((rel, 'clipe igual ao ' + igual + ' do assets/animais.js (cópia de conteúdo)'))
            if nome in IDX and '--listar' not in a: tirar.setdefault(IDX.pop(nome)[0], []).append(nome)
            continue
        if '--listar' in a: print(f'{nome:26s} {lote:11s} {malha:10s} {rel}' + ('  (feito)' if nome in IDX else '')); continue
        if nome in IDX and not refazer and so is None: continue
        mud.setdefault(lote, {})[nome] = c; IDX[nome] = [lote, c['n'], rel, malha]; print(f"clip {nome:26s} {c['n']:4d} quadros  {len(c['b']):3d} ossos  {lote}  {rel}")
    for lote, cs in mud.items():
        p = os.path.join(OUT, lote + '.js'); d = load(p); d.setdefault('clips', {}).update(cs); d['clips'] = dict(sorted(d['clips'].items())); save(p, d)
        print(lote + '.js', os.path.getsize(p) // 1024, 'KB')
    for lote, ns in tirar.items():   # cópia de conteúdo que já estava no lote: sai (lote vazio = arquivo apagado)
        p = os.path.join(OUT, lote + '.js'); d = load(p)
        for n in ns: d.get('clips', {}).pop(n, None)
        if d.get('clips'): save(p, d)
        elif os.path.exists(p): os.remove(p)
        print('tirado de', lote + '.js:', ', '.join(ns))
    if mud or len(IDX) != n_idx: save(os.path.join(OUT, IDX_ARQ), dict(sorted(IDX.items())))
    for rel, motivo in fora: print('FORA', rel, '-', motivo)
    print('arquivos fora do add_animais.py:', len(lista), '| novos:', sum(len(v) for v in mud.values()), '| no índice:', len(IDX), '| fora:', len(fora))
