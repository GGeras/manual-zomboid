-- Tierlists oficiais v2 (14/12): armas corpo a corpo ampliada, armas de fogo, mochilas com armação e profissões (build).
-- Nomes de info-validada/nomes-ptbr.md. Votos existentes nos itens que continuam são mantidos.

insert into public.tierlists (slug, titulo, descricao, tipo) values ('armas-corpo-a-corpo', 'Melhor arma corpo a corpo', 'Qual arma você leva quando a horda chega? Vote em cada uma.', 'oficial') on conflict (slug) do update set titulo = excluded.titulo, descricao = excluded.descricao;
insert into public.tierlist_itens (tierlist, id, nome, icone, ordem) values
  ('armas-corpo-a-corpo', 'machado-de-bombeiro', 'Machado de Bombeiro', 'Item_Axe', 0),
  ('armas-corpo-a-corpo', 'machado-para-lenha', 'Machado para Lenha', null, 1),
  ('armas-corpo-a-corpo', 'machadinha', 'Machadinha', null, 2),
  ('armas-corpo-a-corpo', 'marreta', 'Marreta', 'Item_Sledgehamer', 3),
  ('armas-corpo-a-corpo', 'marreta-pequena', 'Marreta Pequena', 'Item_ClubHammer', 4),
  ('armas-corpo-a-corpo', 'martelo-de-garra', 'Martelo de Garra', 'Item_Hammer', 5),
  ('armas-corpo-a-corpo', 'pa', 'Pá', 'Item_Shovel2', 6),
  ('armas-corpo-a-corpo', 'pa-de-corte', 'Pá de Corte', 'Item_Shovel', 7),
  ('armas-corpo-a-corpo', 'facao', 'Facão', null, 8),
  ('armas-corpo-a-corpo', 'katana', 'Katana', 'Item_Katana', 9),
  ('armas-corpo-a-corpo', 'espada', 'Espada', null, 10),
  ('armas-corpo-a-corpo', 'faca-de-cozinha', 'Faca de Cozinha', null, 11),
  ('armas-corpo-a-corpo', 'pe-de-cabra', 'Pé de Cabra', null, 12),
  ('armas-corpo-a-corpo', 'taco-de-beisebol', 'Taco de Beisebol', 'Item_BaseballBat', 13),
  ('armas-corpo-a-corpo', 'taco-de-beisebol-com-pregos', 'Taco de Beisebol com Pregos', 'Item_BaseballBatNails', 14),
  ('armas-corpo-a-corpo', 'cassetete', 'Cassetete', 'Item_NightStick', 15),
  ('armas-corpo-a-corpo', 'frigideira', 'Frigideira', 'Item_Pan', 16),
  ('armas-corpo-a-corpo', 'tubo-de-chumbo', 'Tubo de Chumbo', 'Item_Pipe', 17),
  ('armas-corpo-a-corpo', 'tubo-de-ferro', 'Tubo de Ferro', 'Item_MetalTube', 18),
  ('armas-corpo-a-corpo', 'chave-inglesa', 'Chave Inglesa', 'Item_Wrench', 19),
  ('armas-corpo-a-corpo', 'tabua-com-pregos', 'Tábua com Pregos', 'Item_PlankNail', 20),
  ('armas-corpo-a-corpo', 'taco-de-golfe', 'Taco de Golfe', 'Item_Golfclub', 21),
  ('armas-corpo-a-corpo', 'lanca-de-madeira', 'Lança de Madeira', 'Item_SpearStick', 22),
  ('armas-corpo-a-corpo', 'lanca-com-faca-de-cozinha', 'Lança com Faca de Cozinha', 'Item_SpearKnife', 23)
on conflict (tierlist, id) do update set nome = excluded.nome, icone = excluded.icone, ordem = excluded.ordem;
delete from public.tierlist_itens where tierlist = 'armas-corpo-a-corpo' and id not in ('machado-de-bombeiro', 'machado-para-lenha', 'machadinha', 'marreta', 'marreta-pequena', 'martelo-de-garra', 'pa', 'pa-de-corte', 'facao', 'katana', 'espada', 'faca-de-cozinha', 'pe-de-cabra', 'taco-de-beisebol', 'taco-de-beisebol-com-pregos', 'cassetete', 'frigideira', 'tubo-de-chumbo', 'tubo-de-ferro', 'chave-inglesa', 'tabua-com-pregos', 'taco-de-golfe', 'lanca-de-madeira', 'lanca-com-faca-de-cozinha');

