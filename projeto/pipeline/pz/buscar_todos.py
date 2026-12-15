#!/usr/bin/env python3
"""buscar_todos.py — busca TODOS os elementos 3D do jogo para o catálogo (regra 14), em etapas, cada uma com o script dela.
Cada etapa só acrescenta o que falta (aprovado nunca é tocado). Depois: ferramentas/catalogo.bat (prévias) e
python plataforma/scripts/catalogo_central.py --previas (sobe à Central para aprovação).
Uso (de projeto/): python pipeline/pz/buscar_todos.py "<...>/ProjectZomboid/media" [--so etapa ...] [--listar]"""
import sys, os, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
# etapa -> (script, pasta do jogo, o que traz). script None = frente nova, ainda sem script (a fazer)
ETAPAS = {
    'objetos':    ('add_itens.py',      'models_X/WorldItems + weapons', 'itens com WorldStaticModel e armas na mão'),
    'worlditems': ('add_worlditems.py', 'models_X/WorldItems',           'objetos de cena avulsos (gerador, barril, caixas)'),
    'veiculos':   ('add_veiculos.py',   'models_X/vehicles',             'carros, versões batidas, reboque'),
    'animais':    ('add_animais.py',    'models_X/Skinned (animais)',    'animais e clipes de animação'),
    'clipes':     ('add_clips.py',      'anims_X',                       'animações do personagem'),
    'portas':     ('add_portas.py',     'models_X/IsoObject/door',       'portas'),
    'moveis':     ('add_moveis.py',     'texturepacks (sprites)',        'móveis: caixa 3D com o sprite do jogo'),
    'vegetacao':  ('add_vegetacao.py',  'texturepacks (sprites)',        'árvores e plantas'),
    'roupas':     ('add_roupas.py', 'clothing/clothingItems -> models_X/Static|Skinned', 'roupas, chapéus, óculos, máscaras'),
    'isofixos':   ('add_isofixos.py', 'models_X/IsoObject (fora das portas)', 'rampas, escadas, cortina-porta, portas avulsas'),
    'manequins':  ('add_manequins.py', 'scripts mannequins.txt -> models_X/Skinned', 'manequins (corpo, espantalho, esqueleto)'),
    # frentes novas (15/12, catalogo/frentes-faltantes.md): script None = a fazer
    'carcacas':      (None, 'models_X/Skinned (raiz) + textures/Body',            'cadáveres, esqueletos e carcaças de animal (inteira, sem cabeça, podre, abatida)'),
    'corpo-marcas':  (None, 'clothingItems Wound_/Bandage_/ZedDmg_ + BloodTextures', 'ferimento, curativo, sangue e dano no corpo (só textura)'),
    'zumbis-trajes': (None, 'clothing/clothing.xml (outfits)',                     'zumbis vestidos pelos trajes do jogo'),
    'cabelos':       (None, 'models_X/Skinned/Hair + Beards + hairStyles',         'cabelos e barbas'),
    'fx-tiro':       (None, 'models_X/weapons/firearm/fx + media/effects',         'clarão de tiro e traçante por arma'),
    'mapas':         (None, 'ui/LootableMaps + textures/worldMap + maps/*/worldmap.xml', 'tela do mapa por cidade (sem 3D)'),
}
if __name__ == '__main__':
    a = sys.argv[1:]
    if '--listar' in a or not a:
        for k, (s, p, o) in ETAPAS.items(): print(f'{k:11s} {s or "-- sem script --":18s} {p:55s} {o}')
        sys.exit()
    media = a[0]; so = a[a.index('--so') + 1:] if '--so' in a else list(ETAPAS); ok, falha, pend = [], [], []
    for k in so:
        s = ETAPAS[k][0]
        if not s: pend.append(k); continue
        print(f'\n=== {k} ({s})', flush=True)
        r = subprocess.run([sys.executable, os.path.join(HERE, s), media])
        (ok if r.returncode == 0 else falha).append(k)
    print('\nOK:', ', '.join(ok) or '-', '| FALHOU:', ', '.join(falha) or '-', '| SEM SCRIPT (a fazer):', ', '.join(pend) or '-')
    print('Próximo: ferramentas\\catalogo.bat  ->  python plataforma/scripts/catalogo_central.py --previas')
