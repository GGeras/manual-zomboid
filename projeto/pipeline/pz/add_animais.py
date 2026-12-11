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
# --- mega revisão 07/12: TODOS os clipes dos AnimSets do jogo (media/AnimSets/<animset>) que faltavam (202). Numa chave que já existe só entram
#     os clipes novos, NA FRENTE do dict (o hash dos antigos não muda). Nomes: _dead/_death (morto/morrendo), _hit (golpe), _attack (cabeçada,
#     mordida, garra), _idle2.._idle6, _eat2, _feed (mamando), _sitin/_sit/_sitout (deitar), _sat (choco), _onhook (gancho), _alert/_alertl/_alertr,
#     _jump (cordeiro), _runfast (coelho), _climbup/_climbdown e _liein/_lie/_lieout (guaxinim), calf_idle0 (CowCalf_Idle, reboque).
#     A corça ganha os 15 clipes Deer_* dela (animationsMesh Deer_Doe; antes usava os do macho). Fora: DeerFawn_IdleEating01 (o AnimSet cita, o
#     arquivo não existe) e Chk_SatIdle01 no AnimSet do peru (clipe da galinha).
CLIPES_NOVOS = {
  'A_deer':   {'deer_alert': 'Deer/DeerStag_AlertLookFwd.x', 'deer_alertl': 'Deer/DeerStag_AlertLookLeft.x', 'deer_alertr': 'Deer/DeerStag_AlertLookRight.x', 'deer_dead': 'Deer/DeerStag_Dead.x', 'deer_death': 'Deer/DeerStag_Death.x', 'deer_idle2': 'Deer/DeerStag_Idle02.x', 'deer_idle3': 'Deer/DeerStag_Idle03.x', 'deer_sitin': 'Deer/DeerStag_IdleToSitting.x', 'deer_onhook': 'Deer/DeerStag_OnHook.x', 'deer_sit': 'Deer/DeerStag_SittingIdle.x', 'deer_sitout': 'Deer/DeerStag_SittingToStanding.x'},
  'A_doe':    {'doe_alert': 'Deer/Deer_AlertLookFwd.x', 'doe_alertl': 'Deer/Deer_AlertLookLeft.x', 'doe_alertr': 'Deer/Deer_AlertLookRight.x', 'doe_dead': 'Deer/Deer_Dead.x', 'doe_death': 'Deer/Deer_Death.x', 'doe_idle': 'Deer/Deer_Idle01.x', 'doe_idle2': 'Deer/Deer_Idle02.x', 'doe_idle3': 'Deer/Deer_Idle03.x', 'doe_eat': 'Deer/Deer_IdleEating01.x', 'doe_sitin': 'Deer/Deer_IdleToSitting.x', 'doe_onhook': 'Deer/Deer_OnHook.x', 'doe_run': 'Deer/Deer_Run.x', 'doe_sit': 'Deer/Deer_SittingIdle.x', 'doe_sitout': 'Deer/Deer_SittingToStanding.x', 'doe_walk': 'Deer/Deer_Walk.x'},
  'A_fawn':   {'fawn_alert': 'Deer/DeerFawn_AlertLookFwd.x', 'fawn_alertl': 'Deer/DeerFawn_AlertLookLeft.x', 'fawn_alertr': 'Deer/DeerFawn_AlertLookRight.x', 'fawn_dead': 'Deer/DeerFawn_Dead.x', 'fawn_death': 'Deer/DeerFawn_Death.x', 'fawn_idle2': 'Deer/DeerFawn_Idle02.x', 'fawn_idle3': 'Deer/DeerFawn_Idle03.x', 'fawn_sitin': 'Deer/DeerFawn_IdleToSitting.x', 'fawn_onhook': 'Deer/DeerFawn_OnHook.x', 'fawn_sit': 'Deer/DeerFawn_SittingIdle.x', 'fawn_sitout': 'Deer/DeerFawn_SittingToStanding.x'},
  'A_chick':  {'chick_dead': 'Chicken/Chk_Chick_Dead.x', 'chick_death': 'Chicken/Chk_Chick_Death.x', 'chick_eat2': 'Chicken/Chk_Chick_Eating02.x', 'chick_idle2': 'Chicken/Chk_Chick_Idle02.x', 'chick_idle3': 'Chicken/Chk_Chick_Idle03.x', 'chick_idle4': 'Chicken/Chk_Chick_Idle04.x', 'chick_idle5': 'Chicken/Chk_Chick_Idle05.x', 'chick_sat': 'Chicken/Chk_Chick_SatIdle01.x', 'chick_sat2': 'Chicken/Chk_Chick_SatIdle02.x', 'chick_sat3': 'Chicken/Chk_Chick_SatIdle03.x'},
  'A_hen':    {'hen_dead': 'Chicken/Chk_Dead.x', 'hen_death': 'Chicken/Chk_Death.x', 'hen_eat2': 'Chicken/Chk_Eating02.x', 'hen_hit': 'Chicken/Chk_HitReaction.x', 'hen_idle2': 'Chicken/Chk_Idle02.x', 'hen_idle3': 'Chicken/Chk_Idle03.x', 'hen_idle4': 'Chicken/Chk_Idle04.x', 'hen_idle5': 'Chicken/Chk_Idle05.x', 'hen_idle6': 'Chicken/Chk_Idle06.x', 'hen_sat': 'Chicken/Chk_SatIdle01.x', 'hen_sat2': 'Chicken/Chk_SatIdle02.x'},
  'A_rooster': {'rooster_attack': 'Chicken/Chk_Cock_Attack_Claw.x', 'rooster_dead': 'Chicken/Chk_Cock_Dead.x', 'rooster_death': 'Chicken/Chk_Cock_Death.x', 'rooster_eat2': 'Chicken/Chk_Cock_Eating02.x', 'rooster_hit': 'Chicken/Chk_Cock_HitReaction.x', 'rooster_idle2': 'Chicken/Chk_Cock_Idle02.x', 'rooster_idle3': 'Chicken/Chk_Cock_Idle03.x', 'rooster_idle4': 'Chicken/Chk_Cock_Idle04.x', 'rooster_idle5': 'Chicken/Chk_Cock_Idle05.x', 'rooster_idle6': 'Chicken/Chk_Cock_Idle06.x', 'rooster_sat': 'Chicken/Chk_Cock_SatIdle01.x', 'rooster_sat2': 'Chicken/Chk_Cock_SatIdle02.x'},
  'A_cow':    {'cow_attack': 'Cow/Cow_Attack_HeadSwipe.x', 'cow_death': 'Cow/Cow_Death.x', 'cow_hit': 'Cow/Cow_HitReaction.x', 'cow_idle2': 'Cow/Cow_Idle02.x', 'cow_idle3': 'Cow/Cow_Idle03.x', 'cow_idle4': 'Cow/Cow_Idle04.x', 'cow_idle5': 'Cow/Cow_Idle05.x', 'cow_sit': 'Cow/Cow_Sit_Idle01.x', 'cow_sitin': 'Cow/Cow_Sit_In.x', 'cow_sitout': 'Cow/Cow_Sit_Out.x'},
  'A_calf':   {'calf_dead': 'Cow/CowCalf_Dead.x', 'calf_death': 'Cow/CowCalf_Death.x', 'calf_hit': 'Cow/CowCalf_HitReaction.x', 'calf_idle0': 'Cow/CowCalf_Idle.x', 'calf_idle2': 'Cow/CowCalf_Idle02.x', 'calf_idle3': 'Cow/CowCalf_Idle03.x', 'calf_idle4': 'Cow/CowCalf_Idle04.x', 'calf_idle5': 'Cow/CowCalf_Idle05.x', 'calf_eat2': 'Cow/CowCalf_IdleEat01.x', 'calf_onhook': 'Cow/CowCalf_OnHook.x'},
  'A_sheep':  {'sheep_dead': 'Sheep/Sheep_Dead.x', 'sheep_death': 'Sheep/Sheep_Death.x', 'sheep_idle2': 'Sheep/Sheep_Idle02.x', 'sheep_idle3': 'Sheep/Sheep_Idle03.x', 'sheep_idle4': 'Sheep/Sheep_Idle04.x', 'sheep_idle5': 'Sheep/Sheep_Idle05.x', 'sheep_idle6': 'Sheep/Sheep_Idle06.x', 'sheep_eat2': 'Sheep/Sheep_IdleEating02.x', 'sheep_onhook': 'Sheep/Sheep_OnHook.x', 'sheep_sit': 'Sheep/Sheep_Sit_Idle01.x', 'sheep_sitin': 'Sheep/Sheep_Sit_In.x', 'sheep_sitout': 'Sheep/Sheep_Sit_Out.x'},
  'A_ram':    {'ram_attack': 'Sheep/SheepRam_Attack_Headbutt.x', 'ram_dead': 'Sheep/SheepRam_Dead.x', 'ram_death': 'Sheep/SheepRam_Death.x', 'ram_hit': 'Sheep/SheepRam_HitReaction.x', 'ram_idle2': 'Sheep/SheepRam_Idle02.x', 'ram_idle3': 'Sheep/SheepRam_Idle03.x', 'ram_idle4': 'Sheep/SheepRam_Idle04.x', 'ram_idle5': 'Sheep/SheepRam_Idle05.x', 'ram_eat2': 'Sheep/SheepRam_IdleEating02.x', 'ram_onhook': 'Sheep/SheepRam_OnHook.x', 'ram_sit': 'Sheep/SheepRam_Sit_Idle01.x', 'ram_sitin': 'Sheep/SheepRam_Sit_In.x', 'ram_sitout': 'Sheep/SheepRam_Sit_Out.x'},
  'A_lamb':   {'lamb_dead': 'Sheep/SheepLamb_Dead.x', 'lamb_death': 'Sheep/SheepLamb_Death.x', 'lamb_idle2': 'Sheep/SheepLamb_Idle02.x', 'lamb_idle3': 'Sheep/SheepLamb_Idle03.x', 'lamb_idle4': 'Sheep/SheepLamb_Idle04.x', 'lamb_idle5': 'Sheep/SheepLamb_Idle05.x', 'lamb_idle6': 'Sheep/SheepLamb_Idle06.x', 'lamb_eat2': 'Sheep/SheepLamb_IdleEating02.x', 'lamb_feed': 'Sheep/SheepLamb_IdleFeeding.x', 'lamb_jump': 'Sheep/SheepLamb_JumpSkip.x', 'lamb_sit': 'Sheep/SheepLamb_Sit_Idle01.x', 'lamb_sitin': 'Sheep/SheepLamb_Sit_In.x', 'lamb_sitout': 'Sheep/SheepLamb_Sit_Out.x'},
  'A_mouse':  {'mouse_dead': 'Mouse/Mouse_Dead.x', 'mouse_death': 'Mouse/Mouse_Death.x', 'mouse_idle2': 'Mouse/Mouse_Idle02.x', 'mouse_idle3': 'Mouse/Mouse_Idle03.x', 'mouse_idle4': 'Mouse/Mouse_Idle04.x'},
  'A_pig':    {'pig_attack': 'Pig/FarmPig_Attack_Bite.x', 'pig_dead': 'Pig/FarmPig_Dead.x', 'pig_death': 'Pig/FarmPig_Death.x', 'pig_hit': 'Pig/FarmPig_HitReaction.x', 'pig_idle2': 'Pig/FarmPig_Idle02.x', 'pig_idle3': 'Pig/FarmPig_Idle03.x', 'pig_eat2': 'Pig/FarmPig_IdleEating02.x', 'pig_onhook': 'Pig/FarmPig_OnHook.x', 'pig_sit': 'Pig/FarmPig_Sit_Idle01.x', 'pig_sitin': 'Pig/FarmPig_Sit_In.x', 'pig_sitout': 'Pig/FarmPig_Sit_Out.x'},
  'A_piglet': {'piglet_dead': 'Pig/Piglet_Dead.x', 'piglet_hit': 'Pig/Piglet_HitReaction.x', 'piglet_idle2': 'Pig/Piglet_Idle02.x', 'piglet_idle3': 'Pig/Piglet_Idle03.x', 'piglet_eat2': 'Pig/Piglet_IdleEating02.x', 'piglet_feed': 'Pig/Piglet_IdleFeeding.x', 'piglet_sit': 'Pig/Piglet_Sit_Idle01.x', 'piglet_sitout': 'Pig/Piglet_Sit_Out.x'},
  'A_rabbit': {'rabbit_dead': 'Rabbit/Rab_Dead.x', 'rabbit_death': 'Rabbit/Rab_Death.x', 'rabbit_idle2': 'Rabbit/Rab_Idle02.x', 'rabbit_idle3': 'Rabbit/Rab_Idle03.x', 'rabbit_idle4': 'Rabbit/Rab_Idle04.x', 'rabbit_idle5': 'Rabbit/Rab_Idle05.x', 'rabbit_idle6': 'Rabbit/Rab_Idle06.x', 'rabbit_runfast': 'Rabbit/Rab_RunFast.x'},
  'A_kitten': {'kitten_dead': 'Rabbit/RabKitten_Dead.x', 'kitten_death': 'Rabbit/RabKitten_Death.x', 'kitten_idle2': 'Rabbit/RabKitten_Idle02.x', 'kitten_idle3': 'Rabbit/RabKitten_Idle03.x', 'kitten_idle4': 'Rabbit/RabKitten_Idle04.x', 'kitten_idle5': 'Rabbit/RabKitten_Idle05.x', 'kitten_idle6': 'Rabbit/RabKitten_Idle06.x', 'kitten_runfast': 'Rabbit/RabKitten_RunFast.x'},
  'A_raccoon': {'raccoon_climbdown': 'Raccoon/Rac_ClimbDown.x', 'raccoon_climbup': 'Raccoon/Rac_ClimbUp.x', 'raccoon_dead': 'Raccoon/Rac_Dead.x', 'raccoon_death': 'Raccoon/Rac_Death.x', 'raccoon_hit': 'Raccoon/Rac_HitReaction.x', 'raccoon_idle2': 'Raccoon/Rac_Idle02.x', 'raccoon_idle3': 'Raccoon/Rac_Idle03.x', 'raccoon_lie': 'Raccoon/Rac_IdleLyingDown.x', 'raccoon_liein': 'Raccoon/Rac_IdleToLieDown.x', 'raccoon_lieout': 'Raccoon/Rac_LyingDownToIdle.x'},
  'A_rat':    {'rat_dead': 'Rat/Rat_Dead.x', 'rat_death': 'Rat/Rat_Death.x', 'rat_idle2': 'Rat/Rat_Idle02.x', 'rat_idle3': 'Rat/Rat_Idle03.x'},
  'A_turkey': {'turkey_attack': 'Turkey/Turk_Attack_Claw.x', 'turkey_dead': 'Turkey/Turk_Dead.x', 'turkey_death': 'Turkey/Turk_Death.x', 'turkey_hit': 'Turkey/Turk_HitReaction.x', 'turkey_idle2': 'Turkey/Turk_Idle02.x', 'turkey_idle3': 'Turkey/Turk_Idle03.x', 'turkey_idle4': 'Turkey/Turk_Idle04.x', 'turkey_idle5': 'Turkey/Turk_Idle05.x', 'turkey_idle6': 'Turkey/Turk_Idle06.x', 'turkey_sit': 'Turkey/Turk_SitIdle01.x', 'turkey_sit2': 'Turkey/Turk_SitIdle02.x'},
  'A_poult':  {'poult_dead': 'Turkey_Poult/TurkPoult_Dead.x', 'poult_death': 'Turkey_Poult/TurkPoult_Death.x', 'poult_hit': 'Turkey_Poult/TurkPoult_HitReaction.x', 'poult_idle2': 'Turkey_Poult/TurkPoult_Idle02.x', 'poult_idle3': 'Turkey_Poult/TurkPoult_Idle03.x', 'poult_idle4': 'Turkey_Poult/TurkPoult_Idle04.x', 'poult_idle5': 'Turkey_Poult/TurkPoult_Idle05.x', 'poult_sit': 'Turkey_Poult/TurkPoult_SitIdle01.x', 'poult_sit2': 'Turkey_Poult/TurkPoult_SitIdle02.x'}
}
for _k, _v in CLIPES_NOVOS.items(): ANIMAIS[_k][1].update(_v)
# --- malhas de morto e abate do jogo (lua/shared/Definitions/animal: bodyModelHeadless = esfolado no gancho, bodyModelSkel = esqueleto,
#     bodyModelSkelNoHead = esqueleto sem cabeça; modelo em scripts/generated/models_animals.txt). Sem clipes próprios: usam os da espécie
#     (animationsMesh). O A_cowskel (EP38) continua como está. Fora: Sheep_EweFleece_Headless, Sheep_RamFleece_Headless, Sheep_Lamb_Headless,
#     FarmPig_PigletHeadless e Fawn_Headless (o .x existe, mas nenhum modelo nem definição do jogo usa). Camundongo: o jogo usa o Rat_Skeleton.
ABATE = {
  'A_cowheadless': 'Cow_Headless.x', 'A_cowskelnh': 'Cow_Skeleton_NoHead.x',
  'A_bullheadless': 'Bull_Headless.x', 'A_bullskel': 'Bull_Skeleton.x', 'A_bullskelnh': 'Bull_Skeleton_NoHead.x',
  'A_calfheadless': 'CowCalf_Headless.x', 'A_calfskel': 'CowCalf_Skeleton.x', 'A_calfskelnh': 'Calf_Skeleton_NoHead.x',
  'A_sheepheadless': 'Sheep_EweSheared_Headless.x', 'A_sheepskel': 'Sheep_EweSkeleton.x', 'A_sheepskelnh': 'Sheep_EweSkeleton_NoHead.x',
  'A_ramheadless': 'Sheep_RamSheared_Headless.x', 'A_ramskel': 'Sheep_RamSkeleton.x', 'A_ramskelnh': 'Sheep_RamSkeleton_NoHead.x',
  'A_lambskel': 'Sheep_LambSkeleton.x', 'A_lambskelnh': 'Sheep_LambSkeleton_NoHead.x',
  'A_henskel': 'Chicken_Skeleton.x', 'A_henskelnh': 'Chicken_Skeleton_NoHead.x',
  'A_roosterskel': 'Cockerel_Skeleton.x', 'A_roosterskelnh': 'Cockerel_Skeleton_NoHead.x',
  'A_chickskel': 'Chicken_Chick_Skeleton.x', 'A_chickskelnh': 'Chicken_Chick_Skeleton_NoHead.x',
  'A_pigheadless': 'FarmPig_SowHeadless.x', 'A_pigskel': 'FarmPig_Skeleton.x', 'A_pigskelnh': 'Pig_Skeleton_NoHead.x',
  'A_boarheadless': 'FarmPig_BoarHeadless.x',
  'A_pigletskel': 'FarmPig_PigletSkeleton.x', 'A_pigletskelnh': 'Piglet_Skeleton_NoHead.x',
  'A_deerheadless': 'DeerStag_Headless.x', 'A_deerskel': 'Deer_StagSkeleton.x', 'A_deerskelnh': 'DeerStag_Skeleton_NoHead.x',
  'A_doeheadless': 'DeerDoe_Headless.x', 'A_doeskel': 'Deer_DoeSkeleton.x', 'A_doeskelnh': 'DeerDoe_Skeleton_NoHead.x',
  'A_fawnskel': 'Deer_FawnSkeleton.x', 'A_fawnskelnh': 'DeerFawn_Skeleton_NoHead.x',
  'A_turkeyskel': 'Turkey_Skeleton.x', 'A_turkeyskelnh': 'Turkey_Skeleton_NoHead.x',
  'A_poultskel': 'Turkey_PoultSkeleton.x', 'A_poultskelnh': 'Turkey_PoultSkeleton_NoHead.x',
  'A_rabbitskel': 'Rabbit_Skeleton.x', 'A_rabbitskelnh': 'Rabbit_Skeleton_NoHead.x',
  'A_kittenskel': 'Rabbit_KittenSkeleton.x', 'A_kittenskelnh': 'Rabbit_KittenSkeleton_NoHead.x',
  'A_raccoonskel': 'Raccoon_Skeleton.x', 'A_raccoonskelnh': 'Raccoon_Skeleton_NoHead.x',
  'A_ratskel': 'Rat_Skeleton.x', 'A_ratskelnh': 'Rat_Skeleton_NoHead.x',
}
for _k, _f in ABATE.items(): ANIMAIS[_k] = (_f, {})
# --- animal morto apodrecendo (rottenTexture da raça): MESMA malha e esqueleto da espécie. Nada é duplicado: o pz.js liga a chave à da
#     espécie (ANIMAIS.alias). Chave própria para não mexer na tabela de raças (e no hash) das espécies.
APELIDO = {k + 'podre': k for k in ('A_cow', 'A_bull', 'A_calf', 'A_sheep', 'A_sheared', 'A_ram', 'A_ramsheared', 'A_lamb', 'A_hen', 'A_rooster',
           'A_chick', 'A_pig', 'A_boar', 'A_piglet', 'A_deer', 'A_doe', 'A_fawn', 'A_turkey', 'A_poult', 'A_rabbit', 'A_kitten', 'A_raccoon', 'A_rat', 'A_mouse')}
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
# malhas de abate: textureSkinned (esfolado), textureSkeleton (limpo) e textureSkeletonBloody (abatido) da definição do estágio
_ESF = lambda t: ('esfolado', {'esfolado': t})
_ESQ = lambda t, b=None, pad='limpo': (pad if b else 'limpo', dict({'limpo': t}, **({'abatido': b} if b else {})))
VARIANTES.update({
  'A_cowheadless': _ESF('Cow_Skinned'), 'A_bullheadless': _ESF('Cow_Skinned'), 'A_calfheadless': _ESF('Cow_Skinned'),
  'A_sheepheadless': _ESF('Sheep_Skinned'), 'A_ramheadless': _ESF('Sheep_Skinned'),
  'A_pigheadless': _ESF('FarmPig_Skinned'), 'A_boarheadless': _ESF('FarmPig_Skinned'),
  'A_deerheadless': _ESF('Deer_Skinned'), 'A_doeheadless': _ESF('Deer_Skinned'),
})
for _k, (_t, _b) in {'cow': ('Bull_Skeleton', 'CowBull_Skeleton_Butchered'), 'bull': ('Bull_Skeleton', 'CowBull_Skeleton_Butchered'), 'calf': ('Bull_Skeleton', 'CowBull_Skeleton_Butchered'),
                     'sheep': ('SheepSkeleton', 'SheepSkeleton_Butchered'), 'ram': ('SheepSkeleton', 'SheepSkeleton_Butchered'), 'lamb': ('SheepSkeleton', 'SheepSkeleton_Butchered'),
                     'hen': ('ChickenSkeleton', 'ChickenSkeleton_Butchered'), 'rooster': ('ChickenSkeleton', 'ChickenSkeleton_Butchered'), 'chick': ('ChickenSkeleton', 'ChickenSkeleton_Butchered'),
                     'pig': ('PigSkeleton', 'PigSkeleton_Butchered'), 'piglet': ('PigSkeleton', 'PigSkeleton_Butchered'),
                     'deer': ('DeerStag_Skeleton', 'DeerStag_Skeleton_Butchered'), 'doe': ('DeerStag_Skeleton', 'DeerStag_Skeleton_Butchered'), 'fawn': ('DeerStag_Skeleton', 'DeerStag_Skeleton_Butchered'),
                     'turkey': ('TurkeySkeleton', None), 'poult': ('TurkeySkeleton', None),
                     'rabbit': ('RabbitSkeleton', 'RabbitSkeleton_Butchered'), 'kitten': ('RabbitSkeleton', 'RabbitSkeleton_Butchered'),
                     'raccoon': ('RaccoonSkeleton', 'RaccoonSkeleton_Butchered'), 'rat': ('RatSkeleton', 'Rat_Skeleton_Butchered')}.items():
    if 'A_%sskel' % _k in ABATE: VARIANTES['A_%sskel' % _k] = _ESQ(_t, _b)
    VARIANTES['A_%sskelnh' % _k] = _ESQ(_t, _b, 'abatido')   # sem cabeça = depois de abatido no gancho (ButcheringUtil: esqueleto com sangue)
