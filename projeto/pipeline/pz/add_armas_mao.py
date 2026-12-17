#!/usr/bin/env python3
"""add_armas_mao.py — malhas de MÃO de armas e ferramentas (media/models_X, coordenadas do jogo para prender em Bip01_Prop1) -> assets/pz/armas_mao.js.
Uso (de projeto/): python pipeline/pz/add_armas_mao.py "<...>/ProjectZomboid/media"  |  textura: o lote de itens já tem (chave em ITENS)."""
import sys, os, json
sys.path.insert(0, os.path.dirname(__file__)); import convert
ARMAS = {'w_msr788': ('weapons/firearm/MSR788_Rifle.x', 'weapons/firearm/MSR788_Rifle.png'),
         'w_trowel': ('Trowel.x', 'Trowel.png'), 'w_wateringcan': ('WateringCan.x', 'WateringCan.png')}   # ferramentas de mão (EP53)
media = sys.argv[1]; out = {'mesh': {}, 'tex': {}}
import base64
for k, (rel, tx) in ARMAS.items():
    out['tex'][k] = 'data:image/png;base64,' + base64.b64encode(open(os.path.join(media, 'textures', tx), 'rb').read()).decode()
    d = convert.mesh(os.path.join(media, 'models_X', rel), static=True); out['mesh'][k] = d; print(k, d.get('tex') if isinstance(d, dict) else [q['tex'] for q in d])
open(os.path.join(os.path.dirname(__file__), '..', '..', 'assets', 'pz', 'armas_mao.js'), 'w', encoding='utf8').write('export default ' + json.dumps(out, separators=(',', ':')) + ';\n')
