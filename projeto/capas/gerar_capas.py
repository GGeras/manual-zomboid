"""Capas v4 — Manual Zomboid. Arte própria por vídeo, em blocos de 3, com layout automático SEM sobreposição.

Fluxo: r3d.sh NN (cena 3D do jogo recortada) -> este script posiciona herói, título, EP, ícones e marcas,
checando colisão pixel a pixel (máscara do herói) e caixas reservadas. Gera relatório de colisões.
"""
import os, re, math, asyncio, json, unicodedata, pathlib, subprocess
import numpy as np
from PIL import Image, ImageFont, ImageFilter
try:
    from playwright.async_api import async_playwright
except ImportError:                     # PC sem o playwright do Python: a foto sai pelo playwright-core do Node (capas/foto.mjs)
    async_playwright = None

D = os.path.dirname(os.path.abspath(__file__)); F = pathlib.Path(D).as_uri()
BEGE = "#EFE5CF"; W, H = 1080, 1920
_achar = lambda *c: next((p for p in c if os.path.exists(p)), c[-1])
# Inter Black e a mono: do Linux se existirem; senão, a Inter variável do repo (peso 900) e a mono do Windows
FONT = _achar("/usr/share/fonts/opentype/inter/Inter-Black.otf", os.path.join(D, "..", "runtime", "fonts", "InterVariable.woff2"))
MONO = _achar("/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf", "C:/Windows/Fonts/consolab.ttf")
ICONE = _achar(os.path.join(D, "assets", "icone.png"), os.path.join(D, "..", "assets", "logo", "icone-132.png"))
LOGO = _achar(os.path.join(D, "assets", "horiz.png"), os.path.join(D, "..", "assets", "logo", "logo-horizontal-3x1.png"))
URI = lambda p: pathlib.Path(os.path.abspath(p)).as_uri()
SAFE = (30, 600, 1050, 1575)          # área livre para herói + elementos (dentro do corte 3:4 do perfil)
RES = {                                # caixas reservadas (x0, y0, x1, y1)
    "icone": (40, 55, 200, 215), "titulo": (20, 280, 1060, 585),
    "ep": (790, 1405, 1050, 1590), "selo": (40, 1585, 360, 1665), "linha": (0, 1628, 1080, 1652), "logo": (370, 1700, 710, 1840)}

# Grupos = ordem de PUBLICAÇÃO (3 em 3). No perfil o mais novo fica à esquerda: o 3º do grupo vai na esquerda, o 1º na direita.
GRUPOS = [{'nome': 'DIA 1',
  'cor': '#FFB020',
  'fundo': ('#140e05', '#3a2a0c'),
  'eps': [{'ep': '01',
           'l1': '5 ERROS QUE',
           'l2': 'MATAM NO DIA 1',
           'els': [('ic', 'Mood_Panicked', 120, 6, 'S', (0, -190)),
                   ('ic', 'Mood_Exhausted', 120, -6, 'tr', None),
                   ('ic', 'Status_Bleeding', 120, 8, 'tl', None),
                   ('ic', 'Status_HeavyLoad', 120, -4, 'br', None),
                   ('ic', 'Item_Bandage', 150, -14, 'bl', None)]},
          {'ep': '02',
           'l1': 'SOBREVIVEU?',
           'l2': 'FAÇA ISSO HOJE',
           'els': [('ic', 'Item_Hammer', 190, -20, 'tr', None),
                   ('ic', 'Item_Nails', 140, 10, 'bl', None),
                   ('ic', 'Item_CannedChili', 140, -8, 'br', None),
                   ('ic', 'Item_CanOpener', 130, 14, 'tl', None)]},
          {'ep': '03',
           'l1': 'ESSE SOM',
           'l2': 'CHAMA A HORDA',
           'els': [('ic', 'Item_HomeAlarm', 170, 10, 'tr', None), ('ic', 'Item_Handgun', 200, -10, 'bl', None), ('ic', 'Item_Generator', 160, 8, 'br', None)]}]},
 {'nome': 'SOBREVIVA',
  'cor': '#4FC3F7',
  'fundo': ('#050d14', '#0c2638'),
  'eps': [{'ep': '04',
           'l1': 'SÓ UMA',
           'l2': 'TE MATA',
           'els': [('chip', '100%', 70, -6, 'Z10', (0, -110)),
                   ('chip', '7%', 60, -4, 'tl', None),
                   ('chip', '25%', 60, 4, 'tr', None),
                   ('ic', 'Item_Bandage', 150, -12, 'bl', None),
                   ('ic', 'Item_AlcoholWipes', 140, 10, 'br', None)]},
          {'ep': '05', 'l1': 'PASSE SEM', 'l2': 'SER VISTO', 'els': [('olho', '', 190, 0, 'Z4', (0, -150)), ('ic', 'Item_Flashlight', 190, -16, 'bl', None)]},
          {'ep': '06',
           'l1': 'COMIDA TAMBÉM',
           'l2': 'MATA',
           'els': [('ic', 'Mood_Nauseous', 120, 6, 'S', (0, -190)),
                   ('ic', 'Item_SteakRotten', 180, 12, 'tr', None),
                   ('ic', 'Item_AppleRotten', 140, -10, 'bl', None),
                   ('ic', 'Item_CannedChili', 140, 8, 'br', None)]}]},
 {'nome': 'PERIGO',
  'cor': '#FF3D55',
  'fundo': ('#160709', '#3a0d16'),
  'eps': [{'ep': '07',
           'l1': 'ONDE ESTÁ',
           'l2': 'A CHAVE?',
           'els': [('ic', 'Item_CarKey', 240, -18, 'tr', None),
                   ('txt', '?', 200, 12, 'tl', None),
                   ('ic', 'Item_Petrol', 170, 12, 'bl', None),
                   ('ic', 'Item_CarBattery', 170, -8, 'br', None)]},
          {'ep': '08',
           'l1': 'VOCÊ MORRE',
           'l2': 'PRO TERCEIRO',
           'els': [('tag', '1', 76, 0, 'Z0', (0, -70)),
                   ('tag', '2', 76, 0, 'Z6', (0, -70)),
                   ('tag', '3', 76, 0, 'Z9', (0, -70)),
                   ('ic', 'Item_BaseballBat', 200, -35, 'bl', None),
                   ('ic', 'Mood_Panicked', 110, 8, 'S', (0, -190))]},
          {'ep': '09',
           'l1': 'O JOGO',
           'l2': 'NÃO AVISA',
           'els': [('ic', 'Item_WaterBottle_Full', 220, 14, 'tr', None), ('ic', 'Status_Thirst', 120, -6, 'S', (0, -190)), ('ic', 'Item_Matches', 140, -14, 'bl', None)]}]},
 {'nome': 'BASE',
  'cor': '#8FE04A',
  'fundo': ('#06120a', '#12301a'),
  'eps': [{'ep': '10', 'l1': 'ELE PODE', 'l2': 'EXPLODIR', 'els': [('raio', '', 150, 10, 'tr', None), ('ic', 'Item_Generator', 180, 8, 'bl', None)]},
          {'ep': '11',
           'l1': 'UM TIRO',
           'l2': 'CHAMA TODOS',
           'els': [('mira', '', 210, 0, 'Z1', (0, 60)), ('ic', 'Item_Handgun', 220, -10, 'bl', None), ('ic', 'Item_HandgunAmmoBox', 150, 14, 'tr', None)]},
          {'ep': '12',
           'l1': 'A CULPA NÃO',
           'l2': 'É DOS ZUMBIS',
           'els': [('ic', 'Item_TZ_SeedpackTomatoes', 190, 12, 'tr', None), ('ic', 'Item_Fertilizer', 160, -6, 'bl', None), ('ic', 'Item_Compost', 150, 10, 'br', None)]}]},
 {'nome': 'PERSONAGEM',
  'cor': '#B388FF',
  'fundo': ('#0c0814', '#241638'),
  'eps': [{'ep': '13',
           'l1': 'MONTE SEU',
           'l2': 'PERSONAGEM',
           'els': [('chip', '+8', 80, -6, 'S', (150, -120)),
                   ('ic', 'Item_Axe', 200, 18, 'tr', None),
                   ('ic', 'Item_Handgun', 180, -10, 'bl', None),
                   ('ic', 'Item_Cigarette', 190, 12, 'br', None)]},
          {'ep': '14',
           'l1': 'NÃO ESTRAGUE',
           'l2': 'SUA COMIDA',
           'els': [('ic', 'Item_Steak', 170, 12, 'tr', None), ('ic', 'Item_SteakOverdone', 150, -10, 'bl', None), ('ic', 'Item_CopperPot_Stew', 150, 8, 'br', None)]},
          {'ep': '15',
           'l1': 'ARRANHÃO QUASE NUNCA',
           'l2': 'VIRA ZUMBI',
           'els': [('ic', 'Status_Bleeding', 120, 6, 'S', (0, -170)),
                   ('ic', 'Item_Bandage', 160, -12, 'tr', None),
                   ('ic', 'Item_Tweezers', 150, 14, 'bl', None),
                   ('ic', 'Item_Splint', 150, -8, 'br', None)]}]},
 {'nome': 'ROTINA',
  'cor': '#FF8A3D',
  'fundo': ('#140a04', '#3a1e0c'),
  'eps': [{'ep': '16',
           'l1': 'ANIMAIS MORREM',
           'l2': 'SE DESCUIDAR',
           'els': [('ic', 'Item_Chicken_HenBrown', 170, -8, 'tr', None),
                   ('ic', 'Item_Chicken_RoosterWhite', 170, 8, 'tl', None),
                   ('ic', 'Item_CowBrown_Calf', 200, -6, 'bl', None),
                   ('ic', 'Item_Bucket_Milk', 140, 10, 'br', None)]},
          {'ep': '17',
           'l1': 'SUA JANELA',
           'l2': 'CHAMA A HORDA',
           'els': [('ic', 'Item_Plank', 200, -14, 'tr', None), ('ic', 'Item_Nails', 150, 10, 'bl', None), ('ic', 'Item_SheetRope', 160, 8, 'br', None)]},
          {'ep': '18',
           'l1': 'FRIO E CALOR',
           'l2': 'TE DERRUBAM',
           'fx': 'chuva',
           'els': [('ic', 'Status_TemperatureLow', 130, -6, 'S', (0, -200)),
                   ('ic', 'Status_Wet', 120, 8, 'tl', None),
                   ('ic', 'Status_TemperatureHot', 120, -8, 'tr', None),
                   ('ic', 'Item_Sweater_Green', 170, 10, 'bl', None),
                   ('ic', 'Item_Radio', 160, -10, 'br', None)]}]}]