insert into public.tierlists (slug, titulo, descricao, tipo) values ('armas-de-fogo', 'Melhor arma de fogo', 'Barulho atrai a horda. Mesmo assim: qual arma de fogo vale a munição?', 'oficial') on conflict (slug) do update set titulo = excluded.titulo, descricao = excluded.descricao;
insert into public.tierlist_itens (tierlist, id, nome, icone, ordem) values
  ('armas-de-fogo', 'pistola-m9', 'Pistola M9', 'Item_HandGun3', 0),
  ('armas-de-fogo', 'pistola-m1911', 'Pistola M1911', 'Item_HandGun2', 1),
  ('armas-de-fogo', 'pistola-b-f', 'Pistola B-F', 'Item_HandGun', 2),
  ('armas-de-fogo', 'revolver-sn38', 'Revólver SN38', 'Item_RevolverShort', 3),
  ('armas-de-fogo', 'revolver-de-patrulha', 'Revólver de Patrulha', 'Item_Revolver', 4),
  ('armas-de-fogo', 'magnum', 'Magnum', 'Item_RevolverLong', 5),
  ('armas-de-fogo', 'espingarda-js-2000', 'Espingarda JS-2000', 'Item_Firearm_PumpShotgun', 6),
  ('armas-de-fogo', 'espingarda-js-2000-de-cano-serrado', 'Espingarda JS-2000 de Cano Serrado', 'Item_Firearm_PumpShotgun_Sawn', 7),
  ('armas-de-fogo', 'espingarda-de-cano-duplo', 'Espingarda de Cano Duplo', 'Item_Firearm_DoubleBarrelShotgun', 8),
  ('armas-de-fogo', 'espingarda-de-cano-duplo-serrada', 'Espingarda de Cano Duplo Serrada', 'Item_Firearm_DoubleBarrelShotgun_Sawn', 9),
  ('armas-de-fogo', 'rifle-msr700', 'Rifle MSR700', 'Item_RifleHunting', 10),
  ('armas-de-fogo', 'rifle-msr788', 'Rifle MSR788', 'Item_RifleHunting', 11),
  ('armas-de-fogo', 'rifle-de-assalto-m16', 'Rifle de Assalto M16', 'Item_AssaultRifle', 12),
  ('armas-de-fogo', 'rifle-m1a', 'Rifle M1A', 'Item_AssaultRifle2', 13)
on conflict (tierlist, id) do update set nome = excluded.nome, icone = excluded.icone, ordem = excluded.ordem;
delete from public.tierlist_itens where tierlist = 'armas-de-fogo' and id not in ('pistola-m9', 'pistola-m1911', 'pistola-b-f', 'revolver-sn38', 'revolver-de-patrulha', 'magnum', 'espingarda-js-2000', 'espingarda-js-2000-de-cano-serrado', 'espingarda-de-cano-duplo', 'espingarda-de-cano-duplo-serrada', 'rifle-msr700', 'rifle-msr788', 'rifle-de-assalto-m16', 'rifle-m1a');

insert into public.tierlists (slug, titulo, descricao, tipo) values ('mochilas', 'Melhor mochila', 'Espaço, peso e onde achar: qual mochila merece as suas costas?', 'oficial') on conflict (slug) do update set titulo = excluded.titulo, descricao = excluded.descricao;
insert into public.tierlist_itens (tierlist, id, nome, icone, ordem) values
  ('mochilas', 'mochila-militar', 'Mochila Militar', 'Item_AliceBag', 0),
  ('mochilas', 'mochila-grande-de-trilha', 'Mochila Grande de Trilha', 'Item_BigHiking_Green', 1),
  ('mochilas', 'mochila-de-trilha', 'Mochila de Trilha', 'Item_Hiking_Green', 2),
  ('mochilas', 'bolsa-de-viagem', 'Bolsa de Viagem', 'Item_Duffelbag', 3),
  ('mochilas', 'mochila-pequena', 'Mochila Pequena', 'Item_Backpack_Black', 4),
  ('mochilas', 'mochila-grande-com-armacao', 'Mochila Grande com Armação', 'Item_Framepack_Large_2', 5),
  ('mochilas', 'mochila-com-armacao', 'Mochila com Armação', 'Item_Framepack_Small_2', 6),
  ('mochilas', 'mochila-simples-com-armacao', 'Mochila Simples com Armação', 'Item_Framepack_Large', 7)
