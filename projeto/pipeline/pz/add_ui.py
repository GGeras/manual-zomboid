#!/usr/bin/env python3
"""add_ui.py — peças ORIGINAIS da interface do jogo, por família de TELA, para montar réplica de tela sem print (regra 4).

Três fontes, todas arquivos do jogo, sem redesenho:
  ui    media/ui/<subpasta>/*.png                 (1539 png soltos)
  tex   media/textures/Foraging/**                (55 png do modo de busca)
  pack  media/texturepacks/UI.pack e UI2.pack     (972 + 4981 recortes; é onde moram a silhueta da aba Saúde, os ícones de
        traço e profissão, a moldura das janelas, o menu radial, os ícones de construção — NÃO estão em media/ui)

Saída: assets/ui-jogo/<familia>/<nome original>.png + assets/ui-jogo/_index.json
  {"familias": {id: {"nome", "tela", "lua": [classes ISUI que usam], "itens": [{"id", "arquivo", "origem", "w", "h", "ja"?}]}},
   "fora": {motivo: quantos}, "sem_familia": [...]}
  - `arquivo` é relativo a projeto/. Peça que o projeto JÁ tem (mesmo conteúdo em assets/ui, ou mesmo nome em assets/items /
    assets/moodles) não é copiada de novo: o índice aponta para o arquivo que já existe ("ja": true).
  - Nome repetido dentro da família (UI.pack e UI2.pack têm xarás) ganha o sufixo __<origem>.

Fica FORA (o índice conta por motivo): ícones de item (Item_*/WItem_* — já são arquivos originais em assets/items), moodles nos
6 tamanhos (assets/moodles), LootableMaps (frente "mapas"), Sidebar nos tamanhos menores (fica o 128), botões de controle,
logos/créditos, multiplayer, depuração, fontes em atlas.

Uso (de projeto/): python -X utf8 pipeline/pz/add_ui.py "<...>/ProjectZomboid/media" [--listar] [--so familia ...] [--refazer]
  --listar   só conta por família (não grava nada)
  --so       só estas famílias
  --refazer  copia de novo o que já está em assets/ui-jogo
Só acrescenta o que falta. Os png entram no Git LFS (regra de *.png no .gitattributes)."""
import hashlib
import io
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
PROJ = os.path.normpath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(PROJ, 'assets', 'ui-jogo')

