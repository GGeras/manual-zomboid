"""luzes_itens.py — itens do jogo que acendem (LightDistance/LightStrength/TorchCone/TorchDot) → assets/luzes.js, para luz.js (revisão 09/12).
Fonte: referencias/dados-do-jogo/itens.json (scripts/generated/items). Uso (pasta projeto): python pipeline/pz/luzes_itens.py
"""
import json, os
AQUI = os.path.dirname(os.path.abspath(__file__)); PROJ = os.path.join(AQUI, '..', '..')
D = json.load(open(os.path.join(PROJ, '..', 'referencias', 'dados-do-jogo', 'itens.json'), encoding='utf-8'))
out = {k: {'pt': p.get('pt'), 'dist': float(p['LightDistance']), 'forca': float(p.get('LightStrength') or 1), 'cone': p.get('TorchCone') == 'true',
           'dot': float(p.get('TorchDot') or 0)} for k, p in sorted(D.items()) if p.get('LightDistance')}
open(os.path.join(PROJ, 'assets', 'luzes.js'), 'w', encoding='utf-8', newline='\n').write(
    '// GERADO por pipeline/pz/luzes_itens.py (não editar): itens do jogo que acendem (alcance em ladrilhos, força, cone e abertura)\nexport const LUZ_ITEM = '
    + json.dumps(out, ensure_ascii=False, indent=0).replace('\n', '') + ';\n')
print(len(out), 'itens com luz')
