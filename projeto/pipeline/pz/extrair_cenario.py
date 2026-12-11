#!/usr/bin/env python3
"""extrair_cenario.py [pasta media do jogo] — texturas de CENÁRIO, CLIMA e EFEITOS tiradas do jogo (revisão 07/12, regra 14).

Só o que o código usa (lista abaixo). Depois de rodar: python pipeline/pz/tiles_meta.py assets/tiles
  assets/tiles/  sprites com âncora de ladrilho (chão, água, telhados, empenas, neve, sangue no chão, paredes que faltavam)
  assets/fx/     fogo e fumaça do IsoFire (Fire_0X / Smoke_0X: 30 quadros cada, juntos numa folha 6x5 de 128x256),
                 FireSmokes (nuvens de fumaça), boca de arma (weapons/firearm/fx/muzzle_flash_00..05), chuva (Rain_00 / RainSplash_00),
                 puddles_hm (relevo das poças: recorte 512x512, como o shader puddles do jogo usa)
  assets/clima/  WeatherFx.pack: flocos de neve (snow_0..3), neblina (fog_0..5, fogcircle) e nuvens (clouds_0..5)
Uso (na pasta projeto/): python pipeline/pz/extrair_cenario.py "C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media"
"""
import os, sys, shutil, tempfile
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from unpack import run

PROJ = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
MEDIA = sys.argv[1] if len(sys.argv) > 1 else r'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/media'
TP = os.path.join(MEDIA, 'texturepacks')
TILES, FX, CLIMA = (os.path.join(PROJ, 'assets', p) for p in ('tiles', 'fx', 'clima'))
n = lambda p, ids: [p + str(i) for i in ids]

# Tiles2x.floor.pack (pisos: a versão do chão)
CHAO = (n('blends_natural_01_', [0, 5, 6, 7, 32, 37, 38, 39, 48, 53, 54, 55, 80, 85, 86, 87])     # areia, grama média, grama clara, terra-grama (WorldGen/features/ground)
        + n('blends_natural_02_', [0, 5, 6, 7])                                                   # água (water.lua)
        + [f'roofs_0{r}_{i}' for r in range(1, 6) for i in (22, 23, 54, 55)]                     # topo plano dos telhados (as duas cores de cada folha)
        + n('e_roof_snow_1_', [22, 23])
        + n('blends_street_01_', [0, 5])
        + n('floors_interior_carpet_01_', [32, 34, 36, 37])
        + n('floors_exterior_natural_01_', [8, 9, 10, 11, 16, 17])
        + n('floors_burnt_01_', [8, 13, 14, 15]))
# Tiles2x.pack
GERAL = ([f'roofs_0{r}_{i}' for r in range(1, 6) for i in list(range(6)) + list(range(32, 38))]   # águas do telhado: 0-2 = água sul (sobe para o norte), 3-5 = água leste
         + n('roofs_shallow_01_', range(24))
         + n('e_roof_snow_1_', range(6))                                                          # neve sobre as águas (mesma ordem)
         + n('walls_logs_', range(16, 30))                                                        # empenas de toras: 16-18 sobe (borda W), 24-26 desce
         + n('walls_exterior_roofs_01_', list(range(22)) + list(range(72, 94)))                   # empenas de siding e de tijolo
         + n('e_newsnow_ground_1_', range(28, 48))                                                # neve no chão: 40-47 cheio, 28-39 beiradas
         + ['walls_exterior_wooden_01_25'] + n('walls_exterior_wooden_01_', [0, 1, 2, 24, 26])
         + n('walls_commercial_01_', [1, 17, 33, 65, 81])
         + n('walls_interior_bathroom_01_', [0, 1, 2, 32, 33, 34])
         + n('blood_floor_small_0', range(1, 9)) + n('blood_floor_med_0', range(1, 9)) + n('blood_floor_large_0', range(1, 6)))
SEQ = ['Fire_01', 'Fire_02', 'Fire_03', 'Smoke_01', 'Smoke_02', 'Smoke_03']   # 30 quadros cada (IsoFire)
SOLTOS_FX = ['Rain_00_0'] + n('RainSplash_00_', range(4))
TEXTURAS = {'FireSmokes.png': 'FireSmokes.png', 'puddles_hm.png': 'puddles_hm.png'}
TEXTURAS.update({f'weapons/firearm/fx/muzzle_flash_0{i}.png': f'muzzle_flash_0{i}.png' for i in range(6)})


def main():
    tmp = tempfile.mkdtemp()
    for d in (TILES, FX, CLIMA):
        os.makedirs(d, exist_ok=True)
    chao, geral = set(CHAO), set(GERAL) | set(SOLTOS_FX) | {f'{s}_{k}' for s in SEQ for k in range(30)}
    run(os.path.join(TP, 'Tiles2x.floor.pack'), os.path.join(tmp, 'f'), lambda x: x in chao)
    run(os.path.join(TP, 'Tiles2x.pack'), os.path.join(tmp, 'g'), lambda x: x in geral)
    run(os.path.join(TP, 'WeatherFx.pack'), os.path.join(tmp, 'w'), lambda x: x != 'fogwhite')
    falta = []
    for lista, pasta in ((CHAO, 'f'), (GERAL, 'g')):
        for s in lista:
            p = os.path.join(tmp, pasta, s + '.png')
            if os.path.exists(p):
                shutil.copy(p, os.path.join(TILES, s + '.png'))
            else:
                falta.append(s)
    for s in SOLTOS_FX:
        shutil.copy(os.path.join(tmp, 'g', s + '.png'), os.path.join(FX, s + '.png'))
    for s in SEQ:   # folha 6x5: quadro k em (k % 6, k // 6)
        folha = Image.new('RGBA', (128 * 6, 256 * 5), (0, 0, 0, 0))
        for k in range(30):
            im = Image.open(os.path.join(tmp, 'g', f'{s}_{k}.png')).convert('RGBA')
            folha.paste(im, ((k % 6) * 128, (k // 6) * 256))
        folha.save(os.path.join(FX, s + '.png'), optimize=True)
    for src, dst in TEXTURAS.items():
        im = Image.open(os.path.join(MEDIA, 'textures', src))
        if src == 'puddles_hm.png':
            im = im.convert('RGB').crop((256, 256, 768, 768))
        im.save(os.path.join(FX, dst), optimize=True)
    for f in os.listdir(os.path.join(tmp, 'w')):
        shutil.copy(os.path.join(tmp, 'w', f), os.path.join(CLIMA, f))
    shutil.rmtree(tmp)
    print('tiles: %d | fx: %d | clima: %d' % (len(CHAO) + len(GERAL) - len(falta), len(os.listdir(FX)), len(os.listdir(CLIMA))))
    if falta:
        print('não achados no jogo:', ' '.join(falta))


if __name__ == '__main__':
    main()
