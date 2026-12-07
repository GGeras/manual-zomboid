#!/usr/bin/env python3
"""add_animais.py — animais da B42 COM esqueleto e animações ORIGINAIS do jogo (andar, correr, parado, comer, carinho).
Grava em assets/animais.js (o pz.js mescla em MODELS):
  skel['A_cow'|'A_sheep'|'A_hen'|'A_rooster'], mesh['A_cow'...] (malha com pele) e clips 'cow_walk', 'sheep_run', 'hen_idle'...
Uso (na raiz de projeto/):  python pipeline/pz/add_animais.py "<...>/ProjectZomboid/media"   [--so cow_eat cow_walk = só esses clipes]
Arquivos usados (pasta media do jogo):
  models_X/Skinned/CowBody.x, Sheep_EweFleece.x, Chicken_Hen.x, Chicken_Cockrel.x
  anims_X/Cow/Cow_*.x, anims_X/Sheep/Sheep_*.x, anims_X/Chicken/Chk_*.x"""
import sys, os, json
sys.path.insert(0, os.path.dirname(__file__)); import xparse
from convert import skeleton, mesh
from add_clips import clip, so
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, '..', '..', 'assets', 'animais.js')   # separado do models.js (pz.js mescla os dois)
ANIMAIS = {
  'A_cow':     ('CowBody.x',         {'cow_walk': 'Cow/Cow_Walk.x', 'cow_run': 'Cow/Cow_Run.x', 'cow_idle': 'Cow/Cow_Idle01.x', 'cow_eat': 'Cow/Cow_IdleEating01.x', 'cow_pet': 'Cow/Cow_IdlePetting.x', 'cow_onhook': 'Cow/Cow_OnHook.x', 'cow_dead': 'Cow/Cow_Dead.x'}),
  'A_cowskel': ('Cow_Skeleton.x',    {}),   # EP38: esqueleto da vaca (animationsMesh = CowAndBull: usa os clipes cow_*); textura do jogo CowBull_Skeleton_Butchered
  'A_sheep':   ('Sheep_EweFleece.x', {'sheep_walk': 'Sheep/Sheep_Walk.x', 'sheep_run': 'Sheep/Sheep_Run.x', 'sheep_idle': 'Sheep/Sheep_Idle01.x', 'sheep_eat': 'Sheep/Sheep_IdleEating01.x', 'sheep_pet': 'Sheep/Sheep_IdlePetting.x'}),
  'A_sheared': ('Sheep_EweSheared.x', {}),
  'A_hen':     ('Chicken_Hen.x',     {'hen_walk': 'Chicken/Chk_Walk.x', 'hen_run': 'Chicken/Chk_Run.x', 'hen_idle': 'Chicken/Chk_Idle01.x', 'hen_eat': 'Chicken/Chk_Eating01.x'}),
  'A_rooster': ('Chicken_Cockrel.x', {'rooster_walk': 'Chicken/Chk_Cock_Walk.x', 'rooster_run': 'Chicken/Chk_Cock_Run.x', 'rooster_idle': 'Chicken/Chk_Cock_Idle01.x', 'rooster_eat': 'Chicken/Chk_Cock_Eating01.x'}),
  'A_pig':     ('FarmPig_SowBody.x', {'pig_walk': 'Pig/FarmPig_Walk.x', 'pig_run': 'Pig/FarmPig_Run.x', 'pig_idle': 'Pig/FarmPig_Idle01.x', 'pig_eat': 'Pig/FarmPig_IdleEating01.x', 'pig_pet': 'Pig/FarmPig_PettingIdle.x'}),   # lote 07/12: porca (textura FarmPig); os clipes servem ao javali
  'A_boar':    ('FarmPig_BoarBody.x', {}),   # javali (textura FarmPig_Boar), usa os clipes pig_*
  'A_deer':    ('DeerStag.x',        {'deer_walk': 'Deer/DeerStag_Walk.x', 'deer_run': 'Deer/DeerStag_Run.x', 'deer_idle': 'Deer/DeerStag_Idle01.x', 'deer_eat': 'Deer/DeerStag_IdleEating01.x'}),   # cervo macho (textura DeerStag); a corça usa os clipes deer_*
  'A_doe':     ('DeerDoe.x',         {}),   # corça (textura DeerDoe)
  # --- lote 2 (07/12): todos os animais do jogo que faltavam (definições em lua/shared/Definitions/animal) ---
  'A_bull':    ('Bull_Body.x', {}),   # touro: usa os clipes cow_* (animationsMesh CowAndBull)
  'A_calf':    ('CowCalf_Body.x', {'calf_walk': 'Cow/CowCalf_Walk.x', 'calf_run': 'Cow/CowCalf_Run.x', 'calf_idle': 'Cow/CowCalf_Idle01.x', 'calf_eat': 'Cow/CowCalf_IdleFeeding.x', 'calf_pet': 'Cow/CowCalf_IdlePetting.x'}),
  'A_ram':     ('Sheep_RamFleece.x', {'ram_walk': 'Sheep/SheepRam_Walk.x', 'ram_run': 'Sheep/SheepRam_Run.x', 'ram_idle': 'Sheep/SheepRam_Idle01.x', 'ram_eat': 'Sheep/SheepRam_IdleEating01.x', 'ram_pet': 'Sheep/SheepRam_IdlePetting.x'}),
  'A_ramsheared': ('Sheep_RamSheared.x', {}),
  'A_lamb':    ('Sheep_Lamb.x', {'lamb_walk': 'Sheep/SheepLamb_Walk.x', 'lamb_run': 'Sheep/SheepLamb_Run.x', 'lamb_idle': 'Sheep/SheepLamb_Idle01.x', 'lamb_eat': 'Sheep/SheepLamb_IdleEating01.x', 'lamb_pet': 'Sheep/SheepLamb_IdlePetting.x'}),
  'A_chick':   ('Chicken_Chick.x', {'chick_walk': 'Chicken/Chk_Chick_Walk.x', 'chick_run': 'Chicken/Chk_Chick_Run.x', 'chick_idle': 'Chicken/Chk_Chick_Idle01.x', 'chick_eat': 'Chicken/Chk_Chick_Eating01.x'}),
  'A_piglet':  ('FarmPig_PigletBody.x', {'piglet_walk': 'Pig/Piglet_Walk.x', 'piglet_run': 'Pig/Piglet_Run.x', 'piglet_idle': 'Pig/Piglet_Idle01.x', 'piglet_eat': 'Pig/Piglet_IdleEating01.x', 'piglet_pet': 'Pig/Piglet_PettingIdle.x'}),
  'A_fawn':    ('DeerFawn.x', {'fawn_walk': 'Deer/DeerFawn_Walk.x', 'fawn_run': 'Deer/DeerFawn_Run.x', 'fawn_idle': 'Deer/DeerFawn_Idle01.x'}),
  'A_mouse':   ('Mouse_Body.x', {'mouse_walk': 'Mouse/Mouse_Walk.x', 'mouse_run': 'Mouse/Mouse_Run.x', 'mouse_idle': 'Mouse/Mouse_Idle01.x', 'mouse_eat': 'Mouse/Mouse_Eating.x'}),
  'A_rabbit':  ('Rab_Body.x', {'rabbit_walk': 'Rabbit/Rab_Walk.x', 'rabbit_run': 'Rabbit/Rab_Run.x', 'rabbit_idle': 'Rabbit/Rab_Idle01.x', 'rabbit_eat': 'Rabbit/Rab_Eating01.x'}),
  'A_kitten':  ('RabKitten_Body.x', {'kitten_walk': 'Rabbit/RabKitten_Walk.x', 'kitten_run': 'Rabbit/RabKitten_Run.x', 'kitten_idle': 'Rabbit/RabKitten_Idle01.x', 'kitten_eat': 'Rabbit/RabKitten_Eating01.x'}),
  'A_raccoon': ('Raccoon_Body.x', {'raccoon_walk': 'Raccoon/Rac_Walk.x', 'raccoon_run': 'Raccoon/Rac_Run.x', 'raccoon_idle': 'Raccoon/Rac_Idle01.x'}),
  'A_rat':     ('Rat_Body.x', {'rat_walk': 'Rat/Rat_Walk.x', 'rat_run': 'Rat/Rat_Run.x', 'rat_idle': 'Rat/Rat_Idle01.x', 'rat_eat': 'Rat/Rat_Eating.x'}),
  'A_turkey':  ('Turkey.x', {'turkey_walk': 'Turkey/Turk_Walk.x', 'turkey_run': 'Turkey/Turk_Run.x', 'turkey_idle': 'Turkey/Turk_Idle01.x', 'turkey_eat': 'Turkey/Turk_Eating.x'}),
  'A_poult':   ('Turkey_Poult.x', {'poult_walk': 'Turkey_Poult/TurkPoult_Walk.x', 'poult_run': 'Turkey_Poult/TurkPoult_Run.x', 'poult_idle': 'Turkey_Poult/TurkPoult_Idle01.x', 'poult_eat': 'Turkey_Poult/TurkPoult_Eating.x'}),
}
# Texturas por raça, do jogo (media/textures/Body). padrão = a raça de antes (cor que o canal já usava) ou a 1ª do jogo; v = raça -> arquivo.
VARIANTES = {
  'A_cow':   ('angus',   {'angus': 'Cow_Black', 'holstein': 'Cow_BW_01', 'simmental': 'Cow_Brown_01'}),
  'A_bull':  ('angus',   {'angus': 'Bull_Black', 'holstein': 'Bull_BW_01', 'simmental': 'Bull_Brown_01'}),
  'A_calf':  ('angus',   {'angus': 'Cow_Black', 'holstein': 'Cow_BW_01', 'simmental': 'Cow_Brown_01'}),
  'A_sheep': ('suffolk', {'suffolk': 'Sheep', 'friesian': 'Sheep_White'}), 'A_sheared': ('suffolk', {'suffolk': 'Sheep', 'friesian': 'Sheep_White'}),
  'A_ram':   ('suffolk', {'suffolk': 'Sheep', 'friesian': 'Sheep_White'}), 'A_ramsheared': ('suffolk', {'suffolk': 'Sheep', 'friesian': 'Sheep_White'}),
  'A_lamb':  ('suffolk', {'suffolk': 'Sheep', 'friesian': 'Sheep_White'}),
  'A_hen':   ('rhodeisland', {'rhodeisland': 'Chicken', 'leghorn': 'Chicken_White'}),
  'A_rooster': ('rhodeisland', {'rhodeisland': 'Cockerel', 'leghorn': 'Cockerel_White'}),
  'A_chick': ('padrao', {'padrao': 'Chick'}),
  'A_pig':   ('landrace', {'landrace': 'FarmPig', 'largeblack': 'FarmPig_Black'}), 'A_piglet': ('landrace', {'landrace': 'FarmPig', 'largeblack': 'FarmPig_Black'}),
  'A_boar':  ('landrace', {'landrace': 'FarmPig_Boar', 'largeblack': 'FarmPig_Boar_Black'}),
  'A_deer':  ('padrao', {'padrao': 'DeerStag'}), 'A_doe': ('padrao', {'padrao': 'DeerDoe'}), 'A_fawn': ('padrao', {'padrao': 'DeerFawn'}),
  'A_mouse': ('golden',  {'golden': 'Mouse_Golden', 'white': 'Mouse_White', 'deer': 'Mouse_Deer'}),
  'A_rabbit': ('appalachian', {'appalachian': 'Rabbit_Appalachian', 'cottontail': 'Rabbit_Cottontail', 'swamp': 'Rabbit_Swamp'}),
  'A_kitten': ('appalachian', {'appalachian': 'Rabbit_Kitten_Appalachian', 'cottontail': 'Rabbit_Kitten_Cottontail', 'swamp': 'Rabbit_Kitten_Swamp'}),
  'A_raccoon': ('padrao', {'padrao': 'Raccoon'}),
  'A_rat':   ('grey', {'grey': 'Rat', 'white': 'Rat_White'}),
  'A_turkey': ('macho', {'macho': 'Turkey', 'perua': 'Turkey_Hen'}), 'A_poult': ('padrao', {'padrao': 'Turkey_Poult'}),
}
if __name__ == '__main__':
    import base64
    media = sys.argv[1].rstrip('/' + chr(92)); todos = '--todos' in sys.argv   # padrão: só ACRESCENTA o que falta (o que já existe, e foi aprovado, não muda); --todos refaz tudo
    s = open(OUT, encoding='utf-8', newline='').read(); M = json.loads(s[s.index('{'):s.rindex('}') + 1])
    for k in ('skel', 'mesh', 'clips', 'tex'): M.setdefault(k, {})
    novo = {'skel': {}, 'mesh': {}, 'clips': {}}   # os novos entram ANTES dos antigos: catalogo.py corta cada clipe no próximo, então o hash dos antigos não muda
    for key, (f, clips) in ANIMAIS.items():
        if so() is not None:   # só os clipes pedidos: malha e esqueleto ficam como estão
            for k, a in clips.items():
                if k in so(): M['clips'][k] = clip(os.path.join(media, 'anims_X', a)); print(f"  clip {k:14s} {M['clips'][k]['n']:4d} quadros  {a}")
            continue
        if key in M['mesh'] and not todos: continue
        p = os.path.join(media, 'models_X', 'Skinned', f)
        novo['skel'][key] = skeleton(p); novo['mesh'][key] = mesh(p)
        m = novo['mesh'][key]; print(f"{key:10s} {len(m['pos']) // 3:5d} vértices  {len(m['bones']):3d} ossos  {f}")
        for k, a in clips.items():
            if k in M['clips'] and not todos: continue
            novo['clips'][k] = clip(os.path.join(media, 'anims_X', a)); print(f"  clip {k:14s} {novo['clips'][k]['n']:4d} quadros  {a}")
    for sec in ('skel', 'mesh', 'clips'):
        if todos: M[sec].update(novo[sec])
        else: M[sec] = {**novo[sec], **M[sec]}
    # texturas originais do jogo por raça (regra 14) + tabela de variantes
    M['vari'] = {}
    for key, (pad, v) in VARIANTES.items():
        M['vari'][key] = {'padrao': pad, 'v': {r: 'tx_' + a.lower() for r, a in v.items()}}
        for r, a in v.items():
            t = 'tx_' + a.lower()
            if t in M['tex'] and not todos: continue
            M['tex'][t] = 'data:image/png;base64,' + base64.b64encode(open(os.path.join(media, 'textures', 'Body', a + '.png'), 'rb').read()).decode(); print('  textura', t)
    cab = s[:s.index('export default')]   # mantém o comentário do topo
    open(OUT, 'w', encoding='utf-8', newline='').write(cab + 'export default ' + json.dumps(M, separators=(',', ':')) + ';' + chr(10))
    print('animais.js', os.path.getsize(OUT) // 1024, 'KB')