GRUPOS.append(dict(nome="HABILIDADES", cor="#2FE3C4", fundo=("#021412", "#0a3a33"), eps=[
    # EP19 é do Bruno (projeto/capa19.html, posição direita); aqui só o EP20, no centro da fileira
    dict(ep="20", l1="DORMIR MAL", l2="TE MATA DEVAGAR", fx="chuva", slot=1, ordem=1, res=[(30, 1370, 1050, 1530)],  # barra de nível da série
         els=[("ic", "Mood_Sleepy", 130, -6, "S", (0, -210)), ("ic", "Item_Pillow", 190, 10, "tr", None),
              ("ic", "Item_PillsSleeping", 160, -10, "tl", None), ("ic", "Item_PillsCaffeine", 150, 8, "br", None)]),
]))
GRUPOS.append(dict(nome="CORPO", cor="#FF4FA3", fundo=("#1a0612", "#3d0b28"), eps=[
    dict(ep="22", l1="SEU BRAÇO", l2="CANSA DE BATER", slot=2, ordem=0, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Mood_Pained", 130, -6, "S", (0, -210)), ("ic", "Item_Axe", 190, 10, "tr", None),
              ("ic", "Status_HeavyLoad", 150, -10, "tl", None), ("ic", "Item_PillsPainkiller", 150, 8, "br", None)]),
    dict(ep="23", l1="PEGAR TUDO", l2="TE MATA", slot=1, ordem=1, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Status_HeavyLoad", 140, -6, "S", (0, -210)), ("ic", "Item_AliceBag", 190, 10, "tr", None),
              ("ic", "Status_MovementRestricted", 150, -10, "tl", None), ("ic", "Item_BigHiking_Green", 160, 8, "br", None)]),
    dict(ep="24", l1="SUA MÃO TREME", l2="E VOCÊ ERRA", slot=0, ordem=2, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Mood_Panicked", 140, -6, "S", (0, -210)), ("ic", "Mood_Stressed", 130, 8, "tl", None),
              ("ic", "Item_PillsBetablocker", 160, 10, "tr", None), ("ic", "Item_Book8", 150, -8, "br", None)]),
]))
GRUPOS.append(dict(nome="MOODLES", cor="#7A86FF", fundo=("#080a1f", "#1b2160"), eps=[
    dict(ep="25", l1="ATÉ O TÉDIO", l2="É PERIGOSO", slot=2, ordem=0, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Mood_Bored", 130, -6, "S", (0, -210)), ("ic", "Mood_Sad", 130, 8, "tl", None),
              ("ic", "Item_Book", 180, 10, "tr", None), ("ic", "Item_PillsAntidepressant", 150, -8, "br", None)]),
    dict(ep="26", l1="VOCÊ COME E", l2="AINDA EMAGRECE", slot=1, ordem=1, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Status_Hunger", 140, -6, "S", (0, -210)), ("ic", "Item_Butter", 160, 10, "tr", None),
              ("ic", "Item_BerryBlue", 160, -10, "tl", None), ("ic", "Item_Lard", 150, 8, "br", None)]),
    dict(ep="27", l1="UM ESPIRRO", l2="CHAMA A HORDA", slot=0, ordem=2, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Mood_Ill", 140, -6, "S", (0, -210)), ("ic", "Item_Tissue", 160, 10, "tr", None),
              ("ic", "Item_CommonMallow", 160, -10, "tl", None), ("ic", "Status_Wet", 130, 8, "br", None)]),
]))
GRUPOS.append(dict(nome="ESTAÇÕES", cor="#E8D93A", fundo=("#141204", "#3a3410"), eps=[
    # EP28–30 (Agricultura, Animais, Pesca): faixa de 12 meses atravessando a fileira; brotos crescem da direita (EP28) para a esquerda (EP30)
    dict(ep="28", l1="SUA HORTA", l2="VAI MORRER", slot=2, ordem=0, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Seeds_Potato", 140, -6, "S", (0, -210)), ("ic", "Item_Tomato", 170, 10, "tr", None),
              ("ic", "Item_Cabbage", 160, -10, "tl", None), ("ic", "Item_Carrots", 150, 8, "br", None)]),
    # EP29 Animais (produção): centro (2º publicado)
    dict(ep="29", l1="ELAS PODEM", l2="MORRER", slot=1, ordem=1, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Egg", 160, -6, "S", (0, -210)), ("ic", "Item_Cheese", 160, 10, "tr", None),
              ("ic", "Item_Chicken", 160, -10, "tl", None), ("ic", "Item_Butter", 150, 8, "br", None)]),
    # EP30 Pesca: esquerda (3º publicado, o mais novo)
    dict(ep="30", l1="O PEIXE NÃO", l2="VAI MORDER", slot=0, ordem=2, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Fish_Catfish", 160, -8, "S", (0, -210)), ("ic", "Item_Worm", 150, 10, "tr", None),
              ("ic", "Item_FishHook", 150, -10, "tl", None), ("ic", "Item_Fish_Bluegill", 170, 8, "br", None)]),
]))
GRUPOS.append(dict(nome="ATRAÇÃO", cor="#D6DEFF", fundo=("#090b14", "#2a3050"), eps=[
    # EP31–33 (Helicóptero, Fogo, Cadáveres): o que atrai zumbis. Anéis de barulho saem do EP31 (direita) e se espalham até o EP33 (esquerda)
    dict(ep="31", l1="O HELICÓPTERO", l2="CHAMA TODOS", slot=2, ordem=0, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Radio", 170, -6, "S", (0, -210)), ("ic", "Item_WalkieTalkieCivilian", 150, 10, "tr", None),
              ("ic", "Item_WalkieTalkieCivilian2", 150, -10, "tl", None), ("ic", "Item_Headphones", 150, 8, "br", None)]),
    # EP32 Fogo: centro (2º publicado)
    dict(ep="32", l1="FOGÃO ACESO", l2="ADEUS BASE", slot=1, ordem=1, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Mood_Panicked", 140, -6, "S", (0, -210)), ("ic", "Item_Extinguisher", 160, 10, "tr", None),
              ("ic", "Item_Sandbag", 160, -10, "tl", None), ("ic", "Item_Bucket_Water", 150, 8, "br", None)]),
]))
# EP33 Cadáveres: esquerda (3º publicado, o mais novo)
GRUPOS[-1]["eps"].append(dict(ep="33", l1="ZUMBI MORTO", l2="AINDA MATA", slot=0, ordem=2, res=[(30, 1370, 1050, 1530)],
     els=[("ic", "Mood_NoxiousSmell", 150, -6, "S", (0, -210)), ("ic", "Item_Shovel", 160, 10, "tr", None),
          ("ic", "Item_Petrol", 150, -10, "tl", None), ("ic", "Item_GasMask", 150, 8, "br", None)]))
# EP34–36: ESTOQUE (o que garante a reserva). EP35 Conservas: centro (2º publicado)
GRUPOS.append(dict(nome="ESTOQUE", cor="#F0965A", fundo=("#170b04", "#42220e"), eps=[
    dict(ep="35", l1="SEU REPOLHO", l2="APODRECE", slot=1, ordem=1, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_JarGreen", 170, -6, "S", (0, -210)), ("ic", "Item_JarLid", 150, 10, "tr", None),
              ("ic", "Item_Vinegar", 150, -10, "tl", None), ("chip", "4 DIAS", 96, 6, "br", None)]),
]))
# EP34 Sementes: direita (1º publicado)
GRUPOS[-1]["eps"].insert(0, dict(ep="34", l1="TOMATE PODRE", l2="VIRA HORTA", slot=2, ordem=0, res=[(30, 1370, 1050, 1530)],
     els=[("ic", "Item_Seeds_Tomato", 170, -6, "S", (0, -210)), ("ic", "Item_Potato", 150, 10, "tr", None),
          ("ic", "Item_KnifeParing", 150, -10, "tl", None), ("chip", "1 = 1", 96, 6, "br", None)]))
# EP36 Armadilhas: esquerda (3º publicado, o mais novo)
GRUPOS[-1]["eps"].append(dict(ep="36", l1="SUA ARMADILHA", l2="SÓ PEGA LONGE", slot=0, ordem=2, res=[(30, 1370, 1050, 1530)],
     els=[("ic", "Item_Carrots", 160, -6, "S", (0, -210)), ("ic", "Item_Squirrel", 150, 10, "tr", None),
          ("ic", "Item_Mousetrap", 150, -10, "tl", None), ("chip", "19H–5H", 96, 6, "br", None)]))
