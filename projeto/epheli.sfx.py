# Trilha do curta "Helicóptero" (13/12): só sons do jogo (assets/sfx) + música do jogo, nos tempos do epheli.plano.json (skill cinema-3d).
# O helicóptero é só som (como no jogo): chega de longe, no plano dele (pelos olhos do helicóptero) o rotor toma tudo, e vai embora.
# v2–v9: som segue o corte; barramentos com compressor; nada de zumbi antes do helicóptero ir embora; tensão de 5,4 s aos 29,8 s; o balde.
# v10 (Bruno 13/12: "revisão mais profissional e bem pensada nos efeitos sonoros no vídeo inteiro, música também"). Refeita do zero:
#   1. NÍVEL MEDIDO: cada arquivo do jogo é medido (LUFS; som curto = o maior momentâneo) e entra no nível-alvo pedido (o número de cada linha
#      é o volume que ele vai ter, não um ganho sobre o arquivo cru). Antes os ambientes do jogo (vento -48 dB, grilos -65 dB) sumiam e os
#      primeiros 3 s do vídeo eram MUDOS (as faixas de música do jogo começam com 1–3 s de silêncio).
#   2. CAMA DE AMBIENTE contínua desde o quadro 0 (vento, grilos, a mata), nunca abaixo de -24 LUFS em 3 s (canal/padrao-audio.md); os grilos
#      calam de verdade antes do mato mexer (o silêncio da natureza é o aviso).
#   3. FOGO em duas camadas do jogo (campfire + PZ_Fire, loops de tamanhos diferentes: sem a emenda de 3 s repetindo), a perspectiva de cada
#      plano (perto, longe, abafado) com emendas de 40 ms no corte (antes cada corte dava um buraco de 0,35 s), e o fogo morre com a água.
#   4. PASSOS NO QUADRO em que o pé toca o chão (medidos na animação: caminhada, giros, recuo, balde, corrida, piso da cabana), cada um com
#      arquivo, tom e volume diferentes (5 de grama, 3 de madeira, do jogo).
#   5. O BALDE (v10 do vídeo): joelho no chão, a alça, a água balançando, passos com o balde, o fôlego, o esforço e o "swoosh" do balde,
#      a água saindo, o impacto no fogo (splash do jogo em duas camadas), o chiado do vapor (chuva em poça do jogo, só os agudos), o fogo
#      calando junto, o balde batendo no chão e quicando.
#   6. MÚSICA DO JOGO EM BLOCOS (como trilha de cinema): "alone" na espera (a solidão), nada sob o rotor nem na tensão (só o coração, o mato e o
#      vento), "wwl_tense" entrando baixo quando ele acha o 1º zumbi e crescendo até a corrida, "the_horde" no final (as hordas). Faixas
#      cortadas depois do silêncio inicial, entradas e saídas suaves, -33 LUFS no total (canal) e abaixando sob cada fala (sidechain).
#   7. Falas: as duas vozes a 1,5 LU (o canal pede ±2); efeitos abaixam sob a voz.
# v11 (Bruno 13/12: "revisão detalhada dos efeitos sonoros, volume, momento, importância, repetição"). Passada som a som:
#   · MOMENTO: a corrida, a porta e a tranca nos tempos novos (medidos no pé e na porta: freia, vira e empurra no embalo; a porta bate 0,43 s
#     antes); a alça do balde soa quando a mão a pega (45,29) e quando ela para em pé (45,55), não mais num ponto chutado;
#   · REAÇÕES no lugar das falas que saíram (o vídeo menos vazio sem falar demais): a respiração prende quando o mato mexe, ele ENGOLE EM SECO
#     quando acha o 1º zumbi, a respiração treme ao recuar, o esforço de arrancar para a cabana, o rangido da porta empurrada;
#   · REPETIÇÃO: o mesmo arquivo de pânico tocava 4 vezes (18,9 / 31,2 / 41,0 / 46,1): agora pânico só no medo, tremor no rosto da tensão,
#     fôlego curto no balde; o metal do balde alterna dois arquivos do jogo (place/hit); trecho diferente do arquivo a cada uso;
#   · IMPORTÂNCIA: nada disputa com a voz — gemidos de zumbi tirados de cima das falas novas (v12, voz real: 40,55 / 45,55 / 44,95); a respiração da tensão
#     mais baixa (o corpo agora respira menos: o som acompanha);
#   · VOLUME: conferido em janelas de 3 s (curva no fim do render), nenhuma fora de -24…-12.
# Uso (na pasta projeto/):  python epheli.sfx.py   -> out/heli-sfx.wav (-16 LUFS, pico -1,5 dBTP, música -33 LUFS)
import subprocess, os, re, json, math
PLANO = json.load(open('epheli.plano.json', encoding='utf-8'))
S = 'assets/sfx/'
F = 30
# v20 (Bruno 15/12, revisão para imersão e tensão): a MONTAGEM nova escolhe trechos do mundo (plano.w). Os efeitos continuam no TEMPO DO
# MUNDO (os tempos abaixo, a mesma linha do tempo do epheli.js); no fim cada trecho é levado para o seu lugar no vídeo (REMAP, emendas de 20 ms).
# Voz e música ficam no tempo do VÍDEO (plano.falas[].t e vid()). T = os cortes da v19, só como âncoras do mundo.
T = [0, 4.4, 7.0, 9.2, 11.6, 12.8, 15.0, 18.4, 20.0, 21.8, 26.8, 29.8, 31.0, 32.4, 33.8, 35.2, 37.3, 38.2, 40.8, 43.0, 43.6, 45.8, 47.7, 50.5]
FIM_MUNDO = 57.95
PV = PLANO['planos']
for i, p in enumerate(PV): p.setdefault('w', PV[i - 1]['w'] - PV[i - 1]['t'] + p['t'] if i else p['t'])
# v21: o mundo é contínuo nos cortes; plano i roda w(i)→w(i+1) na velocidade VEL[i] (só o plano com "elipse" pula tempo), pivô em t + 0,2 s
VEL = [((PV[i + 1]['w'] - p['w']) / (PV[i + 1]['t'] - p['t'])) if i + 1 < len(PV) and not PV[i + 1].get('elipse') else 1 for i, p in enumerate(PV)]
mw = lambda i, v: PV[i]['w'] + .2 + (v - PV[i]['t'] - .2) * VEL[i]   # tempo do vídeo -> tempo do mundo, no plano i
def vid(w):   # tempo do mundo -> tempo do vídeo (o plano que mostra esse trecho; no salto da elipse, o começo do plano seguinte)
    for i, p in enumerate(PV):
        a = 0 if i == 0 else p['t'] + .2; b = PV[i + 1]['t'] + .2 if i + 1 < len(PV) else 1e9
        if w < mw(i, a) - 1e-6: return a
        if w <= mw(i, b) + 1e-6: return a + (w - mw(i, a)) / VEL[i]
    return PV[-1]['t']