# família -> (nome, tela que ajuda a replicar, [classes Lua do jogo que usam], [(fonte, origem, regex no nome sem .png)])
# fonte: 'ui' (origem = subpasta de media/ui, '' = raiz), 'tex' (subpasta de media/textures), 'pack' (UI ou UI2).
# A 1ª família que casa fica com a peça. As classes Lua saem de media/lua (quem cita o caminho da textura).
FAMILIAS = {
    'janela': ('Moldura de janela, botões e barras de rolagem', 'toda janela do jogo (título, fechar, fixar, recolher, rolagem, abas)',
               ['ISCollapsableWindow', 'ISScrollBar', 'ISTabPanel'], [
        ('pack', 'UI2', r'^(Panel_|tab_|DividingBar$|Arrow(Up|Down|Left|Right)|chevron_|gradient_|Dialog_|whitebar$|dot2?$)'),
        ('pack', 'UI', r'^(Dialog_|Box_|Scrollbar[HV]_|Button[LMR]_|SidePanel_|(Up|Down|Left|Right)Arrow_|Resize_|Question_|HelpIcon$)'),
        ('ui', '', r'^(NinePatch\d|RadioButton|Tick_Mark|arrow_(left|right)|ResizeIcon|Zoom(In|Out)|whitebar|circle)'),
        ('ui', 'ColorPicker', r''),
    ]),
    'hud': ('Barra lateral do HUD (ícones da esquerda)', 'HUD: inventário, saúde, construção, móveis, mapa, busca, zona de animais, mãos',
            ['ISEquippedItem'], [
        ('ui', 'Sidebar/128', r''),
        ('pack', 'UI2', r'^(Heart2_|Inventory2_|HandMain2_|HandSecondary2_|Carpentry_|Furniture_|Zone_Animal_|Safety|pvpicon_|HeartIcon_Small$)'),
        ('pack', 'UI', r'^(Heart_|HandMain_|HandSecondary_|Stats_|Equipped[LR]Icon$|EnduranceBar_|Endurance_Run$)'),
        ('ui', '', r'^(Search_Icon_|safety(On|Off)Locked|war_)'),
    ]),
    'inventario': ('Janela de inventário e saque', 'inventário e saque: botões do título, ícones de recipiente, favorito, transferir, árvore',
                   ['ISInventoryPage', 'ISInventoryPane', 'ContainerButtonIcons'], [
        ('ui', 'inventoryPanes', r''),
        ('ui', 'Properties', r''),
        ('ui', '', r'^(Container_|iconInHotbar$)'),
        ('pack', 'UI', r'^(Container_|Inventory_|ItemBackground_|QualityStar_|Padlock_|ClothingIcons_)'),
        ('pack', 'UI2', r'^(Container_|FavoriteStar|Tree(Collapse|Collapsed|Expand|Expanded|Item)|Hotkeys_|Icon_InventoryBasic|inv(bag|ctxbtn|rbtnselect|shiftselect|squareselect)$|trashIcon$|lock(Open)?$|iconInHotbar$)'),
    ]),
    'saude': ('Aba Saúde (silhueta, partes do corpo, curativos e ferimentos)', 'aba Saúde: corpo, parte ferida, curativo, barra de dano',
              ['ISHealthPanel', 'ISBodyPartPanel'], [
        ('pack', 'UI2', r'^(BodyDamage_|DamageBar_|male_|female_|bps_|hearticon|Skull(Poison)?$|(male|female)icon$)'),
        ('ui', '', r'^Skull\d'),
    ]),
    'protecao': ('Aba Proteção e isolamento térmico', 'aba Proteção (mordida/arranhão por parte do corpo) e isolamento da roupa',
                 ['ISCharacterProtection', 'ISClothingInsPanel'], [
        ('ui', 'defense', r''),
        ('pack', 'UI2', r'^(heatbar_|insulation_heatbar$)'),
    ]),
    'criacao': ('Criação de personagem (traços, profissões, modo de jogo)', 'tela de criação: ícone de traço e de profissão, modo de jogo, fundo do avatar',
                ['CharacterCreationProfession', 'ISLiteratureUI'], [
        ('pack', 'UI2', r'^(trait_|profession_|avatarBackground$)'),
        ('ui', 'Traits', r''),
        ('ui', 'playstyleIcons', r''),
        ('ui', '', r'^avatarBackgroundWhite$'),
        ('pack', 'UI', r'^(Prof_|Male$|Female$)'),
    ]),
    'habilidades': ('Aba Habilidades (quadradinhos de nível e barra de XP)', 'aba Habilidades: unidade de nível, barra de progresso, multiplicador',
                    ['ISSkillProgressBar', 'ISCharacterInfo'], [
        ('ui', 'SkillPanel', r''),
        ('pack', 'UI2', r'^(Skill|SKill|ProgressSkil|AddSkillBtn$|UnlockedSkill$)'),
    ]),
    'artesanato': ('Janela de artesanato e de máquinas (B42)', 'artesanato: cabeçalho de receita, entrada/saída, manter/consumir, barras, energia, fluidos',
                   ['ISWidgetTitleHeader', 'ISRecipeScrollingListBox', 'ISWidgetInput', 'ISWidgetOutput', 'ISFluidBar'], [
        ('ui', 'craftingMenus', r''),
        ('ui', 'Entity', r''),
        ('ui', 'Entity/Bars', r''),
        ('ui', 'Entity/Energy', r''),
        ('ui', 'Entity/SlotStatus', r''),
        ('ui', 'Fluids', r''),
        ('ui', '', r'^Icon_RecipeGroup_'),
        ('pack', 'UI', r'^(CraftButton_|Crafting_Overlay$)'),
    ]),
    'construcao': ('Menu de construção e de móveis', 'construção: ícone de cada obra (Build_*), cursor de piso, pegar/colocar/girar móvel',
                   ['ISBuildWindow', 'ISMoveableCursor'], [
        ('pack', 'UI2', r'^(Build_|FloorTileCursor|carpentryicon|icon_movable_)'),
        ('ui', '', r'^(Build_Tool|Ladder_Icon$|chop_tree$)'),
        ('pack', 'UI', r'^BuildBar_'),
    ]),
    'radial': ('Menus radiais (arma, lanterna, gestos, veículo, animal)', 'menu radial: fatias e ícones de recarregar, bateria, gesto, veículo, animal',
               ['ISFirearmRadialMenu', 'ISLightSourceRadialMenu', 'ISEmoteRadialMenu', 'ISVehicleMenu', 'ISAnimalContextMenu'], [
        ('ui', '', r'^(FirearmRadial_|LightSourceRadial_|(back|gears|group|thumbdown|thumbup|wave|wavebye)$)'),
        ('ui', 'emotes', r''),
        ('ui', 'vehicles', r''),
        ('pack', 'UI', r'^Radial_'),
        ('pack', 'UI2', r'^(AnimalActions_|vehicle_|CarKey)'),
    ]),
    'veiculo': ('Painel do veículo e botões de aparelho', 'painel do carro (luzes de aviso, ignição, combustível), botão giratório de forno/micro-ondas/ar',
                ['ISVehicleDashboard', 'ISOvenUI', 'ISMicrowaveUI', 'ISVehicleACUI'], [
        ('pack', 'UI2', r'^(icon_(?!movable)|ignition|rj-|speedregulator_|Knob|vehicle$)'),
    ]),
    'mecanica': ('Janela de mecânica (peças por tipo de veículo)', 'mecânica: desenho do carro por cima com cada peça separada',
                 ['ISVehicleMechanics'], [
        ('ui', 'vehicles/mechanic overlay', r''),
        ('pack', 'UI2', r'_base_small$'),
    ]),
    'relogio': ('Relógio do HUD e mostradores digitais', 'relógio: fundo, dígitos em 3 tamanhos, AM/PM, alarme; visor LCD; relógio de dormir',
                ['ISLcdBar'], [
        ('ui', 'ClockAssets', r''),
        ('ui', 'LCD_Display', r''),
        ('pack', 'UI', r'^(ClockBackground$|ClockDigit|LED_colon$)'),
        ('pack', 'UI2', r'^(Clock(AM|PM)$|SleepClock)'),
    ]),
    'velocidade': ('Controles de velocidade do tempo', 'pausa, play, acelerar 1 e 2, esperar',
                   ['ISBackButtonWheel'], [
        ('ui', 'speedControls', r''),
        ('pack', 'UI', r'^Time_'),
    ]),
    'mira': ('Retículo de mira (B42)', 'mira com arma de fogo: círculo, cruz e alvo',
             [], [
        ('ui', 'Reticle', r''),
        ('pack', 'UI2', r'^(aimingoutlines|TargetPos)$'),
    ]),
    'coleta': ('Modo de busca / coleta', 'coleta: olho, pinos por categoria, painel da zona (sol, lua, nuvens, névoa, tipo de zona), imagens do guia, sprites no mundo',
               ['ISSearchManager', 'ISZoneDisplay', 'ISBaseIcon', 'forageSystem'], [
        ('ui', 'foraging', r''),
        ('tex', 'Foraging', r''),
        ('tex', 'Foraging/guideImages', r''),
        ('tex', 'Foraging/ISZoneDisplay', r''),
        ('tex', 'Foraging/ISZoneDisplay/moon', r''),
        ('tex', 'Foraging/ISZoneDisplay/zones', r''),
        ('tex', 'Foraging/worldSprites', r''),
    ]),
    'clima': ('Ícones de clima e fase da lua', 'previsão/clima: sol, nuvem, chuva, 8 fases da lua; biruta do vento',
              [], [
        ('pack', 'UI2', r'^Weather_'),
        ('ui', 'queue', r''),
    ]),
    'guia': ('Guia de sobrevivência (Spiffo)', 'guia de sobrevivência: categorias, Spiffo por tema, ilustrações das páginas',
             ['ISTutorialPanel'], [
        ('ui', 'survival_guide_spiffo', r''),
        ('ui', '', r'^(spiffo|SpiffoMascot)'),
        ('pack', 'UI2', r'^(sGuide|spiffo|survivorspiffo$|barricade|carpentrymenu$|carradialmenu$|cardashboard$|carmechanics$|clickdoor$|clothingprotection$|combat|context|cook|craftingrecipe$|crouch$|curtains$|dashboard$|door$|driver$|engine$|farming$|fillbottle$|flip$|forrage$|gas$|groundsnow$|hammerequipped$|health$|heart$|heater$|insulation$|light$|map$|moodles$|movables$|placewall$|radio$|running$|shiftrun$|shove$|sneak|spear$|tailoring$|timecontrols$|vaultover$|walk|wallbuilt$|weatherrain$|winter$|battery$|rain\d$)'),
        ('pack', 'UI', r'^(be_|control_yourself$|cook_it_up$|dontrun$|drink_up$|packing$|peeping_toms$|teacher$)'),
    ]),
    'animais': ('Galinheiro (janela de animais)', 'janela do galinheiro: vaga vazia/ocupada, galinha, ovo',
                ['ISHutchUI'], [
        ('ui', 'Animals', r''),
    ]),
    'maquina': ('Máquina de refrigerante', 'janela da máquina de venda: botões, visor, espiral, vidro',
                ['ISEntityUtilUI'], [
        ('ui', 'Entity/Vending', r''),
    ]),
    'moodle': ('Apoio dos moodles (fundo, setas, guia)', 'moodle do HUD: fundo por nível, setas de tendência, sinais de mais/menos',
               ['ISMoodles'], [
        ('ui', '', r'^Moodle_'),
        ('ui', 'Moodles', r''),
        ('ui', 'Moodles/128', r'^_Moodles_BG'),
        ('pack', 'UI', r'^Moodle_Bkg_'),
        ('pack', 'UI2', r'^(Moodle_Icon_Temp|windchillmoodle$)'),
    ]),
    'cursor': ('Cursores do mouse', 'cursor normal, isométrico e os de ação (atacar, pegar, porta, dormir)',
               [], [
        ('ui', '', r'^(cursor_|isocursor$)'),
        ('pack', 'UI', r'^mouse'),
        ('pack', 'UI2', r'^(newCursor|mouseArrow)$'),
    ]),
}

