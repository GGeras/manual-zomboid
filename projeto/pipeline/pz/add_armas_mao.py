#!/usr/bin/env python3
"""add_armas_mao.py — malhas de MÃO de armas e ferramentas (media/models_X, coordenadas do jogo para prender em Bip01_Prop1) -> assets/pz/armas_mao.js.
Uso (de projeto/): python pipeline/pz/add_armas_mao.py "<...>/ProjectZomboid/media"
Armas de fogo: todas as malhas de assets/pz/fx/_index.js (campo malhaArma), chave w_<arquivo em minúsculas> (extra/fx.js: maoDoJogo).
Textura: a do model script do jogo (scripts/generated/models_weapons.txt e TESTING_CapGuns.txt); sem "texture =", o jogo usa o nome da malha."""
import sys, os, re, json, base64
sys.path.insert(0, os.path.dirname(__file__)); import convert
HERE = os.path.dirname(os.path.abspath(__file__)); PZ = os.path.join(HERE, '..', '..', 'assets', 'pz')
ARMAS = {'w_msr788': ('weapons/firearm/MSR788_Rifle.x', 'weapons/firearm/MSR788_Rifle.png'),
         'w_trowel': ('Trowel.x', 'Trowel.png'), 'w_wateringcan': ('WateringCan.x', 'WateringCan.png')}   # ferramentas de mão (EP53)
chave = lambda rel: 'w_' +re.sub(r'[^a-z0-9]', '_', rel.rsplit('/', 1)[-1].lower())
media = sys.argv[1]

# textura de cada malha pelo model script do jogo (o primeiro model que usa a malha e diz a textura; HuntingRifle antes do MSR7T tático)
scripts = ''.join(open(os.path.join(media, 'scripts', 'generated', *p), encoding='utf-8', errors='replace').read()
                  for p in (['models_weapons.txt'], ['TEMPORARY_TESTING_new_items', 'TESTING_CapGuns.txt']))
TEXTURA = {}
for nome, corpo in re.findall(r'model\s+(\w+)\s*\{(.*?)\n    \}', scripts, re.S):
    m, t = re.search(r'mesh\s*=\s*([^,\n]+)', corpo), re.search(r'texture\s*=\s*([^,\n]+)', corpo)
    if m and nome != 'MSR7T_Rifle':
        TEXTURA.setdefault(m.group(1).strip(), t.group(1).strip() if t else None)
s = open(os.path.join(PZ, 'fx', '_index.js'), encoding='utf-8').read()
for rel in sorted({a['malhaArma'] for a in json.loads(s[s.index('{'):s.rindex('}') + 1])['armas'].values()}):
    k = 'w_msr788' if rel.endswith('/MSR788_Rifle') else chave(rel)
    ARMAS.setdefault(k, (rel + '.x', (TEXTURA.get(rel) or rel) + '.png'))

out = {'mesh': {}, 'tex': {}}
for k, (rel, tx) in ARMAS.items():
    out['tex'][k] = 'data:image/png;base64,' + base64.b64encode(open(os.path.join(media, 'textures', tx), 'rb').read()).decode()
    d = convert.mesh(os.path.join(media, 'models_X', rel), static=True); out['mesh'][k] = d; print(k, rel, tx)
open(os.path.join(PZ, 'armas_mao.js'), 'w', encoding='utf8').write('export default ' + json.dumps(out, separators=(',', ':')) + ';\n')
print('armas_mao.js', os.path.getsize(os.path.join(PZ, 'armas_mao.js')) // 1024, 'KB')
