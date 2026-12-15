#!/usr/bin/env python3
"""add_clips_lote.py — animações ORIGINAIS do jogo (media/anims_X) em LOTES por família, fora do models.js (frente "clipes" de
catalogo/frentes-faltantes.md): assets/pz/clips/<lote>.js ({clips: {...}}) + clips/_index.js ({clipe: [lote, quadros, arquivo do jogo]}).
O motor carrega o lote só quando o clipe é pedido (PZ.addClips). Clipe que já está no models.js (lista.json "clips") fica onde está.
Nome do clipe = z_/s_ + nome do arquivo do jogo em minúsculas, sem o prefixo (Zombie_CrawlLunge01.x -> z_crawllunge01;
Bob_IdleToRun.x -> s_idletorun). Subpasta entra no nome (Bob/DraggingBwd/OnBack/HeadEnd/Bob_IdleDragged.x ->
s_draggingbwd_onback_headend_idledragged); Kate/Kate_Walk.x -> s_kate_walk.
Família = 1ª regex de GRUPOS que casa com o caminho sem prefixo nem extensão. Lote que passaria de LIMITE (~3 MB) continua
no seguinte (s_andar, s_andar2, ...); clipe já extraído nunca muda de lote.
Uso (de projeto/): python -X utf8 pipeline/pz/add_clips_lote.py "<...>/ProjectZomboid/media" zumbi|sobrevivente [--so clipe ...] [--refazer] [--listar]"""
import os, re, sys, json, glob
sys.path.insert(0, os.path.dirname(__file__)); from add_clips import clip
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', '..', 'assets', 'pz', 'clips')
LIMITE = 3_000_000   # bytes por lote (.js)
ARMA = r'(_?(Bat|Chainsaw|Ch[Ss]aw|Handgun|Hgun|Rifle|Shotgun|Sgun|2H_?[Hh]eavy|2h_?Heavy|Bag|Umbrella|Umberella|1Hand|1H|Spear))?'
# grupo -> ([(pasta em anims_X, prefixo no arquivo, prefixo do clipe)], [(lote, regex no caminho sem prefixo/extensão)]; o 1º que casa vale)
GRUPOS = {
    'zumbi': ([('Zombie', 'Zombie_', 'z_')], [
        ('z_rastejar', r'Crawl'), ('z_tiro', r'Shot'), ('z_obstaculo', r'Door|Fence|Climb|LowWall|Thump'), ('z_comer', r'Eating'),
        ('z_levantar', r'GetUp|OnKnees|AgainstWall|Floor|FaceDown|OnBack|OnFront'), ('z_golpe', r'HitDeath|HitReact|HeadReact|Death|Shove|Pushed|Stagger|Knock|Fall'),
        ('z_mover', r'')]),
    # Bob = corpo do sobrevivente (as subpastas de Bob entram pela busca recursiva); Kate = os poucos clipes próprios da mulher
    'sobrevivente': ([('Bob', 'Bob_', 's_'), ('Kate', 'Kate_', 's_kate_')], [
        ('s_kate', r'^Kate/'),
        ('s_arrastar', r'^DraggingBwd/|^Cont_Drag|^Body_Thrown|^Deadbody|^Smother'),            # arrastar, deitar, jogar corpo; sufocar
        ('s_pesca', r'Fishing'),
        ('s_mordida', r'^Bite|BiteLowReact'),
        ('s_exercicio', r'Barbell|BicepCurl|DumbbellPress|^Burpees|^Squat|^PushUp_|^SitUp_'),
        ('s_furtivo_gesto', r'^Stealth'),
        ('s_furtivo', r'Sneak'),
        ('s_mancar', r'Limp'),
        ('s_obstaculo', r'^Va(u|lu)lt|^Climb|^Ladder|^Window|^Crowbar|^PickLock'),              # pular cerca, janela, escada, pé de cabra
        ('s_queda', r'^Fall|^Scramble|^GetUp_|IntoWall|Barge|Bump[LR]$|Trees|Stumble|^Stagger|^PushBranch|^Crawl'),   # queda, chão, rastejar, tropeço, trombada
        ('s_golpe', r'^Hit|HitReact|EndDeath|^Suicide'),                                          # levar golpe, morrer
        ('s_sentado', r'^Sit|^Sat|^Seated|_Sat_|_Sat$|ToSitIdle|SeatedExt|SittingEating|Driving|Passenger|^Get(In|Out)Bed|^Asleep|^Awake'),
        ('s_gestos', r'^Emote|^Signal'),
        ('s_animais', r'^Pet|^Milking|Shearing|_Lure'),
        ('s_andar_re', r'^WalkBwd'),
        ('s_andar', r'^Walk|^Strafe|^Turn\d|^IdleToWalk'),
        ('s_correr', r'^Run|^Sprint|^IdleToRun|^IdleToSprint|^SpearCharge'),
        ('s_corpo_a_corpo', r'^Shove|^AimShove|PistolWhip|RifleButt|^AttackFloor'),             # empurrão, coronhada, golpe no chão
        ('s_parado', r'^Idle\d?(H_Heavy|Hand|Bat|Chainsaw|Handgun|Rifle)?Ext\d|^Idle_?(Bag|Umbrella|FlashLight|AngleTorch|PlasticBag|FloorOnFront|Chainsaw|Chainsaw_Start|Rifle)$|^Idle_HeavyBreathing|^TPose|^Mannequin|^LookDown'),
        ('s_arma_fogo', r'Handgun|Hgun|Rifle|Shotgun|^Reload|_Rack|AimRack|BoltRack|Holster|LoadMagazine|Ammo'),
        ('s_corpo_a_corpo', r'^Attack'),
        ('s_mira', r'Aim'),                                                                       # guarda e mira com arma branca
        ('s_comer', r'Eating|Drink|Fill_|Pour_|Open(Can|BeerBottle|PopCan|Champagne)|UnscrewCork|TakePills|Smoke'),
        ('s_trabalho', r'')]),                                                                    # ofícios, limpeza, horta, curativo, mochila
}


