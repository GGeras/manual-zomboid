#!/usr/bin/env python3
"""add_clima.py <media> [--listar] [--so fogo|fumaca|chuva|nuvens|sons] [--refazer]
Traz do jogo o que o vento, a tempestade e o incêndio usam (regra 14: sprite e som originais), para projeto/extra/clima2.js.

  python -X utf8 pipeline/pz/add_clima.py "C:/.../ProjectZomboid/media"            # só acrescenta o que falta
  python -X utf8 pipeline/pz/add_clima.py "<media>" --listar                        # mostra o que existe no jogo e o que já veio
  python -X utf8 pipeline/pz/add_clima.py "<media>" --so fogo --refazer             # refaz um grupo

De onde vem (conferido no projectzomboid.jar, B42):
  fogo    Tiles2x.pack  Fire_01/02/03_0..29   IsoFire.setLifeStage: AttachAnim("Fire", "01|02|03", 30 quadros, FIRE_ANIM_DELAY 0.5)
  fumaca  Tiles2x.pack  Smoke_01/02/03_0..29  IsoFire: AttachAnim("Smoke", ...), smokeTintMod (0.5, 0.5, 0.5), smokeAlpha 0.3
  chuva   Tiles2x.pack  Rain_00_0 (risco 1x64) e RainSplash_00_0..3 (respingo no chão)
  nuvens  WeatherFx.pack clouds_0..5 (CloudParticle: sombra das nuvens que anda com o vento), fog_0..5, fogcircle, fogwhite, snow_0..3
  sons    media/sound: vento (ambientOutsideWindyDay/Night, ambientInsideWind), trovão (thunder*, rumbleThunder*, thundereffect),
          chuva forte (HeavyRainFall, heavyRain, ambientOutsideRainWindThunder) e fogo (PZ_Fire)

Saída (tudo arquivo novo; png/ogg/wav já são LFS pelo .gitattributes):
  assets/clima/fire_01.png ...   folha 10 x 3 de quadros 128 x 256 (30 quadros, linha a linha)
  assets/clima/smoke_01.png ...  idem
  assets/clima/rain_00_0.png, rainsplash_00.png (folha 4 x 1 de 16 x 8), clouds_N.png, fog_N.png, snow_N.png, fogcircle.png, fogwhite.png
  assets/clima/_index.json       o que veio, com tamanho do quadro e origem (clima2.js não precisa dele; é o registro do que é do jogo)
  assets/sfx/Ambiente e Clima/   os sons que faltavam (os que já estão lá não são tocados)
O piso queimado (floors_burnt_01_*) já está em assets/tiles.
"""
import io, json, os, shutil, struct, sys

from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
PROJ = os.path.normpath(os.path.join(AQUI, '..', '..'))
OUT = os.path.join(PROJ, 'assets', 'clima')
SFX = os.path.join(PROJ, 'assets', 'sfx', 'Ambiente e Clima')

# grupo -> folhas de animação (nome da saída, prefixo no pack, quadros, colunas)
FOLHAS = {
    'fogo': [('fire_01', 'Fire_01_', 30, 10), ('fire_02', 'Fire_02_', 30, 10), ('fire_03', 'Fire_03_', 30, 10)],
    'fumaca': [('smoke_01', 'Smoke_01_', 30, 10), ('smoke_02', 'Smoke_02_', 30, 10), ('smoke_03', 'Smoke_03_', 30, 10)],
    'chuva': [('rainsplash_00', 'RainSplash_00_', 4, 4)],
}
SOLTOS = {'chuva': ['Rain_00_0']}                      # Tiles2x.pack, 1 arquivo cada
NUVENS = ['clouds_%d' % i for i in range(6)] + ['fog_%d' % i for i in range(6)] + ['fogcircle', 'fogwhite'] + ['snow_%d' % i for i in range(4)]
# sons de media/sound (preferência: .ogg quando o jogo traz os dois; .wav só quando é o único)
SONS = ['ambientOutsideWindyDay.ogg', 'ambientOutsideWindyNight.ogg', 'ambientInsideWind.ogg', 'ambientInsideWindRain.ogg',
        'ambientOutsideRainWindThunder.ogg', 'ambientOutsideHeavyRain.ogg', 'ambientOutsideLightRainWoods.ogg', 'HeavyRainFall.ogg', 'rain.ogg', 'heavyRain.wav',
        'thunder.ogg', 'thundereffect.ogg', 'thunder1.wav', 'thunder2.wav', 'thunder3.wav', 'rumbleThunder1.wav', 'rumbleThunder2.wav', 'rumbleThunder3.wav',
        'PZ_Fire.wav']
GRUPOS = ['fogo', 'fumaca', 'chuva', 'nuvens', 'sons']


def ler_pack(caminho, quer):
    """Devolve {nome: Image} só dos sprites pedidos (formato PZPK e o antigo), sem gravar nada."""
    d = open(caminho, 'rb').read()
    p = 8 if d[:4] == b'PZPK' else 0
    v2 = d[:4] == b'PZPK'
    out = {}

    def i32():
        nonlocal p
        v = struct.unpack_from('<i', d, p)[0]
        p += 4
        return v

    def s():
        nonlocal p
        n = i32()
        v = d[p:p + n].decode('latin1')
        p += n
        return v

    for _ in range(i32()):
        s()
        n = i32()
        i32()
        ents = []
        for _ in range(n):
            nm = s()
            ents.append((nm,) + struct.unpack_from('<8i', d, p))
            p += 32
        if v2:
            ln = i32()
            png = d[p:p + ln]
            p += ln
        else:
            e = d.index(b'\xef\xbe\xad\xde', p)
            png = d[p:e]
            p = e + 4
        img = None
        for nm, x, y, w, h, ox, oy, ow, oh in ents:
            if nm not in quer:
                continue
            if img is None:
                img = Image.open(io.BytesIO(png)).convert('RGBA')
            c = Image.new('RGBA', (ow, oh), (0, 0, 0, 0))
            c.paste(img.crop((x, y, x + w, y + h)), (ox, oy))
            out[nm] = c
    return out


