#!/usr/bin/env python3
"""cenarios_sandbox.py — monta os lugares prontos do canal no formato da Sandbox (assets/sandbox/<lugar>.cena.json).

Uso (de projeto/):  python pipeline/cenarios_sandbox.py [lugar ...]      (sem nome = todos)

15/12 (Jose, revisão do catálogo: "recrie TODO o cenário, compatível com o Sandbox 3D, mapa vivo, profissional e imersivo"): cada lugar
é uma cena editável objeto por objeto na Sandbox da Central e montada no vídeo pelo mesmo montarSandbox (cena.js). Só item do catálogo.
Um lugar por arquivo em pipeline/lugares/<nome>.py: monta(c) desenha com as funções da classe Cena. Aqui fica a régua:
 - f='S'|'E'|'N'|'W' é para onde a FRENTE do móvel olha (o desenho certo sai da definição do jogo, moveis.js); móvel na parede norte olha S;
 - peça fora do mapa, item inexistente, lado que o jogo não desenha ou móvel em cima de móvel PARA a geração com erro;
 - o sorteio tem semente: rodar de novo dá o mesmo arquivo. Mudou o mapa na Sandbox e exportou? Edite o .cena.json e não rode mais este aqui.
"""
import collections, glob, importlib.util, json, math, os, random, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.dirname(AQUI)
LADOS = ['S', 'E', 'N', 'W']


def carregar():
    cat = {i['id']: i for i in json.load(open(os.path.join(PROJ, 'catalogo', 'catalogo.json'), encoding='utf-8'))['itens']}
    mov = {}
    for l in open(os.path.join(PROJ, 'assets', 'tiles', 'moveis.js'), encoding='utf-8'):
        m = re.match(r'"(\w+)":(\{.*\}),?$', l.strip())
        if m:
            mov[m.group(1)] = json.loads(m.group(2))['d']
    g = open(os.path.join(PROJ, 'assets', 'tiles', 'giros.js'), encoding='utf-8').read()
    giros = json.loads(re.search(r'export default (\{.*\})', g, re.S).group(1))
    pal = open(os.path.join(PROJ, 'assets', 'tiles', 'paletas.js'), encoding='utf-8').read()
    pal = json.loads(pal[pal.index('{'):pal.rindex('}') + 1])
    return cat, mov, giros, pal


CAT, MOV, GIROS, PAL = carregar()


_v = open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'tiles', 'vegetacao.js'), encoding='utf-8').read()
VEG = json.loads(_v[_v.index('{'):_v.rindex('}') + 1])   # desenhos por cultura e por grupo: o objeto guarda o nome do sprite (cena.js spriteVegetal)

# malhas que nascem em pé: deitam 90° e sobem o próprio raio (senão afundam no tampo)
# a origem da malha fica na ponta: recua metade do comprimento para o x, z ser o meio. {item: (raio, meio comprimento)}
DEITA = {'dumbbell': (.2, .45), 'baseballbat_nails': (.2, .93), 'fryingpan': (.05, .52)}   # medidas da malha na cena