# podre: rottenTexture de cada raça (raças com a mesma textura viram uma só)
_PODRE = {'cow': ('angus', {'angus': 'CowBlack_Rotting', 'simmental': 'CowBrown_Rotting', 'holstein': 'CowBW_Rotting'}),
          'sheep': ('padrao', {'padrao': 'Sheep_Rotting'}), 'hen': ('rhodeisland', {'rhodeisland': 'ChickenBrown_Rotting', 'leghorn': 'ChickenWhite_Rotting'}),
          'pig': ('landrace', {'landrace': 'Pig_Rotting', 'largeblack': 'PigBoar_Rotting'}), 'deer': ('padrao', {'padrao': 'DeerStag_Rotting'}),
          'turkey': ('padrao', {'padrao': 'Turkey_Rotting'}), 'rabbit': ('padrao', {'padrao': 'Rabbit_Rotting'}), 'raccoon': ('padrao', {'padrao': 'Raccoon_Rotting'}),
          'rat': ('grey', {'grey': 'Rat_Rotting', 'white': 'RatWhite_Rotting'}), 'mouse': ('golden', {'golden': 'mouse_rotting', 'white': 'mouseWhite_rotting'})}
_ESP = {'cow': 'cow', 'bull': 'cow', 'calf': 'cow', 'sheep': 'sheep', 'sheared': 'sheep', 'ram': 'sheep', 'ramsheared': 'sheep', 'lamb': 'sheep', 'hen': 'hen', 'rooster': 'hen',
        'chick': 'hen', 'pig': 'pig', 'boar': 'pig', 'piglet': 'pig', 'deer': 'deer', 'doe': 'deer', 'fawn': 'deer', 'turkey': 'turkey', 'poult': 'turkey', 'rabbit': 'rabbit',
        'kitten': 'rabbit', 'raccoon': 'raccoon', 'rat': 'rat', 'mouse': 'mouse'}
