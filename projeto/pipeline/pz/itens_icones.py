"""itens_icones.py — mapa item do jogo → ícone + nome PT-BR, para o chip de item (H.item) usar o id do jogo (revisão 09/12).

Fonte: referencias/dados-do-jogo/itens.json (scripts/generated/items: campo Icon, ou o 1º de IconsForTexture; nome = tradução oficial PTBR do jogo).
Só entram itens cujo ícone (Item_<Icon>) está em assets/items. Uso (pasta projeto): python pipeline/pz/itens_icones.py
Saída: assets/items/itens.js  (window.PZ_ITENS = {"Base.Hammer": ["Item_Hammer", "Martelo"], ...})
"""
import json, os
AQUI = os.path.dirname(os.path.abspath(__file__)); PROJ = os.path.join(AQUI, '..', '..')
D = json.load(open(os.path.join(PROJ, '..', 'referencias', 'dados-do-jogo', 'itens.json'), encoding='utf-8'))
ICONES = set(json.load(open(os.path.join(PROJ, 'assets', 'items', 'index.json'), encoding='utf-8')))
out, sem = {}, 0
for iid, p in sorted(D.items()):
    nome = p.get('Icon') or (p.get('IconsForTexture') or '').split(';')[0]   # IconsForTexture: o jogo troca o ícone pela textura; o 1º é o padrão
    ic = 'Item_' + nome if nome else None
    if ic in ICONES and p.get('pt'): out[iid] = [ic, p['pt']]
    else: sem += 1
open(os.path.join(PROJ, 'assets', 'items', 'itens.js'), 'w', encoding='utf-8', newline='\n').write(
    '// GERADO por pipeline/pz/itens_icones.py (não editar): item do jogo → [ícone, nome PT-BR oficial]\nwindow.PZ_ITENS = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(out), 'itens com ícone |', sem, 'sem ícone em assets/items')