END_V = (round((PLANO['fim'] + .3) * F) + 24) / F
END = max(END_V, (round((FIM_MUNDO + .3) * F) + 24) / F)
c = lambda t: round(t + .2, 3)   # o corte do vídeo cai 0,2 s depois do t do plano (pos.py): o som muda no mesmo quadro
CT = [c(t) for t in T]
# 0 abertura, 1 chamas, 2 o mapa, 3 rosto, 4 por trás de longe, 5 levanta, 6 1ª pessoa, 7 travado (de baixo), 8 câmera da cabana, 9 helicóptero,
# 10 rosto, 11–14 tensão (olhos, rosto, clareira de baixo, de lado), 15 olhos (acha o zumbi), 16 por cima do ombro, 17 ombro do 1º zumbi,
# 18 medo, 19 por trás (eles saem da mata), 20 o balde, 21 joga a água no fogo, 22 a porta (corre, entra, fecha), 23 final
R = lambda s: (math.sin(s * 91.7 + 17.3) * 43758.5453) % 1
# v17 (doc 16, seção 7): os tempos da ação vêm do plano (PLANO['acao'], conferidos pelo epheli.js), não copiados aqui
A = PLANO['acao']
TH, AGUA0, CHAO, FECHA = A['th'], A['agua0'], A['chao'], A['fecha']   # 1ª água no fogo; água sai da boca; balde vazio no chão; a porta bate
FG_ALCA, ALCA_PE = A['fg_alca'], A['alca_pe']                         # a mão pega a alça deitada; a alça para em pé