def main():
    a = sys.argv[1:]
    if not a or a[0].startswith('--'):
        print(__doc__)
        return 1
    media = a[0]
    listar, refazer = '--listar' in a, '--refazer' in a
    so = a[a.index('--so') + 1].split(',') if '--so' in a else GRUPOS
    for g in so:
        if g not in GRUPOS:
            print('grupo desconhecido:', g, '| grupos:', ', '.join(GRUPOS))
            return 1
    os.makedirs(OUT, exist_ok=True)
    idx_p = os.path.join(OUT, '_index.json')
    idx = json.load(open(idx_p, encoding='utf-8')) if os.path.exists(idx_p) else {}
    falta = lambda nome: refazer or not os.path.exists(os.path.join(OUT, nome + '.png'))

    # ---- o que precisa de cada pack ----
    quer_tiles, planos = set(), []
    for g in ('fogo', 'fumaca', 'chuva'):
        if g not in so:
            continue
        for saida, pre, n, cols in FOLHAS.get(g, []):
            planos.append((g, saida, pre, n, cols))
            if falta(saida) or listar:
                quer_tiles.update(pre + str(i) for i in range(n))
        for nm in SOLTOS.get(g, []):
            planos.append((g, nm.lower(), nm, 1, 1))
            if falta(nm.lower()) or listar:
                quer_tiles.add(nm)
    feitos, pulados, ausentes = [], [], []
    if quer_tiles:
        sp = ler_pack(os.path.join(media, 'texturepacks', 'Tiles2x.pack'), quer_tiles)
        for g, saida, pre, n, cols in planos:
            nomes = [pre + str(i) for i in range(n)] if n > 1 else [pre]
            tem = [x for x in nomes if x in sp]
            if listar:
                print('%-7s %-16s jogo: %d/%d quadros  %s' % (g, saida, len(tem), n, 'já veio' if not falta(saida) else 'FALTA'))
                continue
            if not falta(saida):
                pulados.append(saida)
                continue
            if len(tem) != n:
                ausentes.append('%s (%d de %d quadros no pack)' % (saida, len(tem), n))
                continue
            w, h = sp[nomes[0]].size
            folha = Image.new('RGBA', (w * cols, h * ((n + cols - 1) // cols)), (0, 0, 0, 0))
            for k, x in enumerate(nomes):
                folha.paste(sp[x], ((k % cols) * w, (k // cols) * h))
            folha.save(os.path.join(OUT, saida + '.png'), optimize=True)
            idx[saida] = {'grupo': g, 'pack': 'Tiles2x.pack', 'sprites': pre + ('0..%d' % (n - 1) if n > 1 else ''), 'quadros': n, 'colunas': cols, 'quadro': [w, h]}
            feitos.append(saida)
    else:
        pulados += [p[1] for p in planos]
    if 'nuvens' in so:
        quer = {n for n in NUVENS if falta(n) or listar}
        sp = ler_pack(os.path.join(media, 'texturepacks', 'WeatherFx.pack'), quer) if quer else {}
        for n in NUVENS:
            if listar:
                print('%-7s %-16s jogo: %s  %s' % ('nuvens', n, 'sim' if n in sp else 'NÃO', 'já veio' if not falta(n) else 'FALTA'))
            elif not falta(n):
                pulados.append(n)
            elif n not in sp:
                ausentes.append(n + ' (WeatherFx.pack)')
            else:
                sp[n].save(os.path.join(OUT, n + '.png'), optimize=True)
                idx[n] = {'grupo': 'nuvens', 'pack': 'WeatherFx.pack', 'sprites': n, 'quadros': 1, 'colunas': 1, 'quadro': list(sp[n].size)}
                feitos.append(n)
    if 'sons' in so:
        os.makedirs(SFX, exist_ok=True)
        for f in SONS:
            src, dst = os.path.join(media, 'sound', f), os.path.join(SFX, f)
            if listar:
                print('%-7s %-36s jogo: %s  %s' % ('sons', f, 'sim' if os.path.exists(src) else 'NÃO', 'já veio' if os.path.exists(dst) else 'FALTA'))
            elif os.path.exists(dst) and not refazer:
                pulados.append(f)
            elif not os.path.exists(src):
                ausentes.append(f + ' (media/sound)')
            else:
                shutil.copyfile(src, dst)
                idx['som:' + f] = {'grupo': 'sons', 'origem': 'media/sound/' + f, 'bytes': os.path.getsize(dst)}
                feitos.append(f)
    if listar:
        return 0
    json.dump(dict(sorted(idx.items())), open(idx_p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('novos: %d | já existiam: %d | não achados no jogo: %d' % (len(feitos), len(pulados), len(ausentes)))
    for x in feitos:
        print('  +', x)
    for x in ausentes:
        print('  ! não achado:', x)
    return 0


if __name__ == '__main__':
    sys.exit(main())
