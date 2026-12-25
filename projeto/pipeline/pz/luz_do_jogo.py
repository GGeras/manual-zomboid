#!/usr/bin/env python3
"""luz_do_jogo.py (Bruno 21/12: "noite do jogo + fonte") — tabela de luz por hora e estação TIRADA DO JOGO, sem cor à mão.

Fontes (B42.22, instalação Steam; a mesma busca de ferramentas/dados_jogo/*.py):
  media/lua/server/Climate/ClimateMain.lua   cores do exterior (r, g, b, força) de amanhecer/dia/entardecer por estação e céu,
                                             noite sem lua / com lua, neblina nova (ColFogNew)
  projectzomboid.jar (lido com ferramentas/dados_jogo/jar.py):
    ClimateManager.updateValues   cor global = amanhecer→dia até meio-dia+2 h, dia→entardecer até o pôr do sol, entardecer→amanhecer
                                  na noite; depois mistura com a cor da noite pela força da noite
    ClimateValues.updateValues    noite = clamp(2 × getTimeLerpHours(hora, pôr, nascer, cosseno)); luz do dia = 1 − noite (céu limpo,
                                  sem vento); dessaturação = (1 − %dia da estação) × 0,4
    ClimateManager.getTimeLerp    triângulo 0 → 1 → 0 entre início e fim (cosseno)
    RenderSettings$PlayerRenderSettings.updateRenderSettings
                                  piso = NightDarkness (Normal 0,15) + 0,075 × lua × noite; ambiente = piso + (1 − piso) × luz do dia;
                                  tom = Lerp(1, cor, força) por canal; dessaturação × luz do dia
    ErosionConfig$Season / ErosionSeason   latitude 38, meio-dia 12,5 h, inclinação 23,44° → nascer/pôr por estação
  media/scripts/generated/items/*.txt      LightDistance (ladrilhos) e LightStrength de cada fonte de luz de item
  media/lua/server/Camping/SCampfireGlobalObject.lua   fogueira: raio 2–10 ladrilhos ao ar livre; cor do fogo IsoFire 0,61/0,175/0 (jar)

Saída: projeto/assets/pz/luz_do_jogo.json  { estacoes: {verao: {nascer, por, meio_dia, horas: [[h, amb, r, g, b, noite, dessat], ...]}},
  noite: {...}, neblina: [r, g, b], fontes: {Item: [raio, força]}, ... }. O motor (cenarios.js luzDoJogo) só interpola esta tabela.
r, g, b = tom do jogo (multiplica o desenho em sRGB, 0..1); amb = ambiente final (piso já somado); noite = força da noite (0..1).
Uso (raiz do repo ou projeto/): python projeto/pipeline/pz/luz_do_jogo.py [<...>/ProjectZomboid/media]
"""
import json, math, os, re, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
SAIDA = os.path.normpath(os.path.join(AQUI, '..', '..', 'assets', 'pz', 'luz_do_jogo.json'))
CAND = [r'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media', r'D:/SteamLibrary/steamapps/common/ProjectZomboid/media']
for L in 'CDEFGH':
    for p in ('SteamLibrary', 'Steam', 'Games/Steam'):
        CAND.append(f'{L}:/{p}/steamapps/common/ProjectZomboid/media')

ESTACOES = {'verao': 0, 'outono': 1, 'inverno': 2, 'primavera': 3}      # SUMMER, FALL, WINTER, SPRING do ClimateMain.lua
DECL = {'verao': 23.44, 'outono': 0.0, 'inverno': -23.44, 'primavera': 0.0}   # ErosionSeason.init: inclinação 23,44
# %dia da estação (ErosionSeason.getCurDayPercent): fração do dia mais longo; a dessaturação do jogo = (1 − %dia) × 0,4
LATITUDE, MEIO_DIA = 38.0, 12.5
PISO_NOITE = {'nenhuma': 0.0, 'clara': 0.07, 'normal': 0.15, 'escura': 0.25}   # SandboxOptions.nightDarkness 1..4 (padrão 3 = 0,15)


def media():
    if len(sys.argv) > 1 and os.path.isdir(sys.argv[1]): return sys.argv[1]
    for c in CAND:
        if os.path.isdir(c): return c
    sys.exit('Pasta media do jogo não encontrada: passe o caminho.')


def nascer_por(est):
    t, d = math.radians(LATITUDE), math.radians(DECL[est])
    h = math.degrees(math.acos(max(-1.0, min(1.0, -math.tan(t) * math.tan(d))))) / 15.0
    return MEIO_DIA - h, MEIO_DIA + h, 2 * h


def ler_clima(med):
    src = open(os.path.join(med, 'lua', 'server', 'Climate', 'ClimateMain.lua'), encoding='utf8', errors='replace').read()
    num = r'([-\d.]+)'
    cores = {}
    for fase in ('Dawn', 'Day', 'Dusk'):
        for m in re.finditer(r'setSeasonColor' + fase + r'\((\w+),(\w+),' + ','.join([num] * 4) + r',(true|false)\)', src.replace(' ', '')):
            ceu, est, r, g, b, a, ext = m.groups()
            if ext != 'true': continue
            cores.setdefault(fase, {}).setdefault(est, {})[ceu] = [float(r), float(g), float(b), float(a)]
    def bloco(nome):
        m = re.search(nome + r'\(\);\s*c:setExterior\(' + ','.join([num] * 4) + r'\)', src.replace(' ', ''))
        return [float(x) for x in m.groups()] if m else None
    return cores, {'sem_lua': bloco('getColNightNoMoon'), 'com_lua': bloco('getColNightMoon'), 'neblina': bloco('getColFogNew')}