# ---- nível de cada arquivo (cache): LUFS integrado; som curto (< 1,5 s) = o maior momentâneo (400 ms) ----
CACHE = 'out/heli-sfx-niveis.json'
NIV = json.load(open(CACHE, encoding='utf-8')) if os.path.exists(CACHE) else {}
def nivel(f, ss=0, dd=None):   # v11: com ss/dd mede só o trecho usado (arquivo longo e quase mudo, como o rangido de porta)
    if dd: k = f'{f}@{ss}+{dd}'
    if dd and k not in NIV:
        r = subprocess.run(['ffmpeg', '-hide_banner', '-v', 'verbose', '-ss', str(ss), '-t', str(dd), '-i', S + f, '-af', 'apad=pad_dur=1,ebur128=framelog=verbose', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
        NIV[k] = max(float(x) for x in re.findall(r'M:\s*(-?[\d.]+)', r))
    if dd: return NIV[k]
    if f in NIV: return NIV[f]
    p = S + f; d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True, errors='replace').stdout)
    r = subprocess.run(['ffmpeg', '-hide_banner', '-v', 'verbose', '-i', p, '-af', 'apad=pad_dur=1,ebur128=framelog=verbose', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
    if d < 1.5: v = max(float(x) for x in re.findall(r'M:\s*(-?[\d.]+)', r))
    else: v = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
    NIV[f] = v; return v

# importância de cada grupo (dB somados ao grupo inteiro, depois do compressor do grupo). Voz e música ficam fora (regras do canal).
IMPORTANCIA = {'heli': 0, 'personagem': 0, 'zumbi': 0, 'natureza': 0, 'fogo': 0}
# som: (grupo, arquivo, início s, NÍVEL-ALVO LUFS, duração máx s ou None, início no arquivo s, repetir?, pan -1..1, passa-baixa, passa-alta, tom, fade in, fade out)
SONS = []
def som(g, f, t, lufs, d=None, ss=0, rep=False, pan=0, lp=None, hp=None, tom=1.0, fi=0, fo=None, trecho=False):
    SONS.append((g, f, round(t, 3), lufs - (nivel(f, ss, d) if trecho else nivel(f)), d, ss, rep, pan, lp, hp, tom, fi, fo))
def seg(g, f, a, b, lufs, lp=None, ss=None, fo=.04):   # trecho de um som contínuo (o mesmo ponto do arquivo: sem emenda); emendas de 40 ms no corte
    som(g, f, a, lufs, b - a + .04, a if ss is None else ss + a, True, 0, lp, None, 1.0, .04 if a > 0 else 0, fo)
def varia(g, arqs, tempos, lufs, pan=0, lp=None, sd=0, dv=2.0, tv=.05, ataque=0):   # repetição sem cara de cópia: alterna arquivos, tom e volume
    for k, t in enumerate(tempos):
        som(g, arqs[(k + sd) % len(arqs)], t - ataque, lufs + (R(k + sd) - .5) * dv, pan=pan if not callable(pan) else pan(k), lp=lp, tom=1 + (R(k + sd + 50) - .5) * 2 * tv)

# ---- natureza: a cama nunca some (vento + grilos + a mata); os grilos calam aos 30,2 (o silêncio antes do mato mexer) ----
VENTO, GRILO = 'Ambiente e Clima/ambientOutsideWindyNight.ogg', 'Ambiente e Clima/ambientOutsideCricketsNight.ogg'
seg('natureza', VENTO, 0, END, -35, ss=6)                         # ss=6: depois da entrada do arquivo (já no ar no quadro 0)
seg('natureza', GRILO, 0, CT[9], -36, ss=4)                       # sob o rotor não se ouve o chão
seg('natureza', GRILO, CT[10], 30.25, -38, ss=4, fo=1.2)          # voltam fracos depois do helicóptero e calam devagar
GRILO1 = ['Ambiente e Clima/Cricket_Single_Close_Reverb.wav', 'Ambiente e Clima/Cricket_Single_Chirp_Consta_1.wav']
varia('natureza', GRILO1, [CT[1] + .3, CT[1] + 1.7, CT[2] + .6, CT[3] + 1.1], -37, pan=lambda k: [.55, -.4, .3, -.6][k], sd=3, tv=.04)   # um grilo perto, nos planos do fogo
som('natureza', 'Ambiente e Clima/PZ_Owl_01.wav', 2.6, -33, pan=.5, lp=4000)
som('natureza', 'Ambiente e Clima/PZ_WolfHowl_01.wav', .4, -38, pan=-.6, lp=2200)            # longe, no plano do alto: a mata é enorme
som('natureza', 'Ambiente e Clima/PZ_Owl_02.wav', 16.6, -37, pan=-.5, lp=2800, tom=.97)
som('natureza', 'Ambiente e Clima/PZ_WolfHowl_03.wav', CT[10] + 1.2, -40, pan=.7, lp=1800)    # depois do helicóptero: longe, e a mata fica quieta
# tensão: o mato mexe à esquerda (30,55), atrás à direita (32,05 e um 2º arbusto logo depois), um galho estala longe perto da trilha (34,25)
som('natureza', 'Agricultura e Pesca/bushes2.ogg', 30.55 - .6, -27, pan=-.7)
# v20 o susto falso: o mato de trás EXPLODE e um cervo atravessa a clareira a 2 m dele (sons do jogo: bufo de cervo assustado, cascos na grama)
som('natureza', 'Agricultura e Pesca/bushes1.ogg', 31.95 - .35, -21, pan=.5)
som('natureza', 'Agricultura e Pesca/bushes3.ogg', 32.1 - .3, -25, pan=.35, tom=.92)
som('natureza', 'Jogo B42/animal_buck_vocal_stressed_02.ogg', 31.98, -20, pan=.4)
CASCOS = [f'Jogo B42/animal_hooves_large_run_grass_0{k}.ogg' for k in range(1, 7)]
varia('natureza', CASCOS, [32.0 + k * .27 for k in range(7)], -24, pan=lambda k: .45 - k * .17, sd=1, tv=.04)
som('natureza', 'Agricultura e Pesca/bushes2.ogg', 33.75 - .4, -31, pan=-.65, lp=3000)          # some na mata do outro lado
som('natureza', 'Jogo B42/world_ext_forest_os_creak_branch_03.ogg', 29.2, -36, pan=-.5, lp=3000)  # o silêncio: a mata range
som('natureza', 'Jogo B42/wildlife_bird_owl_great_horn_03.ogg', 6.8, -36, pan=-.45, lp=3500)
som('natureza', 'Jogo B42/world_ext_wildlife_mammal_red_fox_howl_distant_05.ogg', 27.6, -40, pan=.6, lp=2400)
som('natureza', 'Casa e Construcao/PZ_WoodSnap.wav', 34.25, -34, pan=-.35, lp=2400, tom=.85)  # um passo num galho, longe: é o 1º zumbi
som('natureza', 'Agricultura e Pesca/bushes1.ogg', 34.45 - .6, -35, pan=-.35, lp=2000, tom=.9)

# ---- fogo: duas camadas do jogo; o nível segue a câmera (perto nas chamas, longe no zumbi, nada no helicóptero) e morre com a água ----
FOGO, FOGO2 = 'Ambiente e Clima/campfire.wav', 'Ambiente e Clima/PZ_Fire.wav'
PERTO = [(0, -44, 2400), (1, -26, None), (2, -29, None), (3, -30, None), (4, -40, 2200), (5, -31, None), (6, -35, 5000), (7, -38, 4000), (8, -40, 3000),
         (10, -36, None), (11, -39, 4000), (12, -36, None), (13, -39, 3500), (14, -37, None), (15, -39, 4000), (16, -37, None), (17, -43, 1800),
         (18, -35, None), (19, -38, 3500), (20, -32, None), (21, -27, None), (22, -40, None), (23, -46, 2200)]
for i, db, lp in PERTO:
    a = CT[i] if i else 0; b = CT[i + 1] if i + 1 < len(CT) else END
    if a >= TH: continue
    fim = min(b, TH + .25); fo = .35 if fim < b else .04
    seg('fogo', FOGO, a, fim, db, lp, fo=fo); seg('fogo', FOGO2, a, fim, db - 4, lp, ss=1.0, fo=fo)
seg('fogo', FOGO, TH + .1, END, -44, 1200)                                                            # a brasa molhada, baixinho
som('fogo', FOGO2, TH + .15, -40, 3.0, ss=3.0, lp=1600, tom=.8, fi=.2, fo=1.5)                     # estalos da lenha molhada
som('fogo', FOGO2, CT[1] + .1, -31, CT[2] - CT[1], ss=6.0, fi=.1, fo=.3)                             # os estalos no close das chamas

# ---- personagem ----
GRAMA = ['Personagem/PZ_grassFoot_01.wav', 'Personagem/PZ_grassFoot_02.wav', 'Personagem/PZ_grassFoot_03.wav', 'Personagem/PZ_grassFoot_04.wav', 'Personagem/PZ_grassFoot_05.wav']
MADEIRA = ['Personagem/PZ_WoodFoot_01.wav', 'Personagem/PZ_WoodFoot_02.wav', 'Personagem/PZ_WoodFoot_03.wav']
som('personagem', 'Personagem/BH_MalePlayer_SubtleSadSigh_01.ogg', 4.4, -31)                        # a espera (antes do pensamento)
som('personagem', 'Personagem/JL_MalePlayer_ExerciseGrunts_01.ogg', 13.05, -32, 1.2)                # o esforço de levantar do chão
varia('personagem', GRAMA, [14.17, 14.6], -35, sd=1, lp=4500)                                         # os pés se ajeitam em pé
varia('personagem', GRAMA, [15.36, 15.8, 16.27, 16.73, 17.2, 17.63, 18.1, 18.53], -31, sd=3)          # 1ª pessoa: os passos dele, perto (medidos)
som('personagem', 'Personagem/male_heavybreathpanic.wav', 18.9, -33, 2.2, lp=2600)                  # trava olhando o céu: respiração curta
som('personagem', 'Personagem/BH_MalePlayer_FreezingShivers_01.ogg', 21.2, -34, 2.6, lp=3000)       # se encolhe sob o rotor
som('personagem', 'Personagem/BH_MalePlayer_FreezingShivers_02.ogg', 25.9, -31, 2.4)                # levanta tremendo quando o barulho vai embora
som('personagem', 'Personagem/male_heavybreathpanic.wav', 30.62, -33, .5, ss=.85, lp=3200, fo=.2)       # v11: o mato mexe: puxa o ar de uma vez
som('personagem', 'Personagem/BH_MalePlayer_FreezingShivers_01.ogg', 31.05, -35, .85, ss=.4, lp=2600, fo=.2)    # v11: no rosto, a respiração presa e tremida (antes: o mesmo pânico de sempre)
som('personagem', 'Personagem/male_heavybreathpanic.wav', 32.0, -30, .45, ss=.85, lp=3600, fo=.15)        # v20: o susto (o cervo): o ar entra de uma vez
som('personagem', 'Personagem/male_outofbreath_01.wav', 33.15, -36, 1.1, ss=.3, lp=2600, fi=.1, fo=.5)    # v20: o alívio, o ar sai devagar
varia('personagem', GRAMA, [31.37, 31.67], -35, sd=7, lp=3500)                                        # vira para o 1º barulho (medidos)
varia('personagem', GRAMA, [32.87, 33.2, 33.47, 33.93], -36, sd=9, lp=3500)                           # vira para o de trás (medidos)
varia('personagem', GRAMA, [36.27, 36.57, 36.83, 37.3], -35, sd=12, lp=3500)                          # vira para a trilha (medidos)
varia('personagem', GRAMA, [38.2, 38.97, 39.8, 40.55], -34, sd=15, lp=3500)                           # recua de costas, devagar (medidos)
# o balde (tempos do epheli.js v10)
varia('personagem', GRAMA, [44.07, 44.4], -33, sd=20, lp=3800)                                        # vira para o balde em dois passos
som('personagem', GRAMA[3], 44.78, -36, lp=1500, tom=.75)                                             # o joelho no chão
som('personagem', 'Jogo B42/object_barricade_metal_hit_01.ogg', FG_ALCA - .05, -41, .3, lp=5500, hp=1200, tom=1.8, fo=.12)   # v11: os dedos na alça deitada
som('personagem', 'Jogo B42/object_barricade_metal_place_01.ogg', ALCA_PE - .09, -39, .35, lp=5000, hp=900, tom=1.6, fo=.15)   # v11: a alça para em pé (o pino)
som('personagem', 'Itens e Comida/PZ_GetWater.wav', 45.3, -34, .9, ss=.2, lp=2600, tom=.92, fi=.08, fo=.4)   # levanta: a água balança dentro
varia('personagem', GRAMA, [45.97, 46.33], -32, sd=23, lp=3800)                                       # dois passos com o balde pesado
som('personagem', 'Itens e Comida/PZ_GetWater.wav', 46.0, -38, .5, ss=.6, lp=2200, tom=.85, fi=.05, fo=.25)
som('personagem', 'Personagem/male_outofbreath_01.wav', 46.1, -35, .5, ss=.3, lp=2800, fo=.15)          # o fôlego antes de jogar (agacha); v11: outro arquivo
varia('personagem', GRAMA, [46.47, 46.77], -35, sd=26, lp=3000, tv=.03)                               # firma os pés
som('personagem', 'Personagem/JL_MalePlayer_ExerciseGrunts_02.ogg', 46.5, -29, .9)                  # o esforço do arremesso (ergue)
som('personagem', 'Itens e Comida/PZ_FoodSwoosh.wav', AGUA0 - .3, -33, tom=.62, lp=3000)             # o balde balançando (o "swoosh" grave)
som('personagem', 'Itens e Comida/PZ_GetWater.wav', AGUA0, -32, .35, ss=.25, lp=4500, fi=.03, fo=.12)  # a água saindo pela boca
som('personagem', 'Agricultura e Pesca/waterSplash.ogg', TH - .08, -21)                             # a água no fogo
som('personagem', 'Agricultura e Pesca/waterSplash.ogg', TH + .16, -28, lp=2000, tom=.74)           # o resto da água, mais grave
som('personagem', 'Jogo B42/ext_world_rain_puddle_moderate.ogg', TH - .02, -27, 1.6, ss=8.0, hp=2600, fi=.05, fo=1.1)   # o chiado do vapor na brasa
som('personagem', 'Jogo B42/object_barricade_metal_place_01.ogg', CHAO - .09, -27, .6, tom=1.25, lp=6000, fo=.2)   # o balde bate no chão
som('personagem', 'Jogo B42/object_barricade_metal_hit_01.ogg', CHAO + .2 - .05, -36, .4, tom=1.3, lp=4000, fo=.15)   # e quica (v11: o outro metal do jogo)
varia('personagem', GRAMA, [47.42, 47.77, 48.1, 48.4, 48.7], -29, sd=40, tv=.07)                     # corre para a cabana (v11: medidos de novo)
varia('personagem', MADEIRA, [48.97, 49.1], -29, sd=60)                                               # entra: piso de madeira (freando)
varia('personagem', MADEIRA, [49.4], -33, sd=62)                                                        # o pé que firma no empurrão
som('personagem', 'Portas e Janelas/wooddoorcreaks.ogg', FECHA - .34, -33, .32, ss=23.3, lp=5000, fi=.03, fo=.12, trecho=True)   # v11: a porta empurrada range (v17: junto do giro da folha, 0,3 s)
som('personagem', 'Portas e Janelas/doorclose.wav', FECHA - .1, -20)                                 # bate a porta (o estalo no quadro em que fecha)
som('personagem', 'Portas e Janelas/lockDoor.ogg', FECHA + .5 - .66, -29)                              # e tranca
som('personagem', 'Personagem/male_heavybreathpanic.wav', CT[18] + .1, -31, 2.6, ss=4.0)               # o medo, de frente (v11: outro trecho, abaixo da fala)
som('personagem', 'Itens e Comida/PZ_Swallowing.wav', 36.62, -33)                                     # v11: acha o 1º zumbi e engole em seco
som('personagem', 'Personagem/BH_MalePlayer_FreezingShivers_02.ogg', 38.4, -36, 1.4, ss=.6, lp=2400, fo=.4)   # v11: recua com a respiração tremendo
som('personagem', 'Personagem/JL_MalePlayer_ExerciseGrunts_01.ogg', 47.38, -33, .5, ss=.05, tom=.95, fo=.15)   # v11: arranca para a cabana
som('personagem', 'Jogo B42/object_fence_wood_thump_low_damage_02.ogg', FECHA + .95, -37, lp=1500)     # v11: as costas dele batem na porta (encosta), abafado
som('personagem', 'Personagem/male_outofbreath_02.wav', FECHA + 1.05, -32, 3.0, lp=1800)               # ofegante lá dentro (abafado pela porta)
varia('personagem', ['Personagem/heart.wav'], [31.5 + k * .95 for k in range(4)], -34, sd=70, dv=1.2, tv=.02)   # tensão: o coração começa baixo
varia('personagem', ['Personagem/heart.wav'], [39.8 + k * .86 for k in range(4)] + [43.3 + k * .64 for k in range(5)], -31, sd=80, dv=1.2, tv=.02)   # e acelera

# ---- zumbis: nada antes de 36 s; o 1º geme longe quando ele o acha, passos no plano do ombro dele; depois de vários lados; o final: um coro
#      que cresce (cada arquivo uma vez), passos e o mato inteiro mexendo, com a reverberação da mata ----
som('zumbi', 'Zumbis/zombierand5.wav', 36.5, -32, pan=.1, lp=1500)
som('zumbi', 'Jogo B42/zombie_vocal_B_aggro_V2_01.ogg', CT[17] + .6, -31, pan=.1, lp=3200)
varia('zumbi', ['Zumbis/zombie_footstep_m_01.wav', 'Zumbis/zombie_footstep_m_02.wav', 'Zumbis/zombie_footstep_m_03.wav'], [CT[17] + .35 + k * .95 for k in range(3)], -34, pan=.1, sd=100, ataque=.44)
for f, t, db, pn in [('Zumbis/fzombierand2.wav', 40.55, -34, -.6), ('Zumbis/PZ_MaleZombie_02.wav', 47.1, -31, .6), ('Jogo B42/zombie_vocal_B_aggro_V2_05.ogg', 46.5, -33, -.3),
                     ('Zumbis/zombierand6.wav', 47.7, -35, .5), ('Zumbis/PZ_MaleZombie_04.wav', 48.3, -33, -.5)]:
    som('zumbi', f, t, db, pan=pn, lp=3500)
varia('zumbi', ['Agricultura e Pesca/bushes2.ogg', 'Agricultura e Pesca/bushes3.ogg'], [CT[19] + .2, CT[19] + .5], -34, pan=lambda k: [.6, -.5][k], sd=140, ataque=.6)   # eles saem da mata
seg('zumbi', 'Zumbis/zombieambient1.ogg', CT[19], END, -35)
GEM = ['Zumbis/zombierand1.wav', 'Zumbis/PZ_Female_zombie_01.wav', 'Zumbis/zombierand8.wav', 'Zumbis/PZ_MaleZombie_05.wav', 'Zumbis/fzombierand4.wav',
       'Zumbis/zombierand3.wav', 'Jogo B42/zombie_vocal_B_aggro_V2_03.ogg', 'Zumbis/PZ_MaleZombie_06.wav', 'Zumbis/fzombierand5.wav', 'Zumbis/zombierand9.wav',
       'Zumbis/PZ_MaleZombie_03.wav', 'Zumbis/zombierand7.wav']
for k in range(len(GEM)):   # final: abrindo o passa-baixa conforme a câmera sobe e os vê
    u = k / (len(GEM) - 1); t = CT[23] + .4 + (u ** .9) * 5.6 + R(k) * .25
    som('zumbi', GEM[k], t, -33 + 8 * u + (R(k + 40) - .5) * 2, pan=round(R(k + 80) * 1.6 - .8, 2), lp=1300 + int(4500 * u), tom=1 + (R(k + 90) - .5) * .1)
varia('zumbi', ['Zumbis/zombie_footstep_m_01.wav', 'Zumbis/zombie_footstep_m_02.wav', 'Zumbis/zombie_footstep_m_03.wav', 'Zumbis/zombie_footstep_m_04.wav'],
      [CT[23] + .6 + k * .5 + R(k + 120) * .15 for k in range(12)], -35, pan=lambda k: round(R(k + 160) * 1.6 - .8, 2), sd=130, dv=3, tv=.08, ataque=.44)
varia('zumbi', ['Agricultura e Pesca/bushes1.ogg', 'Agricultura e Pesca/bushes2.ogg', 'Agricultura e Pesca/bushes3.ogg'], [CT[23] + 1.0 + k * 1.8 for k in range(4)], -32,
      pan=lambda k: [-.6, .6, -.2, .4][k], sd=170, tv=.06, ataque=.6)

# ---- o helicóptero (chopper2 do jogo): o arquivo já é um sobrevoo inteiro (chega de longe, pico entre 18 e 24 s, vai embora; os primeiros 5 s
#      são mudos). H0: o pico cai no plano dele; +3 dB no plano pelos olhos do helicóptero (a câmera está nele) ----
HELI = 'Gerador e Helicoptero/chopper2.ogg'
H0, HPICO0, HPICO1 = 3.6, CT[9], CT[10]
VOL = f"if(between(t,{HPICO0 - H0},{HPICO1 - H0}),1.41,1)"
HELI_DB = -23.5 - nivel(HELI)   # o arquivo inteiro (integrado) a -23,5: no pico do plano dele fica no teto do canal (-12 LUFS em 3 s)

FALAS = [(x['id'], x['t'], x['texto']) for x in PLANO['falas']]
VOZ = {x['id']: x['voz'] for x in PLANO['falas']}
def _lufs(p, t=None, ss=0):
    r = subprocess.run(['ffmpeg', '-hide_banner'] + (['-ss', str(ss)] if ss else []) + (['-t', str(t)] if t else []) + ['-i', p, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True, errors='replace').stderr
    return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1])
GV = {a: (-19 if VOZ[a] == 'a' else -20.5) - _lufs(f'out/heli-voz/{a}.wav') for a, *_ in FALAS}   # v10: as duas vozes a 1,5 LU (canal: ±2)
GRITOS = {'a3', 'a4', 'a5'}
FIM, FIM_D = (round((PV[-1]['t'] + .3) * F) - 3 + round((PLANO['fim'] - PV[-1]['t']) * F) - 45 + 6) / F, 1.4   # fecha junto com o preto do último plano

ins, fil, grupos = [], [], {g: [] for g in IMPORTANCIA}
for k, (g, f, t, db, d, ss, rep, pn, lp, hp, tom, fi, fo) in enumerate(SONS):
    p = S + f; assert os.path.exists(p), p
    ins += (['-stream_loop', '-1'] if rep else []) + ['-i', p]
    d = min(d, END - t) if d else None
    fo = .35 if fo is None else fo
    cut = (f'atrim={ss}:{ss + d},asetpts=PTS-STARTPTS,' + (f'afade=t=out:st={max(0, d - fo):.3f}:d={fo},' if fo else '')) if d else (f'atrim=start={ss},asetpts=PTS-STARTPTS,' if ss else '')
    if fi: cut += f'afade=t=in:d={fi},'
    tm = f'asetrate={48000 * tom:.0f},aresample=48000,' if abs(tom - 1) > .002 else ''
    ms = int(max(0, t) * 1000)
    pan = f',pan=stereo|c0={min(1, 1 - pn):.2f}*c0|c1={min(1, 1 + pn):.2f}*c1' if pn else ''
    flt = (f'lowpass=f={lp},' if lp else '') + (f'highpass=f={hp},' if hp else '')
    fil.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=stereo,{cut}{tm}{flt}volume={db:.2f}dB{pan},adelay={ms}|{ms},aresample=async=1:first_pts=0[a{k}]')
    grupos[g].append(f'[a{k}]')
ns = len(SONS)
ins += ['-i', S + HELI]; ih = ns
fil.append(f"[{ih}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:{END - H0},asetpts=PTS-STARTPTS,volume={HELI_DB:.2f}dB,volume='{VOL}':eval=frame,"
           f"afade=t=in:d=2,adelay={int(H0 * 1000)}|{int(H0 * 1000)},aresample=async=1:first_pts=0,apad=whole_dur={END}[x_heli]")
grupos['heli'].append('[x_heli]')
# cada grupo: soma e um compressor suave que só segura picos (os níveis já vêm medidos)
for g, rot in grupos.items():
    fil.append(''.join(rot) + (f'amix=inputs={len(rot)}:normalize=0:duration=longest,' if len(rot) > 1 else 'anull,') +
               f'apad=whole_dur={END},atrim=0:{END},acompressor=threshold=-20dB:ratio=2:attack=10:release=250:makeup=1,volume={IMPORTANCIA[g]}dB' +
               (',aecho=0.8:0.6:140|310:0.22|0.12' if g == 'zumbi' else '') + f'[g_{g}]')   # zumbis: a reverberação da mata (vêm de longe)
fil.append(''.join(f'[g_{g}]' for g in grupos) + f'amix=inputs={len(grupos)}:normalize=0,acompressor=threshold=-18dB:ratio=2:attack=20:release=400:makeup=1[s0]')
# ---- música do jogo em blocos (arquivo, de, até, início no arquivo, entrada s, saída s, ganho relativo dB) ----
# v20: no tempo do vídeo; nada de música do rotor até o alívio do cervo (o silêncio é a tensão); a tensa entra no que o cervo fugia
MUSICA = [('alone', 0, vid(20.6), 3.0, .8, 2.2, 0),                # a espera: a solidão; sai sob o rotor que chega
          ('wwl_tense', vid(34.3), vid(T[23]) + .8, 3.5, 3.0, 1.4, 0),   # o galho estala: entra baixo e cresce sozinha até a corrida
          ('the_horde', vid(T[23]) - .1, END_V, 4.0, 1.2, 0, 1.5)]   # o final: as hordas
im0 = ns + 1
for j, (m, a, b, ss, fi, fo, gd) in enumerate(MUSICA):
    ins += ['-i', f'assets/music/{m}.ogg']
    ms = int(a * 1000)
    fil.append(f"[{im0 + j}:a]aresample=48000,aformat=channel_layouts=stereo,atrim={ss}:{ss + b - a},asetpts=PTS-STARTPTS,afade=t=in:d={fi}" +
               (f",afade=t=out:st={b - a - fo:.2f}:d={fo}" if fo else '') + f",volume={-26 - _lufs(f'assets/music/{m}.ogg', b - a, ss) + gd:.2f}dB,adelay={ms}|{ms},aresample=async=1:first_pts=0,apad=whole_dur={END}[mu{j}]")
fil.append(''.join(f'[mu{j}]' for j in range(len(MUSICA))) + f'amix=inputs={len(MUSICA)}:normalize=0,atrim=0:{END},afade=t=out:st={FIM - 1:.2f}:d={FIM_D + 1:.2f}[mraw]')
iv0 = im0 + len(MUSICA)
for a, *_ in FALAS: ins += ['-i', f'out/heli-voz/{a}.wav']
# v18: gemidos de 44,95/45,55/46,2 empurrados para 46,5/47,1/47,7 (a fala "A fogueira... vão me ver." vai de 44,0 a 46,3)
# v7: a mesma cadeia em todas as falas dele = a identidade (homem de uns 45 anos, cansado e contido); o pensamento, mais grave e íntimo
IDENT = 'highpass=f=85,equalizer=f=170:t=q:w=1:g=2.5,equalizer=f=3200:t=q:w=1.4:g=-2.5,asetrate=48000*0.965,aresample=48000,atempo=1.0363,acompressor=threshold=-24dB:ratio=2:attack=15:release=150:makeup=1.5'   # v18: compressão mais leve = a emoção da voz nova passa (antes ratio 3 achatava)
for j, (a, t0, _) in enumerate(FALAS):
    ms = int(t0 * 1000); src = f'[{iv0 + j}:a]aresample=48000,aformat=channel_layouts=stereo,volume={GV[a]:.2f}dB,{IDENT},lowpass=f=9500,afade=t=in:d=0.03'
    if a == 'a5': fil.append(f'{src},lowpass=f=1600,volume=-9dB,aecho=0.8:0.7:260|600:0.35|0.2,adelay={ms}|{ms},aresample=async=1:first_pts=0[v{j}]')
    elif a in GRITOS: fil.append(f'{src},aecho=0.8:0.6:180|420:0.28|0.16,adelay={ms}|{ms},aresample=async=1:first_pts=0[v{j}]')
    elif VOZ[a] == 'a': fil.append(f'{src},aecho=0.8:0.5:60:0.12,adelay={ms}|{ms},aresample=async=1:first_pts=0[v{j}]')
    else:   # a voz na cabeça: colada no ouvido, um pouco mais grave
        fil.append(f'{src},asetrate=48000*0.975,aresample=48000,atempo=1.0256,lowpass=f=7200,aecho=0.8:0.55:45|110:0.2|0.12,adelay={ms}|{ms},aresample=async=1:first_pts=0[v{j}]')
fil.append(''.join(f'[v{j}]' for j in range(len(FALAS))) + f'amix=inputs={len(FALAS)}:normalize=0,apad=whole_dur={END},atrim=0:{END},volume=GVZ_dB,asplit=3[v][vk][vm]')
SEGS = []   # (início no mundo, duração no mundo, velocidade): um trecho por plano; atempo leva a duração do mundo para a do plano
for i, p in enumerate(PV):
    a = 0 if i == 0 else p['t'] + .2; b = PV[i + 1]['t'] + .2 if i + 1 < len(PV) else END_V
    SEGS.append((mw(i, a), (b - a) * VEL[i], VEL[i]))
fil.append('[s0]asplit=%d%s' % (len(SEGS), ''.join(f'[sg{j}]' for j in range(len(SEGS)))))
for j, (w, d, v) in enumerate(SEGS):
    dv = d / v; fil.append(f'[sg{j}]atrim=start={max(0, w):.4f}:end={w + d:.4f},asetpts=PTS-STARTPTS' + (f',atempo={v:.4f}' if abs(v - 1) > 1e-4 else '') +
                           f',afade=t=in:d=0.02,afade=t=out:st={max(0, dv - .02):.4f}:d=0.02[sh{j}]')
fil.append(''.join(f'[sh{j}]' for j in range(len(SEGS))) + f'concat=n={len(SEGS)}:v=0:a=1,apad=whole_dur={END},atrim=0:{END}[s0v]')
fil.append('[s0v][vk]sidechaincompress=threshold=0.04:ratio=3:attack=30:release=450:makeup=1[s]')        # os efeitos abaixam sob a voz
fil.append('[mraw][vm]sidechaincompress=threshold=0.02:ratio=4:attack=60:release=700:makeup=1[m]')     # a música abaixa mais sob a voz
os.makedirs('out', exist_ok=True)
FILTRO = 'out/heli-filtro.txt'
GVZ = 0
def mix(saida, mapa):
    open(FILTRO, 'w', encoding='utf-8').write(';'.join(fil + [mapa]).replace('GVZ_', f'{GVZ:.2f}'))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-/filter_complex', FILTRO, '-map', '[o]', '-t', str(END), '-ar', '48000', saida], check=True)
# 1ª: só a voz (já com a cadeia da identidade) em -20 LUFS, como o canal pede antes do ajuste final
VOZ_TMP = 'out/heli-voz-tmp.wav'; mix(VOZ_TMP, '[s]anullsink;[m]anullsink;[v]anull[o]')
GVZ = -20 - _lufs(VOZ_TMP); os.remove(VOZ_TMP)
# 2ª: só a música, para pôr os blocos em -33 LUFS (13 LU abaixo da voz) na proporção da mixagem antes do ajuste final
MUS_TMP = 'out/heli-mus.wav'; mix(MUS_TMP, '[v]anullsink;[s]anullsink;[m]anull[o]')
GM = -33 - _lufs(MUS_TMP); os.remove(MUS_TMP)
TMP = 'out/heli-mix-bruto.wav'
# v17 (revisão pelo doc 16: a música saía em -27,6 LUFS no vídeo): os -33 valem no vídeo PRONTO, depois do ganho final que leva tudo a
# -16 LUFS. A música entra em -33 menos esse ganho; como ela mexe pouco no total, 2–3 passadas bastam.
GM0, ga = GM, 0
for _ in range(4):
    GM = GM0 - ga
    mix(TMP, f'[m]volume={GM:.2f}dB[mm];[v][s][mm]amix=inputs=3:normalize=0:duration=longest,asetpts=N/SR/TB,afade=t=out:st={FIM:.2f}:d={FIM_D:.2f}:curve=qsin,alimiter=limit=0.84:attack=3:release=60[o]')
    I = _lufs(TMP); ga1 = -16 - I
    if abs(ga1 - ga) < .2: ga = ga1; break
    ga = ga1
MUS_TMP = 'out/heli-mus.wav'; mix(MUS_TMP, f'[v]anullsink;[s]anullsink;[m]volume={GM + ga:.2f}dB[o]'); LM = _lufs(MUS_TMP); os.remove(MUS_TMP)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', TMP, '-af', f'volume={ga:.2f}dB,alimiter=limit=0.66:attack=2:release=50:level=disabled', '-t', f'{END_V:.3f}', '-ar', '48000', 'out/heli-sfx.wav'], check=True)
os.remove(TMP); os.remove(FILTRO); json.dump(NIV, open(CACHE, 'w', encoding='utf-8'), indent=0)
print(f'ok: out/heli-sfx.wav ({END:.1f} s; {ns} sons em {len(grupos)} grupos; voz {GVZ:+.1f} dB; música {GM:+.1f} dB; mix {I:.1f} LUFS -> ganho {ga:+.1f} dB; música no vídeo {LM:.1f} LUFS)')