class Cena:
    def __init__(s, nome, nicho, w, d, hora=13, camera=None):
        s.nome, s.nicho, s.w, s.d, s.hora, s.camera = nome, nicho, w, d, hora, camera
        s.pisos, s.paredes, s.objetos, s.erros = {}, {}, [], []
        s.ocupado = {}      # ladrilho -> item (móvel, árvore, carro)
        s.R = random.Random(nome)

    # ---------- chão ----------
    def piso(s, tex, x0, z0, x1=None, z1=None, andar=0):
        if tex not in PAL['pisos']:
            s.erros.append('piso ' + tex)
        for x in range(max(0, x0), min(s.w - 1, x0 if x1 is None else x1) + 1):
            for z in range(max(0, z0), min(s.d - 1, z0 if z1 is None else z1) + 1):
                s.pisos[andar, x, z] = tex

    def mancha(s, tex, cx, cz, rx, rz, semente=0, so=None, irregular=.35):
        """Mancha de borda irregular (terra pisada, capim seco, margem): nunca um retângulo no meio do campo."""
        f = [(s.R.uniform(0, 6.3), k) for k in (2, 3, 5)]
        for x in range(s.w):
            for z in range(s.d):
                a = math.atan2((z + .5 - cz) / rz, (x + .5 - cx) / rx)
                r = math.hypot((x + .5 - cx) / rx, (z + .5 - cz) / rz)
                if r < 1 + irregular * sum(math.sin(k * a + p) for p, k in f) / 3 and (so is None or s.pisos.get((0, x, z)) in so):
                    s.pisos[0, x, z] = tex

    def caminho(s, tex, pontos, larg=1.2, so=None):
        for (xa, za), (xb, zb) in zip(pontos, pontos[1:]):
            n = int(math.hypot(xb - xa, zb - za) * 3) + 1
            for k in range(n + 1):
                px, pz = xa + (xb - xa) * k / n, za + (zb - za) * k / n
                for x in range(int(px - larg - 1), int(px + larg + 2)):
                    for z in range(int(pz - larg - 1), int(pz + larg + 2)):
                        if 0 <= x < s.w and 0 <= z < s.d and math.hypot(x + .5 - px, z + .5 - pz) <= larg and (so is None or s.pisos.get((0, x, z)) in so):
                            s.pisos[0, x, z] = tex

    def tex(s, x, z):
        return s.pisos.get((0, int(x), int(z)))

    # ---------- parede e cerca ----------
    def parede(s, tex, x0, z0, x1, z1, corte=False, andar=0):
        """Linha de vértice a vértice: (x0, z0) -> (x1, z1), reta."""
        if tex not in PAL['paredes']:
            s.erros.append('parede ' + tex)
        pts = [(x, z0, 'n') for x in range(min(x0, x1), max(x0, x1))] if z0 == z1 else [(x0, z, 'o') for z in range(min(z0, z1), max(z0, z1))]
        for x, z, l in pts:
            s.paredes[andar, x, z, l] = {'x': x, 'z': z, 'andar': andar, 'lado': l, 'tex': tex, **({'corte': True} if corte else {})}

    def divisoria(s, tex, x0, z0, x1, z1):
        """Parede interna baixa (corte), como o jogo mostra quando se está dentro: não esconde o cômodo de trás."""
        s.parede(tex, x0, z0, x1, z1, True)

    def abrir(s, x, z, lado, tipo):
        p = s.paredes.get((0, x, z, lado))
        if not p:
            s.erros.append(f'abertura sem parede {x},{z},{lado}')
        elif tipo == 'vao':
            del s.paredes[0, x, z, lado]
        else:
            p['abertura'] = tipo

    def casa(s, x0, z0, x1, z1, fora, dentro, chao, teto=None):
        """Casa nos ladrilhos x0..x1, z0..z1. Fundo (N e O) inteiro com o acabamento de dentro; frente (S e L) cortada como no jogo. teto = piso do
        andar de cima: casa fechada, vista de fora (todas as paredes inteiras, de fora)."""
        s.piso(chao, x0, z0, x1, z1)
        a, b = (fora, False) if teto else (dentro, True)
        s.parede(a, x0, z0, x1 + 1, z0); s.parede(a, x0, z0, x0, z1 + 1)
        s.parede(fora, x0, z1 + 1, x1 + 1, z1 + 1, b); s.parede(fora, x1 + 1, z0, x1 + 1, z1 + 1, b)
        if teto:
            s.piso(teto, x0, z0, x1, z1, 1)

    def cercado(s, tex, x0, z0, x1, z1, vao=()):
        """Cerca em volta dos ladrilhos x0..x1, z0..z1; vao = [(x, z, lado)] que ficam abertos (portão)."""
        for q in ((x0, z0, x1 + 1, z0), (x0, z1 + 1, x1 + 1, z1 + 1), (x0, z0, x0, z1 + 1), (x1 + 1, z0, x1 + 1, z1 + 1)):
            s.parede(tex, *q)
        for x, z, l in vao:
            s.paredes.pop((0, x, z, l), None)

    # ---------- objetos ----------
    def _add(s, item, x, z, **k):
        if item not in CAT and not k.pop('novo', False):
            s.erros.append('fora do catálogo: ' + item); return
        if not CAT[item].get('cena'):
            s.erros.append('não se coloca em cena: ' + item); return
        o = {'uid': 'l%d' % len(s.objetos), 'item': item, 'categoria': item.split('.')[0], 'x': round(x, 3), 'z': round(z, 3), 'andar': k.pop('andar', 0),
             'rot': k.pop('rot', 0), 'w': k.pop('w', 1), 'd': k.pop('d', 1)}
        o.update({a: b for a, b in k.items() if b is not None})
        w, d = (o['d'], o['w']) if o['rot'] % 2 else (o['w'], o['d'])
        if x < -.5 or z < -.5 or x + w - .5 > s.w or z + d - .5 > s.d:
            s.erros.append(f'{item} fora do mapa ({x},{z})')
        s.objetos.append(o)

    def _ocupa(s, item, cel, livre=False):
        for q in cel:
            if q in s.ocupado and not livre:
                s.erros.append(f'{item} em cima de {s.ocupado[q]} em {q}')
            s.ocupado.setdefault(q, item)

    def movel(s, spr, x, z, f=None, y=None, livre=False, andar=0):
        """Móvel do jogo com a frente para f. livre = pode dividir o ladrilho (quadro, armário de parede, objeto em cima de outro)."""
        item = 'movel.' + spr
        c = (CAT.get(item) or {}).get('cena') or {}
        if not c:
            s.erros.append('móvel não existe: ' + spr); return
        if c.get('partes'):
            base, f = c['base'], f or c['base']
            if f not in c['partes']:
                s.erros.append(f'{spr}: o jogo não desenha o lado {f} (tem {"".join(c["partes"])})'); return
            rot = (LADOS.index(base) - LADOS.index(f)) % 4 if base in LADOS else 0
            b, cel = c['partes'][base], [(x + p[1], z + p[2]) for p in c['partes'][f]]
            w, d = max(p[1] for p in b) + 1, max(p[2] for p in b) + 1
        else:
            l = GIROS.get(spr) or [MOV.get(spr, {}).get(k) if isinstance(MOV.get(spr, {}).get(k), str) else None for k in LADOS]
            base = l.index(spr) if spr in l else None
            rot = 0
            if f and base is not None:
                if not l[LADOS.index(f)]:
                    s.erros.append(f'{spr}: o jogo não desenha o lado {f} (tem {"".join(k for k, v in zip(LADOS, l) if v)})'); return
                rot = (base - LADOS.index(f)) % 4
            w = d = 1; cel = [(x, z)]
        if not (livre or y or andar):
            s._ocupa(spr, [(int(a), int(b)) for a, b in cel])
        s._add(item, x, z, rot=rot, w=w, d=d, y=y, andar=andar)

    def obj(s, item, x, z, gira=0, y=None, deita=None, **k):
        """Objeto solto (malha do jogo): x, z com fração; gira em graus; y = altura do tampo onde está."""
        if item in DEITA and deita is None:
            raio, meio = DEITA[item]
            deita, y = 90, round((y or 0) + raio, 3)
            x, z = round(x - math.sin(math.radians(gira)) * meio, 3), round(z - math.cos(math.radians(gira)) * meio, 3)
        item = item if '.' in item else 'objeto.' + item
        s._add(item, x, z, y=y, giro=[deita or 0, gira, 0] if gira or deita else None, **k)

    def peca(s, nome, x, z, v=None, rot=0, w=1, d=1, cel=None):
        """Peça de código (galinheiro, hidrante, cocho cheio, porteira): ocupa o ladrilho."""
        if nome not in ('faixa_rua', 'bueiro', 'porteira_ferro'):
            ww, dd = (d, w) if rot % 2 else (w, d)
            s._ocupa(nome, [(int(x) + a, int(z) + b) for a in range(ww) for b in range(dd)])
        if nome == 'faixa_rua':   # 17/12: 1 item por pintura (faixa_rua_1..7)
            nome, v = 'faixa_rua_%d' % ((v or 0) % 7 + 1), None
        s._add('objeto.' + nome, x, z, anim=None if v is None else str(v), rot=rot, w=w, d=d)

    def carro(s, tipo, x, z, rot=0, cor=None, gira=0, **k):
        w, d = (2, 5) if rot % 2 == 0 else (5, 2)
        s._ocupa(tipo, [(int(x) + a, int(z) + b) for a in range(w) for b in range(d)], livre=True)
        s._add('veiculo.car_' + tipo, x, z, rot=rot, w=2, d=5, cor=cor, giro=[0, gira, 0] if gira else None, **k)

    def bicho(s, nome, x, z, gira=0, anim=None):
        s._add('animal.' + nome, x, z, giro=[0, gira, 0] if gira else None, anim='animacao.' + anim if anim else None)

    def arvore(s, esp, x, z, tam=None):
        s.ocupado.setdefault((int(x), int(z)), esp)
        s._add('vegetacao.arvore_%s_%s' % (esp, tam or ('xl' if esp in ('redmaple', 'americanholly') else 'normal')), x, z)   # 17/12: 1 item por tamanho

    def veg(s, grupo, n, x, z):
        l = VEG['grupos'][grupo]['sprites']
        s._add('vegetacao.' + re.sub(r'\W', '_', l[n % len(l)][0]), x, z)   # 17/12: 1 item por desenho (vegetacao.js idDesenho)

    def planta(s, cultura, x, z, estagio=None):
        s.ocupado.setdefault((x, z), cultura)
        e = VEG['plantio'][cultura]['estados']['saudavel']   # sem estágio = maduro, antes de dar semente
        s._add('vegetacao.plantio_%s_%d' % (cultura, min(len(e) - 1, len(e) - 3 if estagio is None else estagio) + 1), x, z)   # 17/12: 1 item por estágio (saudável)

    # ---------- espalhar (sem repetir desenho vizinho, sem cair em cima de nada) ----------
    def espalha(s, n, dist, onde, usa, em=('grama', 'grama_seca'), ocupa=False, tenta=60):
        """n pontos a pelo menos dist um do outro, em ladrilho livre de piso `em`, dentro de onde(x, z); usa(x, z, k) coloca a peça k."""
        pts = []
        for _ in range(n * tenta):
            if len(pts) >= n:
                break
            x, z = s.R.uniform(0, s.w - 1), s.R.uniform(0, s.d - 1)
            q = (int(x + .5), int(z + .5))
            if q in s.ocupado or s.pisos.get((0,) + q) not in em or not onde(x, z) or any(math.hypot(x - a, z - b) < dist for a, b in pts):
                continue
            if any((0, q[0] + a, q[1] + b, l) in s.paredes for a, b, l in ((0, 0, 'n'), (0, 0, 'o'), (1, 0, 'o'), (0, 1, 'n'))) and ocupa:
                continue
            pts.append((x, z)); usa(round(x, 2), round(z, 2), len(pts) - 1)
            if ocupa:
                s.ocupado[q] = 'mato'

    def sorteia(s, l):
        """Próximo da lista embaralhada: usa todos antes de repetir."""
        k = '_s' + repr(l)
        f = s.__dict__.setdefault(k, [])
        if not f:
            f += list(l); s.R.shuffle(f)
        return f.pop()

    MATA = ['dogwood', 'carolinasilverbell', 'easternredbud', 'virginiapine', 'cockspurhawthorn', 'americanlinden', 'yellowwood', 'riverbirch', 'canadianhemlock']
    ARB = [67, 68, 71, 72, 73, 75, 76, 77, 78, 98, 99, 100, 101, 103, 104, 107, 108, 109, 110]
    FLOR = [24, 26, 28, 30, 31, 40, 42, 44, 45, 46, 56, 58, 59, 60, 62]
    RASTEIRA = [0, 1, 2, 5, 7, 16, 17, 20, 21, 23, 32, 33, 35, 37, 38, 39, 49, 51, 53]
    CAPIM = [5, 6, 7, 32, 33, 34, 38, 39]
    PEDRA = [23, 24, 25, 43]
    GALHO = [8, 11, 14, 15, 44, 45]
    SAMAMBAIA = [48, 49, 51, 53, 54, 64, 65, 66, 69, 70, 71]

    # a maior (xl) só no fundo do mapa: na frente ela tapa o que está atrás
    def bosque(s, n, dist, onde, tam=('jumbo', 'xl', 'jumbo', 'xl', None), em=('grama', 'grama_seca')):
        s.espalha(n, dist, onde, lambda x, z, k: s.arvore(s.sorteia(s.MATA), int(x + .5), int(z + .5), (lambda t: 'jumbo' if t == 'xl' and x + z > .42 * (s.w + s.d) else t)(s.sorteia(tam))), em, True)

    def mato(s, n, onde, dist=1.3, em=('grama', 'grama_seca'), mix='aaffrrcpg'):
        tab = {'a': ('f_bushes_1', s.ARB), 'f': ('d_plants_1', s.FLOR), 'r': ('d_plants_1', s.RASTEIRA), 'c': ('d_generic_1', s.CAPIM), 'p': ('d_generic_1', s.PEDRA),
               'g': ('d_generic_1', s.GALHO), 's': ('d_generic_1', s.SAMAMBAIA), 'l': ('d_floorleaves_1', list(range(12)))}

        def usa(x, z, k):
            g, l = tab[s.sorteia(mix)]
            s.veg(g, s.sorteia(l), x, z)
        s.espalha(n, dist, onde, usa, em)

    # ---------- sair ----------
    def salva(s, fn):
        if s.erros:
            print('\n'.join(f'ERRO {fn}: {e}' for e in dict.fromkeys(s.erros)))
            return False
        ch = {'versao': 1, 'nome': s.nome, 'nicho': s.nicho, 'largura': s.w, 'profundidade': s.d, 'andares': max([k[0] for k in s.pisos]) + 1, 'hora': s.hora,
              'luz': 'noite' if s.hora < 6 or s.hora > 19.5 else 'entardecer' if s.hora > 17 else 'dia', 'rumo': 0, 'encaixe': True, 'tamanhoReal': True}
        lin = lambda l: '[\n' + ',\n'.join('  ' + json.dumps(x, ensure_ascii=False, separators=(',', ':')) for x in l) + '\n ]'
        pis = [{'x': x, 'z': z, 'andar': a, 'tex': t} for (a, x, z), t in sorted(s.pisos.items())]
        txt = '{\n' + ''.join(' %s: %s,\n' % (json.dumps(k), json.dumps(v, ensure_ascii=False)) for k, v in ch.items()) + \
            ' "pisos": %s,\n "paredes": %s,\n "objetos": %s,\n "camera": %s\n}\n' % (lin(pis), lin([s.paredes[k] for k in sorted(s.paredes)]), lin(s.objetos), json.dumps(s.camera))
        json.loads(txt)
        open(os.path.join(PROJ, 'assets', 'sandbox', fn + '.cena.json'), 'w', encoding='utf-8', newline='\n').write(txt)
        rep = collections.Counter(o['item'] for o in s.objetos)
        print(f'{fn}: {s.w}x{s.d}, {len(s.objetos)} objetos ({len(rep)} itens diferentes), {len(s.paredes)} paredes/cercas')
        return True


def main():
    ok = True
    for f in sorted(glob.glob(os.path.join(AQUI, 'lugares', '*.py'))):
        fn = os.path.basename(f)[:-3]
        if sys.argv[1:] and fn not in sys.argv[1:]:
            continue
        sp = importlib.util.spec_from_file_location(fn, f); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
        c = Cena(*m.CENA); m.monta(c)
        ok &= c.salva(fn)
    return 0 if ok else 1


if __name__ == '__main__':
    sys.dont_write_bytecode = True
    sys.exit(main())