# EP37–39: OFÍCIO (aprovado pelo Jose em 06/12). EP38 Abate: centro (2º publicado)
GRUPOS.append(dict(nome="OFÍCIO", cor="#D98B5F", fundo=("#160b06", "#40200f"), eps=[
    dict(ep="38", l1="NO CHÃO PERDE", l2="CARNE E COURO", slot=1, ordem=1, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_MeatHook", 170, -6, "S", (0, -210)), ("ic", "Item_HuntingKnife", 150, 10, "tr", None),
              ("ic", "Item_Bucket", 150, -10, "tl", None), ("chip", "4,7×", 96, 6, "br", None)]),
]))
# EP40–42: FORJA (ferraria, cerâmica/vidro, armaduras; proposta do Bruno 08/12, aguarda ok do Jose). EP40 Ferraria: direita (1º publicado)
GRUPOS.append(dict(nome="FORJA", cor="#FF7B2E", fundo=("#1a0802", "#4a1a06"), eps=[
    dict(ep="40", l1="SEM A PINÇA", l2="SEM FERRO", slot=2, ordem=0, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_BlacksmithTongs", 170, -6, "S", (0, -210)), ("ic", "Item_IronScrap", 150, 10, "tr", None),
              ("ic", "Item_Charcoal", 150, -10, "tl", None), ("chip", "4 + 4", 96, 6, "br", None)]),
    # EP42 Armadura completa (11/12): esquerda (3º publicado). Gancho = arm-corporais-defesa (80 / 90 nas duas)
    dict(ep="42", l1="PLACAS", l2="NÃO PROTEGEM MAIS", slot=0, ordem=2, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Metal_Cuirass", 160, -8, "tl", None), ("ic", "Item_MetalSheetSmall", 140, 10, "tr", None),
              ("ic", "Mood_Discomfort", 120, 0, "bl", None), ("chip", "80 = 80", 96, 6, "br", None)]),
]))
# EP43–45: EQUIPAMENTO (mochila, roupa, arma; proposta do Bruno 11/12, aguarda ok do Jose). EP43 Mochila: direita (1º publicado)
GRUPOS.append(dict(nome="EQUIPAMENTO", cor="#B9C46A", fundo=("#0d0f05", "#2c3312"), eps=[
    # Gancho = 1ª fala (moc-exemplo-20): 20 de peso guardado viram 3,6 na mochila nas costas
    dict(ep="43", l1="20 DE PESO", l2="VIRA 3,6", slot=2, ordem=0, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_AliceBag", 170, -6, "tl", None), ("ic", "Item_TinCan", 140, 10, "tr", None),
              ("ic", "Item_Garbagebag", 130, -8, "bl", None), ("chip", "20 → 3,6", 96, 6, "br", None)]),
    # EP45 Arma (esquerda, 3º publicado). Gancho = 1ª fala (armcc-desgaste-exemplos): Pé de Cabra aguenta 1.050 golpes, Katana só 150
    dict(ep="45", l1="PÉ DE CABRA 1.050", l2="KATANA SÓ 150", slot=0, ordem=2, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Crowbar", 170, -10, "tl", None), ("ic", "Item_Katana", 170, 12, "tr", None),
              ("chip", "1.050 × 150", 96, 6, "br", None)]),
]))
# EP46–48: DESPENSA (prazos da comida; proposta do Bruno 14/12, aguarda ok do Jose). EP46 Pote aberto: direita (1º publicado)
GRUPOS.append(dict(nome="DESPENSA", cor="#E8C547", fundo=("#120e03", "#3a300c"), eps=[
    # Gancho = virada do roteiro (cons-abrir + cons-vegetais): aberto, o pote apodrece antes do tomate cru (4 × 12 dias)
    dict(ep="46", l1="POTE ABERTO", l2="PERDE PRO TOMATE", slot=2, ordem=0, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_CannedTomatoOpen", 170, -6, "tl", None), ("ic", "Item_Tomato", 150, 10, "tr", None),
              ("chip", "4 DIAS × 12", 96, 6, "br", None)]),
    # EP47 Abate (centro, 2º publicado). Gancho = 1ª fala (aba-nivel-corte): com Abate 0 toda carne sai Corte Ruim; chip = XP por pedaço do maior e do menor (aba-xp-animal)
    dict(ep="47", l1="ABATE 0", l2="SÓ CORTE RUIM", slot=1, ordem=1, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_CowBlack_Dead", 170, -8, "tl", None), ("ic", "Item_Chicken_HenBrown_Dead", 150, 10, "tr", None),
              ("chip", "25 × 7 XP", 96, 6, "br", None)]),
    # EP48 Sementes (esquerda, 3º publicado). Gancho = 1ª fala (sem-pacote): bem usado, o pacote nunca acaba; chip = a conta que fecha o ciclo (sem-paga)
    dict(ep="48", l1="1 PACOTE", l2="NUNCA ACABA", slot=0, ordem=2, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Seeds_Lettuce", 170, -6, "tl", None), ("ic", "Item_Cabbage", 150, 10, "tr", None),
              ("chip", "5 → 5", 96, 6, "br", None)]),
]))
# EP49–51: DETALHE, as regras escondidas (pesca na chuva, couro no frio, curativo sujo; proposta do Bruno 15/12, aguarda ok do Jose). EP49 Pesca na chuva: direita (1º publicado)
GRUPOS.append(dict(nome="DETALHE", cor="#5CC6E8", fundo=("#03101a", "#0b3048"), eps=[
    # Gancho = 1ª fala (pesca-chance): chuva + anzol de verdade = morde sempre; chip = os dois multiplicadores (×1,2 ×1,2)
    dict(ep="49", l1="CHUVA + ANZOL", l2="MORDE SEMPRE", fx="chuva", slot=2, ordem=0, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_FishHook", 150, -8, "tl", None), ("ic", "Item_bobber", 140, 10, "tr", None),
              ("chip", "×1,2 ×1,2", 96, 6, "br", None)]),
    # EP50 Couro no frio (centro, 2º publicado). Gancho = 1ª fala (cou-secar-prazo): a 0 °C não seca; suporte com couro (sprite do jogo) e chip = o cômodo aquecido
    dict(ep="50", l1="COURO NA NEVE", l2="NUNCA SECA", slot=1, ordem=1, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Suporte_M", 290, -8, "tl", None), ("ic", "Status_TemperatureLow", 140, 10, "tr", None),
              ("chip", "CASA 22 °C", 96, 6, "br", None)]),
    # EP51 (esquerda, 3º): virada do roteiro (não arranque) + selo da regra esterilizado = risco zero
    dict(ep="51", l1="NÃO ARRANQUE", l2="CURATIVO SUJO", fx="chuva", slot=0, ordem=2, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_BandageDirty", 160, -8, "tl", None), ("ic", "Item_Pot", 140, 10, "tr", None),
              ("chip", "RISCO 0", 96, 6, "br", None)]),
]))
# EP52–54: CAÇA (proposta do Bruno 16/12, aguarda ok do Jose). EP52 Armadilha: direita (1º publicado). Gancho = 1ª fala (arm-longe); chip = arm-distancia
GRUPOS.append(dict(nome="CAÇA", cor="#FF6F61", fundo=("#160806", "#3c140e"), eps=[
    dict(ep="52", l1="PERTO DE CASA", l2="NÃO PEGA", slot=2, ordem=0, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_TrapBox", 170, -8, "tl", None), ("ic", "Item_Carrots", 150, 10, "tr", None),
              ("chip", "80 QUADRADOS", 76, 6, "br", None)]),
    # EP53 Batata: centro. Gancho = 1ª fala (bat-colheita); chip = o melhor mês (bat-meses)
    dict(ep="53", l1="UMA BATATA", l2="VIRA ATÉ 9", slot=1, ordem=1, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Potato", 170, -8, "tl", None), ("ic", "Item_HandShovel", 150, 10, "tr", None),
              ("chip", "\u00a0MARÇO\u00a0", 76, 6, "br", None)]),
    # EP54 (esquerda, 3º): virada do roteiro (barr-tabuas-soma × barr-resistencia); chip = os dois valores
    dict(ep="54", l1="4 TÁBUAS", l2="MAIS QUE BARRA", slot=0, ordem=2, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Plank", 170, -8, "tl", None), ("ic", "Item_MetalBar", 150, 10, "tr", None),
              ("chip", "4.000", 90, -6, "bl", None)]),
]))
# EP55–57: PRAZO (proposta 17/12, aguarda ok). EP55 Abate: direita (1º publicado). Gancho = 1ª fala (aba-tempo-metade); chip = as 26 horas
GRUPOS.append(dict(nome="PRAZO", cor="#E86BB5", fundo=("#160611", "#3b1030"), eps=[
    dict(ep="55", l1="DEIXOU PRA AMANHÃ?", l2="METADE SUMIU", slot=2, ordem=0, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Pocketwatch", 160, -8, "tl", None), ("ic", "Item_DeerMale_Dead", 160, 10, "tr", None),
              ("chip", "26 HORAS", 96, 6, "br", None)]),
    dict(ep="56", l1="PODRE VIRA", l2="MINHOCA", slot=1, ordem=1, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_TomatoRotten", 160, -8, "tl", None), ("ic", "Item_Worm", 160, 10, "tr", None),
              ("chip", "2 MINHOCAS", 90, 6, "br", None)]),
    dict(ep="57", l1="A ISCA SOME", l2="SEM BICHO NENHUM", slot=0, ordem=2, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_TrapSnare", 160, -8, "tl", None), ("ic", "Item_Carrots", 160, 10, "tr", None),
              ("chip", "7 EM 10", 96, 6, "br", None)]),
]))
# EP58–60: PACIÊNCIA (proposta do Bruno; aguarda ok do Jose): ler, criar e pescar = esperar. Motivo: barra de progresso de ação do jogo
# enchendo da direita (EP58, 1º publicado) para a esquerda. EP58 Livro: direita; EP59 Cercado: centro; EP60 Peixe: esquerda
GRUPOS.append(dict(nome="PACIÊNCIA", cor="#8EC5FF", fundo=("#060d18", "#12294a"), eps=[
    dict(ep="58", l1="30% LIDO", l2="BÔNUS ZERO", slot=2, ordem=0, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Book8", 160, -8, "tl", None), ("ic", "Item_Hammer", 160, 10, "tr", None),
              ("chip", "LIGA EM 40%", 90, 6, "br", None)]),
    # EP59 Cercado: centro. Gancho = 1ª fala (anim-cercado-lento); chip = o mínimo da vaca (anim-vaca-vida); fita métrica = medir o cercado
    dict(ep="59", l1="CERCADO PEQUENO", l2="8× MAIS DEVAGAR", slot=1, ordem=1, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_MeasuringTape", 150, -8, "tl", None), ("ic", "Item_CowSpotted_Calf", 160, 10, "tr", None),
              ("chip", "VACA 80", 96, 6, "br", None)]),
    # EP60 Peixe: esquerda. Gancho = 1ª fala (xp-pesca: robalo de 30 cm = 60 de XP; xp-bonus-inicial: sem bônus ×0,25 = 15); chip = o selo da
    # virada do roteiro (sem bônus de Pesca, a XP vale ¼); robalo e vara do jogo nos ícones; herói e chip inteiros acima da barra da linha-base (area/res), como na EP59
    dict(ep="60", l1="VALIA 60 DE XP", l2="GANHOU SÓ 15", slot=0, ordem=2, area=(30, 600, 1050, 1268), res=[(30, 1370, 1050, 1530), (0, 1270, 1080, 1370)],
         els=[("ic", "Item_FishBass", 160, -8, "tl", None), ("ic", "Item_FishingRod", 150, 10, "tr", None),
              ("chip", "SEM BÔNUS ×¼", 84, 6, "br", None)]),
]))
# EP61–63: EVOLUÇÃO (proposta do Bruno; aguarda ok do Jose). Motivo: degraus de nível cada vez mais altos, da direita (EP61, 1º publicado) para a esquerda
GRUPOS.append(dict(nome="EVOLUÇÃO", cor="#FFD166", fundo=("#141003", "#3d2f08"), eps=[
    # EP61 Nível: direita. Gancho = virada do roteiro (perso-forca-aptidao-inicial, xp-fisico-ponto-partida); chip = o preço do nível seis (hab-xp-nivel)
    dict(ep="61", l1="NÍVEL 5 NÃO", l2="É METADE", slot=2, ordem=0, area=(30, 600, 1050, 1235), res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Axe", 160, -8, "tl", None), ("ic", "Item_DuffelBag_Green", 160, 10, "tr", None),
              ("chip", "30.000 XP", 90, 6, "br", None)]),
    # EP62 Exercício: centro. Gancho = virada do roteiro (exe-forca-por-folego); chip = a condição dela (mesmo fôlego gasto); ícones Haltere e fôlego (moodle do jogo)
    dict(ep="62", l1="FLEXÃO GANHA", l2="DO HALTERE", slot=1, ordem=1, area=(30, 600, 1050, 1235), res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Dumbbell", 160, -8, "tl", None), ("ic", "Status_DifficultyBreathing", 160, 10, "tr", None),
              ("chip", "\u00a0MESMO FÔLEGO\u00a0", 76, 6, "br", None)]),
    # EP63 Revista: esquerda. Gancho = virada do roteiro (rec-revista-mao: com a revista no inventário, a receita aprendida pede 1 nível a menos); chip = Ferraria 0 e já saem 10 pregos (rec-pregos)
    dict(ep="63", l1="REVISTA VALE", l2="1 NÍVEL", slot=0, ordem=2, area=(30, 600, 1050, 1235), res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_MagazineBlacksmith1", 160, -8, "tl", None), ("ic", "Item_Nails", 160, 10, "tr", None),
              ("chip", "0 → 10 PREGOS", 80, 6, "br", None)]),
]))
# EP64–66: COMIDA (proposta do Bruno; aguarda ok do Jose). Cogumelo, prato montado e comida estragando. Motivo: bolhas de panela subindo, mais cheias da direita (EP64) para a esquerda
GRUPOS.append(dict(nome="COMIDA", cor="#C77DFF", fundo=("#0e0616", "#2c1247"), eps=[
    # EP64 Cogumelo: direita. Gancho = 1ª fala (cog-veneno-chance: 4 em 10 no começo); chip = a virada (cog-tipos-iguais, cog-veneno-sorteio: o tipo não diz nada)
    dict(ep="64", l1="4 EM CADA 10", l2="TÊM VENENO", slot=2, ordem=0, area=(30, 600, 1050, 1235), res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_MushroomGeneric1", 160, -8, "tl", None), ("ic", "Item_Magazine_Survival1", 160, 10, "tr", None),
              ("chip", "OLHAR NÃO AJUDA", 76, 6, "br", None)]),
    # EP65 Ensopado: centro. Gancho = virada do roteiro (prato-limite-nivel: Culinária 0, do 4º ingrediente em diante o prato perde); chip = a condição dela
    dict(ep="65", l1="PARE NO", l2="3º INGREDIENTE", slot=1, ordem=1, area=(30, 600, 1050, 1235), res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_CannedCornOpen", 160, -8, "tl", None), ("ic", "Mood_Sad", 160, 10, "tr", None),
              ("chip", "CULINÁRIA 0", 84, 6, "br", None)]),
    # EP66 Comida estragando: esquerda. Gancho = 1ª fala (40 carnes); chip = a causa (ene-corte-luz: sem energia, descongela e volta a envelhecer)
    dict(ep="66", l1="40 CARNES", l2="VÃO APODRECER", slot=0, ordem=2, area=(30, 600, 1050, 1235), res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_BeefLoinRotten", 160, -8, "tl", None), ("ic", "Item_LightBulb", 160, 10, "tr", None),
              ("chip", "SEM ENERGIA", 76, 6, "br", None)]),
]))
# EP67–69: SEM FIM (série "Comida que não acaba"; proposta 26/12, aguarda ok). Motivo: anéis em elo na linha-base, mais fortes da direita (EP67) para a esquerda
GRUPOS.append(dict(nome="SEM FIM", cor="#7FE0A8", fundo=("#04140c", "#0f3b25"), eps=[
    # EP68 Conserva: centro. Gancho = 1ª fala (nasce podre); chip = a causa (cons-idade-herda: o pote herda a idade do vegetal)
    dict(ep="68", l1="A CONSERVA", l2="NASCE PODRE", slot=1, ordem=1, area=(30, 600, 1050, 1235), res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_TomatoRotten", 160, -8, "tl", None), ("ic", "Item_JarLid", 160, 10, "tr", None),
              ("chip", "TOMATE VELHO", 76, 6, "br", None)]),
    # EP69 Ovo e galo: esquerda. Capa do roteiro (a geladeira); chip = o que se perde (anim-galinha-cria: choco de 21 dias)
    dict(ep="69", l1="NA GELADEIRA,", l2="NÃO NASCE PINTINHO", slot=0, ordem=2, area=(30, 600, 1050, 1235), res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Egg", 190, -8, "tl", None), ("ic", "Item_Chicken_Chick", 160, 10, "tr", None),
              ("chip", "21 DIAS PERDIDOS", 72, 6, "br", None)]),
]))
# EP70–72: RENDE MAIS (proposta 27/12, aguarda ok). Motivo: sulcos de horta na linha-base, mais fortes da direita (EP70) para a esquerda
GRUPOS.append(dict(nome="RENDE MAIS", cor="#F2A65A", fundo=("#130a03", "#3a2410"), eps=[
    # EP70 Horta de julho: direita. Gancho = 1ª fala (agr-mes-batata, agr-batata-mes-ruim); chip = a virada (agr-mes-rabanete)
    dict(ep="70", l1="BATATA EM JULHO", l2="MORRE EM AGOSTO", slot=2, ordem=0, area=(30, 600, 1050, 1235), res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Potato", 160, -8, "tl", None), ("ic", "Item_Radish", 160, 10, "tr", None),
              ("chip", "PLANTE RABANETE", 72, 6, "br", None)]),
]))
# EP73–75: SEM FORÇA (proposta 30/12, aguarda ok). Motivo: o mesmo sulco em linha-base. EP73 direita (1º publicado)
GRUPOS.append(dict(nome="SEM FORÇA", cor="#FF5C6C", fundo=("#14060a", "#3d0f18"), eps=[
    # EP73 Moodles: gancho = a virada do vídeo (dois ícones, um quarto do golpe); chip do fato combate-cansaco-dano
    dict(ep="73", l1="DOIS ÍCONES", l2="UM QUARTO DO GOLPE", slot=2, ordem=0, area=(30, 600, 1050, 1235), res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Status_DifficultyBreathing", 170, -8, "tl", None), ("ic", "Mood_Sleepy", 160, 10, "tr", None),
              ("chip", "OS DOIS: 1/4", 72, 6, "br", None)]),
    # EP74 Arranhão, corte e mordida: título = gancho do vídeo
    dict(ep="74", l1="OUTRO ZUMBI", l2="MORDIDA TRIPLA", slot=1, ordem=1, area=(30, 600, 1050, 1235), res=[(30, 1370, 1050, 1530)],
         els=[("chip", "2 JUNTOS", 72, 6, "br", None)]),
    # EP75 Profissão e pontos: capa do roteiro; chip = criacao-pontos-v2 (Soldador custa 4 pontos)
    dict(ep="75", l1="NENHUM TRAÇO", l2="DÁ SOLDAGEM", slot=0, ordem=2, area=(30, 600, 1050, 1235), res=[(30, 1370, 1050, 1530)],
         els=[("ic", "profession_metalworker", 160, -8, "tl", None), ("ic", "profession_tailor", 160, 10, "tr", None),
              ("chip", "−4 PONTOS", 72, 6, "br", None)]),
]))
# EP76–78: PICO (proposta 01/01, aguarda ok). Motivo: curva de zumbis subindo da direita (EP76) para a esquerda, um ponto por semana
GRUPOS.append(dict(nome="PICO", cor="#8FD3F4", fundo=("#05101a", "#0f2c44"), eps=[
    # EP76 Apocalipse ou Surto: capa do roteiro; chip = sbx-pico-dia (dia 20 × 28)
    dict(ep="76", l1="NO SURTO O PICO", l2="CHEGA DIA 20", slot=2, ordem=0, area=(30, 600, 1050, 1235), res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Hammer", 160, -8, "tl", None), ("ic", "Item_Plank", 160, 10, "tr", None),
              ("chip", "8 DIAS ANTES", 72, 6, "br", None)]),
]))
GRUPOS.append(dict(nome="TEASER", cor="#FF8A2A", fundo=("#0d0603", "#2e1407"), marca="DIÁRIO", eps=[
    # Teaser "Diário de sobrevivente" (10/12): capa avulsa, fora dos grupos de 3; no lugar do EP vai NOVO / 3D (anuncia os vídeos em 3D)
    dict(ep="diario", num="3D", rotulo="NOVO", l1="DIA 34", l2="AINDA ESCREVO", slot=0, ordem=0, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Diary2", 160, -8, "tl", None), ("ic", "Item_LighterDisposable", 130, 10, "tr", None), ("ic", "Mood_Scared", 120, 0, "Z3", (0, -170))]),
]))
# Série BASES (vídeo gravado): capa avulsa, fora dos grupos de 3 (Jose, 14/12: "crie uma"); no lugar do EP vai BASES / 01
GRUPOS.append(dict(nome="BASES", cor="#E8453C", fundo=("#140504", "#3d100c"), marca="QUARTEL", eps=[
    # Bases 01 Quartel de Bombeiros de Rosewood (B42). Gancho = título publicado no YouTube; machado e chave inglesa = loot da garagem, vara = lago da base (falas do vídeo)
    dict(ep="bases01", num="01", rotulo="BASES", l1="A MELHOR BASE", l2="DA BUILD 42?", slot=0, ordem=0, res=[(30, 1370, 1050, 1530)],
         els=[("ic", "Item_Axe", 170, -10, "tl", None), ("ic", "Item_FishingRod", 160, 12, "tr", None),
              ("ic", "Item_Wrench", 140, -8, "bl", None)]),
]))
ANCH = {"tl": (150, 680), "tr": (930, 680), "bl": (150, 1440), "br": (640, 1460), "car": (800, 640)}

def fit_font(text, maxw, start, track):
    s = start
    while s > 60:
        f = ImageFont.truetype(FONT, s)
        if FONT.endswith('.woff2'): f.set_variation_by_name('Black')
        w = f.getlength(text) + track * s * (len(text) - 1)
        if w <= maxw: return s
        s -= 2
    return s

def rot_box(w, h, deg):
    a = math.radians(deg); return abs(w * math.cos(a)) + abs(h * math.sin(a)), abs(w * math.sin(a)) + abs(h * math.cos(a))

def layout(e, shrink=1.0):
    os.makedirs(f"{D}/hero", exist_ok=True)
    """devolve posições do herói e de cada elemento + relatório de colisões."""
    raw = Image.open(f"{D}/r3d/{e['ep']}.png"); bb = raw.getbbox(); hero = raw.crop(bb)
    # esmaece bordas cortadas pelo quadro (sombra que encosta na borda do render)
    a = np.asarray(hero.getchannel("A")).astype(float)
    RW, RH = raw.size
    for side, touch in (("l", bb[0] <= 2), ("r", bb[2] >= RW - 2), ("b", bb[3] >= RH - 2)):
        if not touch: continue
        n = 180; ramp = np.linspace(0, 1, n)
        if side == "l": a[:, :n] *= ramp[None, :]
        if side == "r": a[:, -n:] *= ramp[::-1][None, :]
        if side == "b": a[-n:, :] *= ramp[::-1][:, None]
    hero.putalpha(Image.fromarray(a.astype("uint8"))); hero.save(f"{D}/hero/{e['ep']}.png")
    heads = dict(re.findall(r"(\w+):(\d+,\d+)", open(f"{D}/meta/{e['ep']}.txt").read()))
    heads = {k: tuple(map(int, v.split(","))) for k, v in heads.items()}
    # escala máxima do herói dentro da área livre, sem tocar EP/selo
    x0, y0, x1, y1 = e.get("area", SAFE); hw0, hh0 = hero.size   # "area": herói inteiro dentro dela (ex.: acima da barra da linha-base)
    solid = np.asarray(hero.getchannel("A")) > 128
    best = None
    for sc in np.linspace(min((x1 - x0) / hw0, (y1 - y0) / hh0) * shrink, .1, 60):
        w, h = int(hw0 * sc), int(hh0 * sc); sm = np.asarray(Image.fromarray(solid).resize((w, h)))
        cands = sorted([(lx, ty) for lx in range(x0, x1 - w + 1, 15) for ty in range(y0, y1 - h + 1, 15)] or [((W - w) // 2, y0)],
                       key=lambda p: abs(p[0] + w / 2 - W / 2) + .6 * abs(p[1] + h / 2 - (y0 + y1) / 2))
        for left, top in cands:
            if left < 0 or top + h > H: continue
            m = np.zeros((H, W), bool); m[top:top + h, left:left + w] = sm
            if not any(m[b[1]:b[3], b[0]:b[2]].any() for b in RES.values()): best = (sc, left, top, w, h, m); break
        if best: break
    sc, left, top, w, h, m = best
    occ = np.asarray(Image.fromarray(m).filter(ImageFilter.MaxFilter(41))).copy()   # herói + margem de 20 px
    resocc = np.zeros((H, W), bool)
    for b in list(RES.values()) + e.get("res", []): occ[b[1]:b[3], b[0]:b[2]] = True; resocc[b[1]:b[3], b[0]:b[2]] = True
    headocc = np.zeros((H, W), bool); yy, xx = np.mgrid[0:H, 0:W]
    for k in heads:
        hx, hy = left + (heads[k][0] - bb[0]) * sc, top + (heads[k][1] - bb[1] + 60) * sc
        headocc |= (xx - hx) ** 2 + (yy - hy) ** 2 < (110 * sc) ** 2
    P = lambda k: (left + (heads[k][0] - bb[0]) * sc, top + (heads[k][1] - bb[1]) * sc)
    if e['ep'] == "07": heads["car"] = None
    out, rel = [], []
    for kind, name, size, deg, anc, off in e["els"]:
        placed = None
        for k in (1, .85, .7, .58):
            sz = size * k
            if kind == "ic":
                im = Image.open(f"{D}/ic/{name}.png"); ew, eh = sz, sz * im.height / im.width
                if not name.startswith(("Mood_", "Status_")): ew, eh = ew + 56, eh + 56   # moldura de slot do inventário
            elif kind == "tag": ew = eh = sz
            elif kind == "mira": ew = eh = sz + 80
            elif kind == "raio": ew, eh = sz, sz * 1.6
            elif kind == "chip": ew, eh = len(name) * sz * .62 + 50, sz + 34
            elif kind == "olho": ew, eh = sz, sz * .62
            else: ew, eh = sz * .6, sz
            bw, bh = rot_box(ew, eh, deg)
            if anc in heads and heads[anc]: cx, cy = P(anc); cx += off[0]; cy += off[1]
            else: cx, cy = ANCH[anc]
            free_ok = kind in ("mira", "tag")   # mira e números ficam sobre os personagens, mas nunca sobre um rosto
            for r in range(0, 520, 12):
                for t in range(0, 360, 15 if r else 360):
                    px, py = cx + r * math.cos(math.radians(t)), cy + r * math.sin(math.radians(t))
                    bx0, by0, bx1, by1 = int(px - bw / 2), int(py - bh / 2), int(px + bw / 2), int(py + bh / 2)
                    if bx0 < 15 or bx1 > W - 15 or by0 < SAFE[1] - 10 or by1 > SAFE[3] + 5: continue
                    if (resocc if free_ok else occ)[by0:by1, bx0:bx1].any(): continue
                    if free_ok and kind == "tag" and headocc[by0:by1, bx0:bx1].any(): continue
                    placed = (px, py, bx0, by0, bx1, by1); break
                if placed: break
            if placed: break
        if not placed: rel.append(f"EP{e['ep']}: sem espaço para {name or kind} — removido"); continue
        px, py, bx0, by0, bx1, by1 = placed
        occ[max(0, by0 - 14):by1 + 14, max(0, bx0 - 14):bx1 + 14] = True; resocc[max(0, by0 - 14):by1 + 14, max(0, bx0 - 14):bx1 + 14] = True
        out.append(dict(kind=kind, name=name, x=px - ew / 2, y=py - eh / 2, w=ew, h=eh, deg=deg, dist=round(math.hypot(px - cx, py - cy))))
    return dict(hero=(left, top, w, h), els=out, rel=rel)

CSS = ("@font-face{font-family:I;src:url(" + URI(FONT) + ");font-weight:100 900}" + "@font-face{font-family:M;src:url(" + URI(MONO) + ")}") + """
*{margin:0;padding:0;box-sizing:border-box}
body{width:3240px;height:1920px;position:relative;overflow:hidden;font-family:I;font-weight:900;font-optical-sizing:none}
.ab{position:absolute}.c{position:absolute;top:0;width:1080px;height:1920px;overflow:hidden}
.mono{font-family:M;letter-spacing:3px}
.ic{image-rendering:pixelated;filter:drop-shadow(0 12px 0 rgba(0,0,0,.45))}
.slot{border-radius:22px;background:linear-gradient(160deg,rgba(255,255,255,.07),rgba(0,0,0,.35));border:3px solid color-mix(in srgb,var(--c) 55%,transparent);box-shadow:0 14px 0 rgba(0,0,0,.35),inset 0 0 0 3px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center}
.slot .ic{width:calc(100% - 56px);height:calc(100% - 56px);object-fit:contain}
.chuva{inset:0;opacity:.35;background:repeating-linear-gradient(105deg,transparent 0 34px,rgba(220,234,245,.55) 34px 36px,transparent 36px 90px);-webkit-mask:linear-gradient(transparent 12%,#000 35%,#000 80%,transparent)}
.grain{position:absolute;inset:0;opacity:.07;mix-blend-mode:overlay;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='240' height='240' filter='url(%23n)'/></svg>")}
.q{color:var(--c);line-height:1;text-align:center;text-shadow:0 12px 0 #000}
.tag{border-radius:50%;background:var(--c);color:#111;text-align:center;box-shadow:0 0 0 6px #111,0 10px 0 6px rgba(0,0,0,.4)}
.mira{border:8px solid var(--c);border-radius:50%}
.mira:before,.mira:after{content:"";position:absolute;background:var(--c)}
.mira:before{left:50%;top:-40px;width:8px;height:calc(100% + 80px);margin-left:-4px}.mira:after{top:50%;left:-40px;height:8px;width:calc(100% + 80px);margin-top:-4px}
.chip{background:var(--c);color:#111;text-align:center;border-radius:18px;box-shadow:0 0 0 6px #111,0 12px 0 6px rgba(0,0,0,.4)}
.olho{border:10px solid var(--c);border-radius:50%/50%;background:#111c;filter:drop-shadow(0 12px 0 rgba(0,0,0,.45))}
.olho i{position:absolute;left:50%;top:50%;width:38%;height:62%;margin:-31% 0 0 -19%;border-radius:50%;background:var(--c)}
.olho b{position:absolute;left:-12%;top:46%;width:124%;height:10px;background:#EFE5CF;transform:rotate(-24deg);box-shadow:0 0 0 6px #111}
.raio{background:#FFB020;clip-path:polygon(55% 0,0 58%,42% 58%,30% 100%,100% 38%,58% 38%,78% 0);filter:drop-shadow(0 12px 0 rgba(0,0,0,.45))}
"""


def motivo(nome, cor):
    """Fundo contínuo da fileira (3240x1920): motivo geométrico minimalista próprio de cada grupo, atravessando as 3 capas.
    Desenhado com brilho suave (cópia desfocada por baixo) e esmaecido sob o título."""
    W3, P, TOP = 3240, [], []
    def L(x1, y1, x2, y2, w=4, o=.3, extra=""):
        P.append(f'<line x1="{x1:.0f}" y1="{y1:.0f}" x2="{x2:.0f}" y2="{y2:.0f}" stroke="{cor}" stroke-width="{w}" opacity="{o}" stroke-linecap="round" {extra}/>')
    poly = lambda pts, w, o, extra="": P.append(f'<polyline points="{" ".join(f"{a:.0f},{b:.0f}" for a, b in pts)}" fill="none" stroke="{cor}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" opacity="{o}" {extra}/>')
    if nome == "DIA 1":            # amanhecer: sol nascendo no horizonte, raios e faixas
        hz = 1330
        P.append(f'<defs><clipPath id="ac"><rect x="0" y="0" width="{W3}" height="{hz}"/></clipPath>'
                 f'<radialGradient id="sol" cx="1620" cy="{hz}" r="560" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="{cor}" stop-opacity=".28"/><stop offset="1" stop-color="{cor}" stop-opacity="0"/></radialGradient></defs>')
        P.append(f'<circle cx="1620" cy="{hz}" r="560" fill="url(#sol)" clip-path="url(#ac)"/>')
        for r, o, w in [(560, .6, 8), (720, .32, 4), (900, .18, 3), (1100, .1, 3)]:
            P.append(f'<circle cx="1620" cy="{hz}" r="{r}" fill="none" stroke="{cor}" stroke-width="{w}" opacity="{o}" clip-path="url(#ac)"/>')
        for k in range(18):
            a = math.pi * (k + .5) / 18; ln = 120 if k % 2 else 70
            L(1620 - math.cos(a) * 1180, hz - math.sin(a) * 1180, 1620 - math.cos(a) * (1180 + ln), hz - math.sin(a) * (1180 + ln), 6, .4)
        for k, gap in enumerate([0, 22, 52, 94, 148, 214, 292]):
            L(-20, hz + gap, W3 + 20, hz + gap, max(1.5, 7 - k), .55 - k * .07)
    elif nome == "SOBREVIVA":      # batimento: linha de ECG contínua, um pulso por capa
        y = 1270; pts = [(-20, y)]; picos = []
        for cx in (300, 1380, 2460):
            pts += [(cx - 140, y), (cx - 95, y - 38), (cx - 55, y + 52), (cx - 12, y - 330), (cx + 38, y + 160), (cx + 82, y), (cx + 200, y), (cx + 245, y - 60), (cx + 300, y)]
            picos.append((cx - 12, y - 330))
        pts.append((W3 + 20, y)); poly(pts, 7, .7)
        for px, py in picos: P.append(f'<circle cx="{px}" cy="{py}" r="12" fill="{cor}" opacity=".9"/><circle cx="{px}" cy="{py}" r="28" fill="none" stroke="{cor}" stroke-width="3" opacity=".45"/>')
        for i in range(27):
            x, yy = 120 + (i % 9) * 370, 700 + (i // 9) * 300 + (i % 2) * 80
            L(x - 13, yy, x + 13, yy, 4, .16); L(x, yy - 13, x, yy + 13, 4, .16)
    elif nome == "PERIGO":         # fita de alerta diagonal (com trecho listrado) + triângulos de aviso
        x0, y0, x1, y1 = -100, 1720, W3 + 100, 540
        for k in range(7):
            o = k * 30; L(x0, y0 - o, x1, y1 - o, 5 if k in (0, 6) else 2, .45 if k in (0, 6) else .16)
        ang = math.atan2(y1 - y0, x1 - x0); ux, uy = math.cos(ang), math.sin(ang)
        for c in (700, 1950, 3200):                           # trechos de fita listrada, um por capa
            for j in range(9):
                d = c + j * 46; bx, by = x0 + ux * d, y0 + uy * d
                P.append(f'<polygon points="{bx:.0f},{by:.0f} {bx + ux * 22:.0f},{by + uy * 22:.0f} {bx + ux * 22 + 30:.0f},{by + uy * 22 - 180:.0f} {bx + 30:.0f},{by - 180:.0f}" fill="{cor}" opacity=".18"/>')
        for cx, cy, r, rot, o in [(2830, 760, 150, 8, .6), (1950, 1440, 105, -12, .5), (430, 1190, 130, 18, .55)]:
            pts = " ".join(f"{cx + r * math.cos(math.radians(rot - 90 + 120 * j)):.0f},{cy + r * math.sin(math.radians(rot - 90 + 120 * j)):.0f}" for j in range(3))
            P.append(f'<polygon points="{pts}" fill="none" stroke="{cor}" stroke-width="7" stroke-linejoin="round" opacity="{o}"/>')
            P.append(f'<g transform="rotate({rot} {cx} {cy})"><rect x="{cx - 6}" y="{cy - r * .35:.0f}" width="12" height="{r * .45:.0f}" rx="6" fill="{cor}" opacity="{o}"/><circle cx="{cx}" cy="{cy + r * .25:.0f}" r="7" fill="{cor}" opacity="{o}"/></g>')
    elif nome == "BASE":           # planta isométrica + um lote por capa, crescendo para a esquerda (3º)
        t = math.tan(math.radians(26.565))
        for k in range(-30, 60):
            x = k * 150; L(x, 620, x + 1100 / t, 1720, 2, .12); L(x, 1720, x + 1100 / t, 620, 2, .12)
        for cx, s_ in ((540, 450), (1620, 340), (2700, 240)):
            cy = 1250
            for f, o, w in [(1, .75, 7), (1.25, .25, 3)]:
                q = s_ * f; P.append(f'<polygon points="{cx},{cy - q / 2:.0f} {cx + q:.0f},{cy} {cx},{cy + q / 2:.0f} {cx - q:.0f},{cy}" fill="{cor}" fill-opacity="{.09 if f == 1 else 0}" stroke="{cor}" stroke-width="{w}" stroke-linejoin="round" opacity="{o}"/>')
            for dx, dy in ((0, -s_ / 2), (s_, 0), (0, s_ / 2), (-s_, 0)):
                P.append(f'<circle cx="{cx + dx:.0f}" cy="{cy + dy:.0f}" r="9" fill="{cor}" opacity=".85"/>')
    elif nome == "PERSONAGEM":     # evolução: losangos de nível ligados por uma linha + trilha de habilidade
        cs = [(2700, 300), (1620, 420), (540, 560)]
        poly([(c, 1150) for c, _ in cs][::-1], 3, .35, 'stroke-dasharray="2 18"')
        for cx, sz in cs:
            for k, o, w in [(0, .6, 7), (70, .25, 3), (140, .12, 3)]:
                q = sz + k; P.append(f'<rect x="{cx - q / 2:.0f}" y="{1150 - q / 2:.0f}" width="{q:.0f}" height="{q:.0f}" fill="{cor}" fill-opacity="{.07 if k == 0 else 0}" stroke="{cor}" stroke-width="{w}" opacity="{o}" transform="rotate(45 {cx} 1150)"/>')
            P.append(f'<circle cx="{cx}" cy="{1150 - sz * .707:.0f}" r="10" fill="{cor}" opacity=".9"/>')
        for slot, cheios in [(0, 14), (1, 9), (2, 4)]:          # trilha fora da máscara (fica no topo)
            for j in range(17):
                x = slot * 1080 + 236 + j * 46
                TOP.append(f'<rect x="{x}" y="232" width="30" height="30" fill="{cor if j < cheios else "none"}" stroke="{cor}" stroke-width="3" opacity="{.8 if j < cheios else .35}"/>')
    elif nome == "ROTINA":         # ciclo do dia: onda contínua, sol nos picos, lua minguante nos vales
        f = lambda x: 1150 - 230 * math.sin((x - 270) / 2160 * 2 * math.pi * 1.5)
        poly([(x, f(x)) for x in range(-40, W3 + 41, 16)], 6, .6)
        P.append(f'<line x1="0" y1="1150" x2="{W3}" y2="1150" stroke="{cor}" stroke-width="3" stroke-dasharray="3 22" opacity=".4"/>')
        per = 2160 / 1.5
        for k in range(-1, 6):
            xp = 270 + per / 4 + k * per / 2
            if not 40 < xp < W3 - 40: continue
            yp = f(xp)
            if yp < 1150:
                P.append(f'<circle cx="{xp:.0f}" cy="{yp:.0f}" r="34" fill="{cor}" opacity=".85"/>')
                for j in range(8):
                    a = j * math.pi / 4; L(xp + math.cos(a) * 52, yp + math.sin(a) * 52, xp + math.cos(a) * 72, yp + math.sin(a) * 72, 5, .6)
            else:
                P.append(f'<path d="M {xp - 10:.0f} {yp - 34:.0f} A 34 34 0 1 0 {xp - 10:.0f} {yp + 34:.0f} A 26 34 0 1 1 {xp - 10:.0f} {yp - 34:.0f} Z" fill="{cor}" opacity=".8"/>')
        for x in range(60, W3, 120): L(x, 1388, x, 1408 if x % 360 else 1422, 3, .35)
    elif nome == "CORPO":          # fibras de esforço: barras verticais que perdem altura da direita (EP22) para a esquerda
        n = 54
        for i in range(n):
            x = 30 + i * (W3 - 60) / (n - 1); t = i / (n - 1)
            h = 70 + 520 * (t ** 1.15) + 40 * math.sin(i * 1.7)
            o = .25 + .5 * t
            L(x, 1330 - h, x, 1330, 9, o)
            L(x, 1345, x, 1345 + h * .22, 9, o * .35)
        P.append(f'<line x1="0" y1="1337" x2="{W3}" y2="1337" stroke="{cor}" stroke-width="3" opacity=".5"/>')
        for cx in (2700, 1620, 540):
            P.append(f'<circle cx="{cx}" cy="1337" r="16" fill="{cor}" opacity=".9"/><circle cx="{cx}" cy="1337" r="38" fill="none" stroke="{cor}" stroke-width="3" opacity=".4"/>')
    elif nome == "MOODLES":        # anéis ocos que crescem da esquerda para a direita: humor em queda ao longo da fileira
        n = 13
        for i in range(n):
            t = i / (n - 1); cx = 120 + i * (W3 - 240) / (n - 1)
            cy = 1180 + 140 * (1 - t); r = 40 + 105 * t
            P.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{cor}" stroke-width="{4 + 6 * t}" opacity="{.25 + .5 * t}"/>')
            if i < n - 1:
                t2 = (i + 1) / (n - 1); cx2 = 120 + (i + 1) * (W3 - 240) / (n - 1); cy2 = 1180 + 140 * (1 - t2)
                P.append(f'<line x1="{cx}" y1="{cy}" x2="{cx2}" y2="{cy2}" stroke="{cor}" stroke-width="3" opacity=".35"/>')
        P.append(f'<line x1="0" y1="1337" x2="{W3}" y2="1337" stroke="{cor}" stroke-width="3" opacity=".4"/>')
    elif nome == "ESTOQUE":        # despensa: duas prateleiras contínuas com potes que se acumulam do EP34 (direita) para o EP36 (esquerda)
        for y, passo, o in ((1100, 190, .22), (1337, 150, .42)):
            L(0, y, W3, y, 7, o + .15)
            n = int(W3 // passo)
            for k in range(n):
                x = W3 - (k + .5) * passo; t = k / n
                if (k * 7 + y) % 10 > 3 + 7 * t: continue
                h = 82 + (k % 3) * 14; op = o * (.65 + .35 * t)
                P.append(f'<rect x="{x - 34:.0f}" y="{y - h - 6}" width="68" height="{h}" rx="16" fill="{cor}" fill-opacity=".10" stroke="{cor}" stroke-width="4" opacity="{op:.2f}"/>')
                P.append(f'<rect x="{x - 28:.0f}" y="{y - h - 24}" width="56" height="16" rx="5" fill="{cor}" opacity="{op:.2f}"/>')
    elif nome == "FORJA":          # faíscas da bigorna: brasas quadradas (pixel) subindo da linha-base; o calor cresce do EP40 (direita) para o EP42 (esquerda)
        L(0, 1337, W3, 1337, 5, .5)
        for k in range(150):
            t = ((k * 0.6180339) % 1); x = 20 + t * (W3 - 40); heat = .35 + .65 * (1 - x / W3)
            if (k * 37) % 100 > 40 + 60 * heat: continue
            h = 30 + ((k * 53) % 100) / 100 * 430 * heat; sz = 8 + (k % 3) * 5; o = .2 + .55 * heat * (1 - h / 520)
            P.append(f'<rect x="{x - sz / 2:.0f}" y="{1325 - h - sz:.0f}" width="{sz}" height="{sz}" fill="{cor}" opacity="{max(.12, o):.2f}"/>')
            if k % 4 == 0: L(x, 1325 - h, x + 6, 1325 - h - 26, 3, max(.1, o * .6))
    elif nome == "EQUIPAMENTO":    # barra de carga do inventário: blocos que enchem da direita (EP43) para a esquerda (EP45), com a linha de limite
        L(0, 1337, W3, 1337, 5, .45)
        n = 54
        for k in range(n):
            x = W3 - (k + .5) * (W3 / n); t = k / (n - 1); h = 40 + 260 * (1 - abs(((k * 0.37) % 1) - .5)) * (.35 + .65 * t)
            o = .16 + .34 * t
            P.append(f'<rect x="{x - 20:.0f}" y="{1325 - h:.0f}" width="40" height="{h:.0f}" rx="4" fill="{cor}" fill-opacity="{o * .35:.2f}" stroke="{cor}" stroke-width="3" opacity="{o:.2f}"/>')
        L(0, 905, W3, 905, 3, .35, 'stroke-dasharray="18 14"')
    elif nome == "DESPENSA":       # calendário de prazos: fileira contínua de quadrados de dia; riscados (vencidos) crescem da direita (EP46) para a esquerda (EP48)
        L(0, 1337, W3, 1337, 5, .45)
        n = 40; passo = W3 / n
        for k in range(n):
            x = W3 - (k + .5) * passo; t = k / (n - 1)
            for r, y in enumerate((1090, 1200)):
                o = .18 + .32 * t; q = 64
                P.append(f'<rect x="{x - q / 2:.0f}" y="{y:.0f}" width="{q}" height="{q}" rx="6" fill="{cor}" fill-opacity="{o * .3:.2f}" stroke="{cor}" stroke-width="3" opacity="{o:.2f}"/>')
                if (k * 7 + r * 3) % 10 < 2 + 6 * t:
                    L(x - 20, y + 20, x + 20, y + q - 20, 5, o + .1); L(x + 20, y + 20, x - 20, y + q - 20, 5, o + .1)
    elif nome == "DETALHE":        # gotas na água: anéis de onda na linha-base, mais e maiores da direita (EP49) para a esquerda (EP51)
        L(0, 1337, W3, 1337, 5, .45)
        for k in range(26):
            t = k / 25; cx = W3 - 60 - k * (W3 - 120) / 25; cy = 1240 + 70 * ((k * .618) % 1)
            for r in range(1 + int(3 * t) if t > .05 else 1):
                rx = 40 + 34 * r + 30 * t; o = (.4 - .1 * r) * (.5 + .5 * t)
                P.append(f'<ellipse cx="{cx:.0f}" cy="{cy:.0f}" rx="{rx:.0f}" ry="{rx * .28:.0f}" fill="none" stroke="{cor}" stroke-width="3" opacity="{max(.08, o):.2f}"/>')
    elif nome == "CAÇA":           # rastro de pegadas na linha-base, atravessando a fileira; mais fortes da direita (EP52) para a esquerda
        L(0, 1337, W3, 1337, 5, .45)
        for k in range(34):
            t = k / 33; cx = W3 - 50 - k * (W3 - 100) / 33; cy = 1180 + (45 if k % 2 else -45); o = .22 + .28 * t
            for dx, dy, rx, ry in ((0, 14, 22, 18), (-24, -14, 8, 11), (-8, -26, 8, 11), (10, -26, 8, 11), (26, -14, 8, 11)):
                P.append(f'<ellipse cx="{cx + dx:.0f}" cy="{cy + dy:.0f}" rx="{rx}" ry="{ry}" fill="{cor}" opacity="{o:.2f}" transform="rotate(-90 {cx:.0f} {cy:.0f})"/>')
    elif nome == "PACIÊNCIA":      # barra de progresso de ação do jogo na linha-base: blocos acesos da direita (EP58) para a esquerda
        L(0, 1337, W3, 1337, 5, .45)
        for k in range(54):
            x = W3 - 40 - k * (W3 - 80) / 53; o = .7 if k <= 20 else .3 if k <= 36 else .14
            P.append(f'<rect x="{x - 22:.0f}" y="1286" width="44" height="34" rx="4" fill="{cor}" opacity="{o:.2f}"/>')
    elif nome == "EVOLUÇÃO":       # degraus de nível: 10 por capa, cada vez mais altos da direita (EP61) para a esquerda
        L(0, 1337, W3, 1337, 5, .45)
        for k in range(30):
            x = W3 - (k + 1) * (W3 / 30); h = 30 + 17 * k; o = .55 if k < 10 else .3 if k < 20 else .16
            P.append(f'<rect x="{x + 6:.0f}" y="{1337 - h:.0f}" width="{W3 / 30 - 12:.0f}" height="{h:.0f}" fill="{cor}" opacity="{o:.2f}"/>')
    elif nome == "COMIDA":         # bolhas de panela fervendo: sobem da linha-base, mais altas e cheias da direita (EP64) para a esquerda
        L(0, 1337, W3, 1337, 5, .45)
        for k in range(66):
            t = k / 65; x = W3 - 40 - k * (W3 - 80) / 65; h = 60 + (k * 137 % 100) / 100 * (260 + 420 * t); rr = 10 + (k * 61 % 34); o = .16 + .26 * t if k > 21 else .3
            P.append(f'<circle cx="{x:.0f}" cy="{1337 - h:.0f}" r="{rr}" fill="none" stroke="{cor}" stroke-width="6" opacity="{o:.2f}"/>')
            P.append(f'<circle cx="{x - rr * .35:.0f}" cy="{1337 - h - rr * .35:.0f}" r="{rr * .22:.0f}" fill="{cor}" opacity="{o:.2f}"/>')
    elif nome == "SEM FIM":        # anéis em elo (o ciclo que não acaba) na linha-base, mais fortes da direita (EP67) para a esquerda
        L(0, 1337, W3, 1337, 5, .45)
        for k in range(36):
            x = W3 - 60 - k * (W3 - 120) / 35; o = .7 if k < 12 else .36 if k < 24 else .18
            P.append(f'<ellipse cx="{x:.0f}" cy="1292" rx="56" ry="{30 if k % 2 else 40}" fill="none" stroke="{cor}" stroke-width="8" opacity="{o:.2f}"/>')
    elif nome == "RENDE MAIS":     # sulcos da horta: três linhas tracejadas na linha-base e brotos, mais fortes da direita (EP70) para a esquerda
        for y, o in ((1245, .2), (1291, .32), (1337, .5)): L(0, y, W3, y, 6, o, 'stroke-dasharray="54 26"')
        for k in range(30):
            x = W3 - 70 - k * (W3 - 140) / 29; o = .75 if k < 10 else .38 if k < 20 else .2; h = 64 if k % 2 else 46
            L(x, 1337, x, 1337 - h, 7, o); L(x, 1337 - h, x - 24, 1337 - h - 20, 7, o); L(x, 1337 - h, x + 24, 1337 - h - 20, 7, o)
    elif nome == "PRAZO":          # relógio: marcas de hora na linha-base, acendendo da direita (EP55) para a esquerda
        L(0, 1337, W3, 1337, 5, .45)
        for k in range(73):
            x = W3 - 30 - k * (W3 - 60) / 72; grande = k % 6 == 0; o = .75 if k <= 26 else .28
            L(x, 1337 - (90 if grande else 44), x, 1337, 9 if grande else 5, o)
    elif nome == "BASES":          # planta baixa: paredes de cômodos (linhas grossas), portas com arco e a escada, atravessando a capa
        for x1, y1, x2, y2 in ((40, 640, 1040, 640), (40, 640, 40, 1600), (1040, 640, 1040, 1600), (40, 1600, 1040, 1600),
                               (40, 1050, 420, 1050), (560, 1050, 1040, 1050), (420, 640, 420, 900), (700, 1050, 700, 1600)):
            L(x1, y1, x2, y2, 9, .28)
        for cx, cy, r in ((420, 900, 150), (420, 1050, 140)):
            P.append(f'<path d="M{cx} {cy} a{r} {r} 0 0 1 {r} {r}" fill="none" stroke="{cor}" stroke-width="4" opacity=".22" stroke-dasharray="14 10"/>')
        for k in range(8): L(760 + k * 34, 1120, 760 + k * 34, 1300, 4, .22)
    elif nome == "TEASER":         # diário: pautas finas e riscos de contagem dos dias (34 = 6 grupos de 5 riscados + 4)
        for y in range(640, 1600, 64): L(0, y, 3240, y, 2, .12)
        L(150, 600, 150, 1600, 3, .22)
        x0 = 70
        for gk in range(7):
            n = 5 if gk < 6 else 4
            for k in range(min(n, 4)): L(x0 + k * 28, 1460, x0 + k * 28, 1560, 7, .4)
            if n == 5: L(x0 - 16, 1540, x0 + 3 * 28 + 16, 1476, 7, .4)
            x0 += 100
    elif nome == "OFÍCIO":         # costura: duas linhas de pontos (tracejado) atravessando as 3 capas, com uma agulha no EP37 (direita)
        for y, o in ((1137, .30), (1337, .5)):
            n = int(W3 // 70)
            for k in range(n):
                x = 20 + k * 70
                if k % 7 == 3: continue
                P.append(f'<line x1="{x}" y1="{y}" x2="{x + 38}" y2="{y}" stroke="{cor}" stroke-width="7" stroke-linecap="round" opacity="{o:.2f}"/>')
                P.append(f'<line x1="{x + 14}" y1="{y - 18}" x2="{x + 24}" y2="{y + 18}" stroke="{cor}" stroke-width="4" stroke-linecap="round" opacity="{o * .55:.2f}"/>')
    elif nome == "PICO":           # curva de zumbis: sobe da direita (EP76) para a esquerda, um ponto por semana
        pts = [(W3 - 40 - i * (W3 - 80) / 12, 1340 - 300 * (i / 12) ** 1.6) for i in range(13)]
        P.append(f'<polyline points="{" ".join(f"{x:.0f},{y:.0f}" for x, y in pts)}" fill="none" stroke="{cor}" stroke-width="7" stroke-linejoin="round" opacity=".5"/>')
        for i, (x, y) in enumerate(pts):
            L(x, y + 24, x, 1390, 4, .22)
            P.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{9 + i * .8:.0f}" fill="{cor}" opacity=".65"/>')
    elif nome == "ATRAÇÃO":        # barulho que se espalha: anéis tracejados saindo do EP31 (direita) e esmaecendo até o EP33 (esquerda)
        cx, cy = W3 - 540, 1000
        for k in range(12):
            r = 140 + k * 235; o = max(.1, .6 - k * .045)
            P.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="{cor}" stroke-width="{max(2, 8 - k * .5):.1f}" opacity="{o:.2f}" stroke-dasharray="{26 + k * 4} {18 + k * 3}"/>')
        P.append(f'<circle cx="{cx}" cy="{cy}" r="26" fill="{cor}" opacity=".7"/>')
    elif nome == "ESTAÇÕES":       # calendário de plantio: 12 meses na base da fileira (FEV–JUL acesos, NOV–DEZ riscados) e brotos que crescem para a esquerda
        y, cw = 1320, W3 / 12
        for m in range(12):
            x = W3 - (m + 1) * cw   # janeiro na direita (EP28, 1º publicado), dezembro na esquerda
            on, off = 2 <= m + 1 <= 7, m + 1 >= 11
            P.append(f'<rect x="{x + 10:.0f}" y="{y}" width="{cw - 20:.0f}" height="34" rx="8" fill="{cor if on else "none"}" stroke="{cor}" stroke-width="3" opacity="{.75 if on else .3}"/>')
            if off: L(x + 18, y + 30, x + cw - 18, y + 4, 5, .55)
        for k in range(15):
            t = k / 14; x = W3 - 120 - t * (W3 - 240); h = 90 + 380 * t ** 1.2
            P.append(f'<path d="M {x:.0f} {y - 14} Q {x - 18:.0f} {y - 14 - h / 2:.0f} {x:.0f} {y - 14 - h:.0f}" fill="none" stroke="{cor}" stroke-width="{3 + 4 * t:.1f}" opacity="{.25 + .45 * t:.2f}" stroke-linecap="round"/>')
            for sgn in (-1, 1):
                ly = y - 14 - h * (.55 + .2 * (sgn > 0)); lw = 26 + 40 * t
                P.append(f'<path d="M {x:.0f} {ly:.0f} q {sgn * lw * .6:.0f} {-lw * .7:.0f} {sgn * lw:.0f} {-lw * .2:.0f} q {-sgn * lw * .5:.0f} {lw * .45:.0f} {-sgn * lw:.0f} {lw * .2:.0f} Z" fill="{cor}" opacity="{.2 + .45 * t:.2f}"/>')
    if nome == "HABILIDADES":
        html = ""
        for slot, acesos in [(2, 3), (1, 6), (0, 10)]:      # direita = 1º (EP19: 3 acesos), centro = 2º, esquerda = 3º
            cel = "".join(f'<i style="flex:1;height:82px;border-radius:8px;border:3px solid {"#9ff7e6" if j < acesos else "rgba(159,247,230,.35)"};'
                          f'background:{"linear-gradient(#5ff0d6,#1bb89c)" if j < acesos else "rgba(2,20,18,.55)"};{"box-shadow:0 0 30px rgba(47,227,196,.6)" if j < acesos else ""}"></i>' for j in range(10))
            html += (f'<div class="ab" style="left:{slot * 1080 + 70}px;top:1430px;width:940px;display:flex;gap:14px;transform:perspective(900px) rotateX(58deg)">{cel}</div>')
            for tx in (150, 330, 750, 930): html += f'<div class="ab" style="left:{slot * 1080 + tx}px;top:1386px;width:3px;height:26px;background:{cor};opacity:.55"></div>'
        return html
    corpo = "".join(P)
    return (f'<svg class="ab" style="left:0;top:0" width="{W3}" height="1920" viewBox="0 0 {W3} 1920">'
            f'<defs><linearGradient id="fd" x1="0" y1="0" x2="0" y2="1920" gradientUnits="userSpaceOnUse"><stop offset=".27" stop-color="#fff" stop-opacity="0"/><stop offset=".36" stop-color="#fff" stop-opacity="1"/><stop offset=".9" stop-color="#fff" stop-opacity="1"/><stop offset=".97" stop-color="#fff" stop-opacity=".2"/></linearGradient>'
            f'<mask id="mk"><rect width="{W3}" height="1920" fill="url(#fd)"/></mask><filter id="gl" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="9"/></filter></defs>'
            f'<g mask="url(#mk)"><g filter="url(#gl)" opacity=".7">{corpo}</g>{corpo}</g>{"".join(TOP)}</svg>')

def pixels(seed, cor, occs):
    import random
    r = random.Random(seed); s = ""
    for _ in range(60):
        x, y, z = r.randint(0, 3239), r.randint(230, 1700), r.choice([10, 14, 18, 24])
        lx, i = x % 1080, x // 1080
        if i not in occs: continue
        if occs[i][max(0, y - 6):y + z + 6, max(0, lx - 6):min(1080, lx + z + 6)].any(): continue
        s += f'<div class="ab" style="left:{x}px;top:{y}px;width:{z}px;height:{z}px;background:{cor if r.random()<.6 else BEGE};opacity:{r.uniform(.25,.75):.2f}"></div>'
    return s

def row(g, gi, rep):
    cor, (f0, f1) = g["cor"], g["fundo"]
    h = f'<div class="ab" style="inset:0;background:linear-gradient(180deg,{f0},{f1} 55%,{f0})"></div>'
    h += motivo(g["nome"], cor)
    body, occs = "", {}
    for i, e in enumerate(g["eps"]):
        if os.environ.get('EP') and e['ep'] not in os.environ['EP'].split(','): continue
        for shr in (1, .92, .85, .78, .72):
            L = layout(e, shr)
            if not L["rel"]: break
        rep += L["rel"]; slot = e.get("slot", len(g["eps"]) - 1 - i); x0 = slot * 1080
        left, top, w, hh = L["hero"]
        occ = np.zeros((H, W), bool); occ[top - 30:top + hh + 30, left:left + w] = True
        for b in list(RES.values()) + e.get("res", []): occ[b[1]:b[3], b[0]:b[2]] = True   # quadradinhos também fora das caixas do episódio (barra)
        els = ""
        for el in L["els"]:
            st = f"left:{el['x']:.0f}px;top:{el['y']:.0f}px;width:{el['w']:.0f}px;height:{el['h']:.0f}px;transform:rotate({el['deg']}deg)"
            occ[int(el['y']) - 10:int(el['y'] + el['h']) + 10, int(el['x']) - 10:int(el['x'] + el['w']) + 10] = True
            if el["kind"] == "ic":
                if el["name"].startswith(("Mood_", "Status_")): els += f'<img class="ab ic" src="{F}/ic/{el["name"]}.png" style="{st}">'
                else: els += f'<div class="ab slot" style="{st}"><img class="ic" src="{F}/ic/{el["name"]}.png"></div>'
            elif el["kind"] == "tag": els += f'<div class="ab tag" style="{st};font-size:{el["w"]*.66:.0f}px;line-height:{el["h"]:.0f}px">{el["name"]}</div>'
            elif el["kind"] == "mira": els += f'<div class="ab mira" style="{st};width:{el["w"]-80:.0f}px;height:{el["h"]-80:.0f}px;left:{el["x"]+40:.0f}px;top:{el["y"]+40:.0f}px"></div>'
            elif el["kind"] == "chip": els += f'<div class="ab chip" style="{st};font-size:{el["h"]-34:.0f}px;line-height:{el["h"]:.0f}px">{el["name"]}</div>'
            elif el["kind"] == "olho": els += f'<div class="ab olho" style="{st}"><i></i><b></b></div>'
            elif el["kind"] == "raio": els += f'<div class="ab raio" style="{st}"></div>'
            else: els += f'<div class="ab q" style="{st};font-size:{el["h"]:.0f}px">{el["name"]}</div>'
            rep.append(f"EP{e['ep']}: {el['name'] or el['kind']} ok (desvio {el['dist']} px da posição ideal)")
        occs[slot] = occ
        s1 = fit_font(e["l1"], 960, 104, -.04); s2 = fit_font(e["l2"], 1000, 156, -.04); ac = 22 if re.search("[ÁÀÂÃÉÊÍÓÔÕÚ]", e["l2"]) and str(e["ep"]).isdigit() and int(e["ep"]) >= 63 else 0   # acento da linha 2 não encosta na linha 1 (EP63)
        body += f'''<div class="c" style="left:{x0}px;--c:{cor}">
  <div class="ab" style="left:90px;top:{top+hh/2-450:.0f}px;width:900px;height:900px;border-radius:50%;background:radial-gradient({cor}55,{cor}00 68%)"></div>
  {'<div class="ab chuva"></div>' if e.get('fx') == 'chuva' else ''}
  <img class="ab" src="{F}/hero/{e['ep']}.png" style="left:{left}px;top:{top}px;width:{w}px;height:{hh}px;filter:drop-shadow(0 0 2px #000) drop-shadow(0 0 22px {cor}55) drop-shadow(0 18px 24px rgba(0,0,0,.5))">
  {els}
  <img class="ab" src="{URI(ICONE)}" style="left:56px;top:70px;width:130px">
  <div class="ab tt" style="left:0;right:0;top:300px;text-align:center;color:{BEGE};font-size:{s1}px;letter-spacing:-.04em;line-height:1;text-shadow:0 8px 0 #000">{e['l1']}</div>
  <div class="ab tt" style="left:0;right:0;top:{300+s1+4+ac}px;text-align:center;color:{cor};font-size:{s2}px;letter-spacing:-.04em;line-height:1;text-shadow:0 10px 0 #000">{e['l2']}</div>
  <div class="ab" style="right:60px;top:1415px;text-align:right;line-height:.9">
     <div class="mono" style="color:{BEGE};font-size:34px;opacity:.85">{e.get('rotulo', 'EP')}</div>
     <div style="position:relative;font-size:150px;letter-spacing:-6px"><span style="position:absolute;right:-8px;top:8px;color:{cor};opacity:.55">{e.get('num', e['ep'])}</span><span style="position:relative;color:#111;paint-order:stroke fill;-webkit-text-stroke:10px {BEGE}">{e.get('num', e['ep'])}</span></div></div>
  <img class="ab" src="{URI(LOGO)}" style="left:390px;top:1720px;width:300px">
</div>'''
    h += '<div class="ab" style="inset:0;background:radial-gradient(ellipse at 50% 55%,transparent 45%,rgba(0,0,0,.55))"></div>'
    h += pixels(gi * 7 + 3, cor, occs) + body + '<div class="grain"></div>'
    h += f'<div class="ab" style="left:0;top:1638px;width:3240px;height:4px;background:{cor};opacity:.7"></div>'
    for i, e in enumerate(g["eps"]):
        slot = e.get("slot", len(g["eps"]) - 1 - i); o = e.get("ordem", i); marca = g.get("marca") or "".join("■" if k == o else "□" for k in range(3))
        h += f'<div class="ab mono" style="left:{slot*1080+60}px;top:1600px;background:{f0};color:{cor};font-size:30px;padding:8px 16px;border:3px solid {cor}">{g["nome"]} {marca}</div>'
    return h

async def foto(pg, html, png):
    """tira a foto da folha; devolve quantos títulos estouram a largura."""
    if pg is None:
        return int(subprocess.run(['node', f"{D}/foto.mjs", html, png], capture_output=True, text=True, check=True).stdout.strip() or 0)
    await pg.goto(pathlib.Path(html).as_uri()); await pg.wait_for_timeout(500)
    over = await pg.evaluate("[...document.querySelectorAll('.tt')].filter(d=>d.scrollWidth>d.clientWidth+2).length")
    await pg.screenshot(path=png); return over

async def folhas(pg, out, rep):
    eps_so = os.environ.get('EP', '').split(',') if os.environ.get('EP') else None
    for gi, g in enumerate(GRUPOS):
        sa = lambda t: unicodedata.normalize('NFKD', t).encode('ascii', 'ignore').decode().upper()   # ONLY=ESTACOES vale para ESTAÇÕES (.bat sem acento)
        if os.environ.get('ONLY') and sa(g['nome']) != sa(os.environ['ONLY']): continue
        if eps_so and not any(e['ep'] in eps_so for e in g['eps']): continue
        path = f"{D}/tmp_v4_{gi}.html"; open(path, "w", encoding="utf-8").write(f"<html><head><meta charset='utf-8'><style>{CSS}</style></head><body>{row(g, gi, rep)}</body></html>")
        over = await foto(pg, path, f"{D}/tmp_row.png")
        if over: rep.append(f"grupo {g['nome']}: {over} texto(s) estourando")
        r = Image.open(f"{D}/tmp_row.png").convert("RGB")
        for i, e in enumerate(g["eps"]):
            if eps_so and e['ep'] not in eps_so: continue
            slot = e.get("slot", len(g["eps"]) - 1 - i)
            r.crop((slot*1080, 0, (slot+1)*1080, 1920)).save(f"{out}/capa-ep{e['ep']}.jpg", quality=93)

async def main():
    out = f"{D}/saida_v5"; os.makedirs(out, exist_ok=True); rep = []
    if async_playwright is None:
        await folhas(None, out, rep)
    else:
        async with async_playwright() as p:
            br = await p.chromium.launch(executable_path=os.environ.get("PZ_CHROME") or "/usr/bin/google-chrome", args=["--allow-file-access-from-files", "--no-sandbox"])
            await folhas(await br.new_page(viewport={"width": 3240, "height": 1920}), out, rep)
            await br.close()
    if os.environ.get('EP') or os.environ.get('ONLY'):    # só parte das capas: sem as folhas gerais
        open(f"{out}/relatorio.txt", "w", encoding="utf-8").write(chr(10).join(rep) + chr(10)); print(chr(10).join(rep)); return
    rows = [[e["ep"] for e in g["eps"]][::-1] for g in GRUPOS][::-1]
    tw, th, gap = 300, 400, 6
    P = Image.new("RGB", (3*tw+2*gap, len(rows)*(th+gap)-gap), "#000")
    for ri, rw in enumerate(rows):
        for ci, ep in enumerate(rw): P.paste(Image.open(f"{out}/capa-ep{ep}.jpg").crop((0, 240, 1080, 1680)).resize((tw, th)), (ci*(tw+gap), ri*(th+gap)))
    P.save(f"{out}/00-previa-perfil.jpg", quality=90)
    eps = sorted(e["ep"] for g in GRUPOS for e in g["eps"])
    T = Image.new("RGB", (9*270+8*6, 2*480+6), "#000")
    for k, ep in enumerate(eps): T.paste(Image.open(f"{out}/capa-ep{ep}.jpg").resize((270, 480)), ((k % 9)*276, (k//9)*486))
    T.save(f"{out}/00-todas-as-capas.jpg", quality=90)
    open(f"{out}/relatorio.txt", "w").write("\n".join(rep) + "\n"); print("\n".join(rep))

asyncio.run(main())