def load(p):
    if not os.path.exists(p): return {}
    s = open(p, encoding='utf8').read(); return json.loads(s[s.index('{'):s.rindex('}') + 1])
def save(p, d): open(p, 'w', encoding='utf8', newline='\n').write('export default ' + json.dumps(d, separators=(',', ':')) + ';\n')
def gravar(lote, cs):   # junta os clipes novos ao lote que já está no disco
    p = os.path.join(OUT, lote + '.js'); d = load(p); d.setdefault('clips', {}).update(cs); d['clips'] = dict(sorted(d['clips'].items())); save(p, d)


def ja_no_models(media, L):
    """Arquivos do jogo já extraídos para o models.js (lista.json "clips"), pelo nome do arquivo; busca com * é resolvida como no add_clips.py."""
    ja = set()
    for v in L.get('clips', {}).values():
        if not isinstance(v, str): continue
        if '*' in v:
            ach = sorted(glob.glob(os.path.join(media, 'anims_X', v if '/' in v else 'Zombie/' + v)), key=lambda a: ('miss' in a.lower(), len(a), a))
            if ach: ja.add(os.path.basename(ach[0]).lower())
        else: ja.add(os.path.basename(v).lower())
    return ja


def arquivos(media, fontes, lotes, ja, usados=()):
    """[(clipe, família, arquivo relativo a anims_X)] de todas as fontes do grupo, em ordem; subpastas incluídas."""
    out = []
    for pasta, pre_arq, pre in fontes:
        base = os.path.join(media, 'anims_X', pasta)
        for raiz, dirs, fs in os.walk(base):
            dirs.sort(); sub = os.path.relpath(raiz, base).replace(os.sep, '/'); sub = '' if sub == '.' else sub + '/'
            for f in sorted(fs):
                if not f.lower().endswith('.x') or f.lower() in ja: continue
                curto = (f[len(pre_arq):] if f.startswith(pre_arq) else f)[:-2]
                nome = pre + re.sub(r'[^a-z0-9_]', '', (sub.replace('/', '_') + curto).lower())
                if nome in L.get('clips', {}): nome += '_jogo'   # mesmo nome de um clipe do models.js (z_death): o do lote ganha _jogo
                if nome in usados: nome += '_2'   # o models.js já usa esse nome para OUTRO arquivo (s_turn180l = Bob_IdleTurn180L.x)
                chave = (pasta + '/' if len(fontes) > 1 and pasta != fontes[0][0] else '') + sub + curto
                out.append((nome, next(l for l, rx in lotes if re.search(rx, chave)), pasta + '/' + sub + f))
    return out


if __name__ == '__main__':
    a = sys.argv[1:]; media, grupo = a[0], a[1]; fontes, lotes = GRUPOS[grupo]
    so = a[a.index('--so') + 1:] if '--so' in a else None; refazer = '--refazer' in a
    L = json.load(open(os.path.join(HERE, 'lista.json'), encoding='utf8'))
    os.makedirs(OUT, exist_ok=True); IDX = load(os.path.join(OUT, '_index.js')); novos = 0; vistos = {}
    tam = {f[:-3]: os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT) if f.endswith('.js') and f != '_index.js'}
    parte = lambda fam, n: fam if n == 1 else fam + str(n)
    todos = arquivos(media, fontes, lotes, ja_no_models(media, L), L.get('clips', {}))
    for fam in dict.fromkeys(l for l, _ in lotes):
        n = 1
        while parte(fam, n + 1) in tam: n += 1          # continua no último lote da família
        mud = {}; ant = None
        for nome, f2, arq in todos:
            if f2 != fam or (so is not None and nome not in so): continue
            if nome in vistos: print('ERRO nome repetido', nome, arq, vistos[nome]); continue
            vistos[nome] = arq
            if '--listar' in a: print(f'{nome:46s} {IDX[nome][0] if nome in IDX else fam:18s} {arq}' + ('  (feito)' if nome in IDX else '')); continue
            if nome in IDX and not refazer and so is None: continue
            try: c = clip(os.path.join(media, 'anims_X', arq))
            except Exception as e: print('ERRO', arq, e); continue
            if not c['b']: print('vazio', arq); continue
            if nome in IDX: lote = IDX[nome][0]
            else:
                t = len(json.dumps(c, separators=(',', ':'))) + len(nome) + 4
                if tam.get(parte(fam, n), 0) and tam.get(parte(fam, n), 0) + t > LIMITE: n += 1
                lote = parte(fam, n); tam[lote] = tam.get(lote, 0) + t
            mud.setdefault(lote, {})[nome] = c; IDX[nome] = [lote, c['n'], arq]; novos += 1; print(f"clip {nome:46s} {c['n']:4d} quadros  {lote}", flush=True)
            if ant not in (None, lote) and ant in mud: gravar(ant, mud.pop(ant))   # lote fechado: grava e solta a memória
            ant = lote
        for l, cs in mud.items(): gravar(l, cs)
        if mud: save(os.path.join(OUT, '_index.js'), dict(sorted(IDX.items())))
    if novos: save(os.path.join(OUT, '_index.js'), dict(sorted(IDX.items())))
    print('novos:', novos, '| no índice:', len(IDX))