# o que fica de fora de propósito: (fonte, origem, regex) -> motivo
FORA = [
    ('pack', 'UI', r'^(Item_|WItem_)', 'icone de item (ja em assets/items)'),
    ('pack', 'UI2', r'^(Item_|WItem_|Items_)', 'icone de item (ja em assets/items)'),
    ('ui', 'LootableMaps', r'', 'LootableMaps (frente mapas)'),
    ('ui', 'Moodles/', r'', 'moodle em 6 tamanhos (ja em assets/moodles)'),
    ('pack', 'UI', r'^Moodle_Icon_', 'moodle antigo do pack (ja em assets/moodles)'),
    ('ui', 'Sidebar/', r'', 'Sidebar em tamanho menor (fica o 128)'),
    ('ui', 'controller', r'', 'botoes de controle (PS4/Xbox/Steam Deck)'),
    ('ui', 'controllerBindingsEditor', r'', 'botoes de controle (PS4/Xbox/Steam Deck)'),
    ('pack', 'UI2', r'^([abxy]button|(left|right)Bumper)$', 'botoes de controle (PS4/Xbox/Steam Deck)'),
    ('ui', 'Logos', r'', 'logos e creditos'),
    ('pack', 'UI2', r'^(IndieStone_|IntroText|PZ_)', 'logos e creditos'),
    ('ui', 'MP', r'', 'multiplayer'),
    ('pack', 'UI2', r'^(voice|score_)', 'multiplayer'),
    ('ui', 'debug', r'', 'depuracao'),
    ('pack', 'UI2', r'^(missing-tile|test$|greenblits$|Radar)', 'depuracao'),
    ('pack', 'UI', r'font', 'fonte em atlas'),
    ('ui', 'Progress', r'', 'quadros da tela de carregamento'),
    ('ui', '', r'^(Title|NW_Logo|zomboidIcon|zomboidDefaultMPIcon|DragScreen|dragModIcon|BugIcon|Admin_|Client_|Debug_|PointTensionN|ScaleTensionN)', 'menu principal / janela do sistema'),
    ('pack', 'UI', r'^(Start_Text|StoryMode_Text|SandboxMode_Text|Button_Restart_|Controls_|black$|blank$|white$|mask_|chair_|table_|Emotion_|Quest_|displayZoom)', 'sem tela atual identificada (nao conferido no Lua)'),
    ('pack', 'UI2', r'^old', 'sem tela atual identificada (nao conferido no Lua)'),
]