def ler_fontes(med):
    out, base = {}, os.path.join(med, 'scripts')
    for raiz, _d, arqs in os.walk(base):
        for a in arqs:
            if not a.endswith('.txt'): continue
            nome = None; dist = forca = None
            for ln in open(os.path.join(raiz, a), encoding='utf8', errors='replace'):
                m = re.match(r'\s*item\s+(\w+)', ln)
                if m:
                    if nome and dist is not None and forca is not None: out[nome] = [dist, forca]
                    nome, dist, forca = m.group(1), None, None; continue
                m = re.match(r'\s*LightDistance\s*=\s*([\d.]+)', ln)
                if m: dist = float(m.group(1))
                m = re.match(r'\s*LightStrength\s*=\s*([\d.]+)', ln)
                if m: forca = float(m.group(1))
            if nome and dist is not None and forca is not None: out[nome] = [dist, forca]
    return dict(sorted(out.items()))


def clerp(t, a, b): return a + (b - a) * (1 - math.cos(math.pi * t)) / 2


def tri(t, ini, fim):   # ClimateManager.getTimeLerp(t, ini, fim, cosseno) em horas (atravessa a meia-noite)
    if ini > fim:
        if t < ini and t > fim: return 0.0
        span = 24 - ini + fim; x = t - ini if t >= ini else t + 24 - ini
    else:
        if t < ini or t > fim: return 0.0
        span = fim - ini; x = t - ini
    h = span / 2
    return clerp(x / h, 0, 1) if x < h else clerp((x - h) / h, 1, 0)


def mix(a, b, t): return [a[i] + (b[i] - a[i]) * t for i in range(4)]


def tabela(cores, noite, est, lua=0.0, piso=0.15, ceu='WARM'):
    E = {0: 'SUMMER', 1: 'FALL', 2: 'WINTER', 3: 'SPRING'}[ESTACOES[est]]
    pega = lambda fase: cores[fase][E].get(ceu) or cores[fase][E].get('WARM')
    dawn, day, dusk = pega('Dawn'), pega('Day'), pega('Dusk')
    nasc, por, dur = nascer_por(est)
    pct = dur / nascer_por('verao')[2]
    dessat0 = (1 - pct) * 0.4
    cn = mix(noite['sem_lua'], noite['com_lua'], lua)
    linhas = []
    for k in range(0, 24 * 20 + 1):
        h = k / 20
        n = min(1.0, max(0.0, tri(h, por, nasc) * 2))
        luzdia = 1 - n
        if h < nasc or h > por:
            span = 24 - por + nasc; u = (h - por) / span if h > por else (24 - por + h) / span; c = mix(dusk, dawn, u)
        elif h < MEIO_DIA + 2:
            c = mix(dawn, day, (h - nasc) / (MEIO_DIA + 2 - nasc))
        else:
            c = mix(day, dusk, (h - MEIO_DIA - 2) / (por - MEIO_DIA - 2))
        c = mix(c, cn, n)
        p = piso + 0.075 * lua * n
        amb = p + (1 - p) * luzdia
        ds = dessat0 * luzdia
        y = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]
        rgb = [c[i] + (y - c[i]) * ds for i in range(3)]
        tom = [1 + (rgb[i] - 1) * c[3] for i in range(3)]   # GameTime.Lerp(1, cor, força)
        linhas.append([round(h, 2), round(amb, 4)] + [round(x, 4) for x in tom] + [round(n, 4), round(ds, 4)])
    return {'nascer': round(nasc, 3), 'por': round(por, 3), 'meio_dia': MEIO_DIA, 'dessat_max': round(dessat0, 3), 'horas': linhas}


def main():
    med = media()
    cores, noite = ler_clima(med)
    fontes = ler_fontes(med)
    out = {'_sobre': 'GERADO por projeto/pipeline/pz/luz_do_jogo.py a partir de ' + med.replace('\\', '/') + ' (não editar). '
           'horas = [h, ambiente, tom r, g, b (sRGB, multiplica o desenho), força da noite, dessaturação]; céu limpo, sem vento, NightDarkness Normal.',
           'piso_noite': PISO_NOITE['normal'], 'lua_max': 0.075, 'latitude': LATITUDE,
           'noite': {'sem_lua': noite['sem_lua'], 'com_lua': noite['com_lua']}, 'neblina': noite['neblina'],
           'fogo': {'cor': [0.61, 0.175, 0.0], 'raio_ar_livre': [2, 10], 'raio_dentro': 18, 'fonte': 'IsoFire (jar); SCampfireGlobalObject.lua'},
           'fontes': fontes, 'estacoes': {}, 'estacoes_lua': {}}
    for est in ESTACOES:
        out['estacoes'][est] = tabela(cores, noite, est, lua=0.0)
        out['estacoes_lua'][est] = tabela(cores, noite, est, lua=1.0)['horas']
    os.makedirs(os.path.dirname(SAIDA), exist_ok=True)
    s = json.dumps(out, ensure_ascii=False, separators=(',', ':'))
    open(SAIDA, 'w', encoding='utf8', newline='\n').write(s + '\n')
    v = out['estacoes']['verao']
    print(f"luz_do_jogo.json: verão nasce {v['nascer']} h, põe {v['por']} h; {len(fontes)} fontes de item; neblina {noite['neblina']}")


if __name__ == '__main__':
    main()