on conflict (tierlist, id) do update set nome = excluded.nome, icone = excluded.icone, ordem = excluded.ordem;
delete from public.tierlist_itens where tierlist = 'mochilas' and id not in ('mochila-militar', 'mochila-grande-de-trilha', 'mochila-de-trilha', 'bolsa-de-viagem', 'mochila-pequena', 'mochila-grande-com-armacao', 'mochila-com-armacao', 'mochila-simples-com-armacao');

insert into public.tierlists (slug, titulo, descricao, tipo) values ('profissoes', 'Melhor profissão (build)', 'A build começa na profissão. Com qual você sobrevive mais?', 'oficial') on conflict (slug) do update set titulo = excluded.titulo, descricao = excluded.descricao;
insert into public.tierlist_itens (tierlist, id, nome, icone, ordem) values
  ('profissoes', 'alfaiate', 'Alfaiate', 'profession_tailor', 0),
  ('profissoes', 'bombeiro', 'Bombeiro', 'profession_fireofficer2', 1),
  ('profissoes', 'carpinteiro', 'Carpinteiro', 'profession_hammer2', 2),
  ('profissoes', 'chapista', 'Chapista', 'profession_burgerflipper', 3),
  ('profissoes', 'chef', 'Chef', 'profession_chef2', 4),
  ('profissoes', 'eletricista', 'Eletricista', 'profession_electrician', 5),
  ('profissoes', 'enfermeiro', 'Enfermeiro', 'profession_nurse', 6),
  ('profissoes', 'engenheiro', 'Engenheiro', 'profession_engineer', 7),
  ('profissoes', 'fazendeiro', 'Fazendeiro', 'profession_farmer2', 8),
  ('profissoes', 'ferreiro', 'Ferreiro', 'profession_smither', 9),
  ('profissoes', 'guarda-florestal', 'Guarda Florestal', 'profession_parkranger2', 10),
  ('profissoes', 'guia-de-pesca', 'Guia de Pesca', 'profession_fisher2', 11),
  ('profissoes', 'ladrao', 'Ladrão', 'profession_burglar2', 12),
  ('profissoes', 'lenhador', 'Lenhador', 'profession_lumberjack', 13),
  ('profissoes', 'mecanico', 'Mecânico', 'profession_mechanic', 14),
  ('profissoes', 'medico', 'Médico', 'profession_doctor2', 15),
  ('profissoes', 'pecuarista', 'Pecuarista', 'profession_rancher', 16),
  ('profissoes', 'pedreiro', 'Pedreiro', 'profession_constructionworker2', 17),
  ('profissoes', 'personal-trainer', 'Personal Trainer', 'profession_fitnessinstructor', 18),
  ('profissoes', 'policial', 'Policial', 'profession_policeofficer2', 19),
  ('profissoes', 'profissao-personalizada', 'Profissão Personalizada', null, 20),
  ('profissoes', 'seguranca', 'Segurança', 'profession_securityguard2', 21),
  ('profissoes', 'soldador', 'Soldador', 'profession_metalworker', 22),
  ('profissoes', 'tecnico', 'Técnico', 'profession_repairman2', 23),
  ('profissoes', 'veterano', 'Veterano', 'profession_veteran2', 24)
on conflict (tierlist, id) do update set nome = excluded.nome, icone = excluded.icone, ordem = excluded.ordem;
delete from public.tierlist_itens where tierlist = 'profissoes' and id not in ('alfaiate', 'bombeiro', 'carpinteiro', 'chapista', 'chef', 'eletricista', 'enfermeiro', 'engenheiro', 'fazendeiro', 'ferreiro', 'guarda-florestal', 'guia-de-pesca', 'ladrao', 'lenhador', 'mecanico', 'medico', 'pecuarista', 'pedreiro', 'personal-trainer', 'policial', 'profissao-personalizada', 'seguranca', 'soldador', 'tecnico', 'veterano');