def fontes(media):
    """Lista tudo: [(fonte, origem, nome, leitor)] — leitor() devolve os bytes do png."""
    saida = []
    for fonte, raiz in (('ui', os.path.join(media, 'ui')), ('tex', os.path.join(media, 'textures', 'Foraging'))):
        for d, _, fs in os.walk(raiz):
            rel = os.path.relpath(d, raiz).replace(os.sep, '/')
            rel = '' if rel == '.' else rel
            if fonte == 'tex':
                rel = ('Foraging/' + rel).rstrip('/')
            for f in sorted(fs):
                if f.lower().endswith('.png'):
                    saida.append((fonte, rel, f[:-4], (lambda p=os.path.join(d, f): open(p, 'rb').read())))
    for pk in ('UI', 'UI2'):
        saida += pack(os.path.join(media, 'texturepacks', pk + '.pack'), pk)
    return saida


def pack(caminho, pk):
    """Recortes de um .pack (mesmo formato lido pelo unpack.py), sem gravar: o png só é montado se a peça for usada."""
    import struct
    d = open(caminho, 'rb').read()
    p = [8 if d[:4] == b'PZPK' else 0]
    v2 = d[:4] == b'PZPK'

    def i32():
        v = struct.unpack_from('<i', d, p[0])[0]
        p[0] += 4
        return v

    def s():
        n = i32()
        v = d[p[0]:p[0] + n].decode('latin1')
        p[0] += n
        return v

    saida, cache = [], {}
    for pag in range(i32()):
        s()
        n = i32()
        i32()
        ents = []
        for _ in range(n):
            nm = s()
            ents.append((nm,) + struct.unpack_from('<8i', d, p[0]))
            p[0] += 32
        if v2:
            ln = i32()
            png = (p[0], p[0] + ln)
            p[0] += ln
        else:
            e = d.index(b'\xef\xbe\xad\xde', p[0])
            png = (p[0], e)
            p[0] = e + 4

        def ler(ent, png=png, pag=pag):
            from PIL import Image
            if pag not in cache:
                while len(cache) >= 12:   # as famílias pulam de página em página: guarda algumas abertas
                    cache.pop(next(iter(cache)))
                cache[pag] = Image.open(io.BytesIO(d[png[0]:png[1]])).convert('RGBA')
            nm, x, y, w, h, ox, oy, ow, oh = ent
            c = Image.new('RGBA', (ow, oh), (0, 0, 0, 0))
            c.paste(cache[pag].crop((x, y, x + w, y + h)), (ox, oy))
            b = io.BytesIO()
            c.save(b, 'PNG')
            return b.getvalue()
        for ent in ents:
            saida.append(('pack', pk, ent[0].replace('\\', '/').split('/')[-1], (lambda ent=ent, ler=ler: ler(ent))))
    return saida