for _k in APELIDO: VARIANTES[_k] = _PODRE[_ESP[_k[2:-5]]]
# texturas da raça que faltavam (o jogo sorteia entre 3: Cow_BW_01..03, Cow_Brown_01..03; rambouillet = Sheep_White): chave própria ligada à
# malha da espécie (alias), para NÃO mexer na tabela de raças do A_cow/A_sheep (que entra no hash da vaca, da ovelha e de todos os clipes delas)
TEXTURAS = {'A_cowtex': ('A_cow', 'holstein2', {'holstein2': 'Cow_BW_02', 'holstein3': 'Cow_BW_03', 'simmental2': 'Cow_Brown_02', 'simmental3': 'Cow_Brown_03'}),
            'A_sheeptex': ('A_sheep', 'rambouillet', {'rambouillet': 'Sheep_White'})}
for _k, (_de, _pad, _v) in TEXTURAS.items(): APELIDO[_k] = _de; VARIANTES[_k] = (_pad, _v)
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
        if key not in M['mesh'] or todos:   # chave que já existe: malha e esqueleto ficam; só os clipes novos entram (07/12)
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
    M['alias'] = APELIDO   # chave -> chave da espécie (mesma malha e esqueleto; pz.js liga)
    cab = s[:s.index('export default')]   # mantém o comentário do topo
    open(OUT, 'w', encoding='utf-8', newline='').write(cab + 'export default ' + json.dumps(M, separators=(',', ':')) + ';' + chr(10))
    print('animais.js', os.path.getsize(OUT) // 1024, 'KB')