def casa(regras, fonte, origem, nome, prefixo=False):
    for r in regras:
        f, o, rx = r[0], r[1], r[2]
        if f == fonte and (origem.startswith(o) if (prefixo and o.endswith('/')) else origem == o) and re.search(rx, nome):
            return r
    return None


def classificar(tudo):
    """{familia: [(fonte, origem, nome, leitor)]}, {motivo: n}, [sem família]. Regra de família vence a de FORA."""
    fam = {k: [] for k in FAMILIAS}
    fora, sem = {}, []
    for it in tudo:
        fonte, origem, nome, _ = it
        f = casa(FORA, fonte, origem, nome, prefixo=True)
        k = next((k for k, v in FAMILIAS.items() if casa(v[3], fonte, origem, nome)), None)
        if k:
            fam[k].append(it)
        elif f:
            fora[f[3]] = fora.get(f[3], 0) + 1
        else:
            sem.append('%s:%s/%s' % (fonte, origem, nome))
    return fam, fora, sem


def ja_no_projeto():
    """sha256 -> caminho (assets/ui) e nome -> caminho (assets/items sem Item_*, assets/moodles). Lê o ponteiro LFS se o png não foi baixado."""
    por_hash, por_nome = {}, {}
    for pasta in ('ui', 'items', 'moodles'):
        for d, _, fs in os.walk(os.path.join(PROJ, 'assets', pasta)):
            for f in fs:
                if not f.lower().endswith('.png') or (pasta == 'items' and f.startswith('Item_')):
                    continue
                p = os.path.join(d, f)
                rel = os.path.relpath(p, PROJ).replace(os.sep, '/')
                if pasta == 'ui':
                    with open(p, 'rb') as fh:
                        b = fh.read()
                    m = re.match(rb'version https://git-lfs[^\n]*\noid sha256:([0-9a-f]{64})', b)
                    por_hash[m.group(1).decode() if m else hashlib.sha256(b).hexdigest()] = rel
                else:
                    por_nome[f[:-4]] = rel
    return por_hash, por_nome


def tamanho(b):
    import struct
    return struct.unpack('>II', b[16:24]) if b[:8] == b'\x89PNG\r\n\x1a\n' else (0, 0)


def main():
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    media = a[0]
    listar, refazer = '--listar' in a, '--refazer' in a
    so = set(a[a.index('--so') + 1:]) - {'--listar', '--refazer'} if '--so' in a else None
    tudo = fontes(media)
    fam, fora, sem = classificar(tudo)
    if listar:
        for k, v in fam.items():
            c = {}
            for f, o, _, _ in v:
                c[f + ':' + o] = c.get(f + ':' + o, 0) + 1
            print('%-12s %4d  %s' % (k, len(v), ', '.join('%s %d' % x for x in c.items())))
        print('--- %d em famílias de %d' % (sum(len(v) for v in fam.values()), len(tudo)))
        for m, n in sorted(fora.items()):
            print('fora %4d  %s' % (n, m))
        print('sem família %d: %s' % (len(sem), ' '.join(sem)))
        return
    por_hash, por_nome = ja_no_projeto()
    arq_idx = os.path.join(OUT, '_index.json')
    try:
        with open(arq_idx, encoding='utf-8') as fh:
            idx = json.load(fh)
    except (OSError, ValueError):   # sem índice (ou cortado no meio): refaz pelo que já está na pasta
        idx = {'familias': {}}
    novos = 0
    idx['fora'] = dict(sorted(fora.items()))
    idx['sem_familia'] = sem

    def gravar():
        os.makedirs(OUT, exist_ok=True)
        with open(arq_idx + '.tmp', 'w', encoding='utf-8', newline='\n') as fh:
            json.dump(idx, fh, ensure_ascii=False, indent=1)
            fh.write('\n')
        os.replace(arq_idx + '.tmp', arq_idx)
    gravar()
    for k, itens in fam.items():
        if so and k not in so:
            continue
        nome, tela, lua, _ = FAMILIAS[k]
        antes = {i['id']: i for i in idx['familias'].get(k, {}).get('itens', [])}
        vistos, lista = {}, []
        for fonte, origem, nm, ler in itens:
            orig = '%s:%s' % (fonte, origem)
            base = nm if nm not in vistos else '%s__%s' % (nm, re.sub(r'\W+', '_', origem or 'raiz'))
            vistos[nm] = 1
            vistos[base] = 1
            iid = k + '.' + base
            dest = os.path.join(OUT, k, base + '.png')
            rel = os.path.relpath(dest, PROJ).replace(os.sep, '/')
            if iid in antes and not refazer and (antes[iid].get('ja') or os.path.exists(dest)):
                lista.append(antes[iid])
                continue
            origem_txt = orig + ('/' if origem else '') + nm + '.png' if fonte != 'pack' else 'texturepacks/%s.pack#%s' % (origem, nm)
            if os.path.exists(dest) and not refazer:   # copiado numa rodada que parou antes de gravar o índice
                with open(dest, 'rb') as fh:
                    w, h = tamanho(fh.read(24))
                lista.append({'id': iid, 'arquivo': rel, 'origem': origem_txt, 'w': w, 'h': h})
                continue
            b = ler()
            w, h = tamanho(b)
            ja = por_hash.get(hashlib.sha256(b).hexdigest()) if fonte != 'pack' else por_nome.get(nm)
            e = {'id': iid, 'arquivo': ja or rel, 'origem': origem_txt, 'w': w, 'h': h}
            if ja:
                e['ja'] = True
            else:
                os.makedirs(os.path.dirname(dest), exist_ok=True)
                with open(dest, 'wb') as fh:
                    fh.write(b)
                novos += 1
            lista.append(e)
        idx['familias'][k] = {'nome': nome, 'tela': tela, 'lua': lua, 'itens': lista}
        print('%-12s %4d peças (%d já no projeto)' % (k, len(lista), sum(1 for e in lista if e.get('ja'))), flush=True)
        gravar()   # a cada família: se a rodada parar no meio, a próxima continua daqui
    print('%d png novos em assets/ui-jogo; fora: %d; sem família: %d' % (novos, sum(fora.values()), len(sem)))


if __name__ == '__main__':
    main()
