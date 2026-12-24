---
ep: 63
tema: Revistas que destravam receitas
responsavel: bruno
status: aprovado
nicho: Forja e metal
build: B42.22
fatos: [rec-travada, rec-aprende-fim, rec-mag-ferraria, rec-pregos, rec-nivel-continua, rec-revista-mao]
luz: fim da tarde (17 h 57 → 18 h 40), sol baixo e fraco (Bruno 24/12: "escureça de leve, entardecer"); brasa da forja como 2ª fonte
estacao: verão
acao: matar recuando com o Martelo de Ferreiro, fechar o portão, ler a revista, fabricar e matar os que ficaram fora (`s_attack1h` → `Read:book` → `TA:HammerMetalStanding`)
destaque: nível A em T0 (0 pregos, vermelho) e T5 (1 nível a menos, laranja)
variacoes: objeto.blacksmithanvil, objeto.smithinghammer, objeto.tongs, objeto.nails
tomadas: aprovadas 23/12 (revisor)
---

# EP63 — A revista vale um nível · ROTEIRO v1

**Gancho:** "Você juntou sucata, carvão e ferramentas, e acendeu a forja. Mesmo assim, faz zero pregos. Por quê?"
**Virada (capa):** REVISTA VALE / 1 NÍVEL
**Regra prática:** leia a revista até o fim e guarde ela no inventário.
**Duração estimada:** 167 palavras ÷ 2,6 = 64 s de voz, mais cerca de 8 s de pausas = 72 s.

## Por que este ângulo
- **Já dito:** EP19 e EP58 (livro de habilidade), EP25 (leitura e humor), EP35 (a revista das conservas), EP36 e EP52 (armadilhas), EP40 (Pinça de Ferreiro, carvão e forjas), EP43 (revista da mochila, Pesquisar Receita). Nada disso volta como assunto.
- **Novo:** (1) receita travada explicada do zero; (2) largar a revista no meio perde tudo; (3) **a revista no inventário libera a receita aprendida com um nível a menos**.
- **Ordem da fala:** perda → por que (travada) → quem ensina → como ler → falta o nível → a revista resolve → passo a passo na forja → resumo → pergunta.
- Outras produções da B42 com receita travada ficam na legenda, para a voz ter uma receita-vitrine só.

## Curva de retenção
Segundos estimados, com a abertura "Noite na mata" em 0–2 s.

| s | o que prende |
|---|---|
| 2 | **gancho**: tem tudo e faz zero pregos |
| 9 | **resposta**: a receita vem travada |
| 16 | a revista ensina dezessete receitas |
| 25 | **problema**: parar no meio não ensina nada |
| 33 | **segundo bloqueio**: falta o nível |
| 41 | **VIRADA**: a revista vale um nível |
| 52 | **paga o gancho**: dez pregos com Ferraria zero |
| 62 | regra em uma frase |
| 68 | pergunta + envio |

## Identidade
| item | EP63 |
|---|---|
| paleta | terra quente, metal escuro e brasa; destaque laranja `#FF8A3D` |
| luz | sol de lado do fim da tarde, sombra comprida |
| câmera | abre do alto na luta, segue o recuo, médio de perfil na leitura, fechado no martelo |
| ação-assinatura | o martelo que mata no portão é o mesmo que forja o prego |
| objeto-símbolo | a revista: aparece na mão na T2, T3 e T5, e volta na T7 e na T8 |
| acessório | nenhum; roupa fixa |
| difere do vizinho | EP61 é estrada ao amanhecer com luta; EP62 é academia de manhã; EP64 é floresta com neblina. EP40 usou a mesma oficina para mostrar materiais: aqui o assunto é a leitura |

## Elenco do catálogo
Conferido em 22/12 com `catalogo_aviso.py --aprovados` e no mapa `oficinaMetal.cena.json`.

| tipo | id | aprovado? | função |
|---|---|---|---|
| personagem | `personagem.sobrevivente` | sim | protagonista |
| zumbi | `zumbi.traje_metalworker_m`, `zumbi.03`, `zumbi.14`, `zumbi.traje_constructionworker_m` | a revisar | entram pelo vão e morrem um por vez (T0, T1) |
| zumbi | `zumbi.traje_mechanic_m`, `zumbi.11`, `zumbi.05` | a revisar | fundo vivo atrás do portão (T1, T4, T5, T7, T8) |
| cenário (criar) | portão de cerca de tela alta (`fixtures_doors_fences_01`) | não | fecha o vão x 10–14 da parede da frente (z 16) |
| animação (luta) | `animacao.s_attack1h`, `s_attack1h2`, `s_attack1h3`, `s_attack1hand01_crithit`, `s_attackfloor1hand`, `s_shove`, `s_walkbwdaim1hand`, `s_walknoaim1hand`, `s_walk` | sim | golpe, empurrão, golpe no chão, recuo com arma de uma mão |
| animação (zumbi) | `animacao.z_walk`, `z_staggerback`, `z_shovefall`, `z_hitdeath_headright`, `z_hitdeath_uppercut`, `z_doorbang`, `z_doorclaw`, `z_fenceclaw` | sim | chegada, queda, morte e batida no portão |
| som (luta) | `som.jogo_b42_melee_hit_small_hammer_heavy_01_ogg`, `som.combate_batswing_wav`, `som.portas_e_janelas_thump1_wav`, `som.personagem_pz_footsteps_concrete_01_wav` | conferir | martelo, portão e passos |
| cenário | `cenario.oficinaMetal`* | não | lugar do nicho Forja e metal |
| objeto | `objeto.magazine` | não * (importado 22/12) | revista (malha do jogo `Magazine.fbx`; aberta no chão: `objeto.magazineground`) |
| objeto | `objeto.blacksmithanvil` | sim | bigorna no toco (12, 8) |
| objeto | `objeto.smithinghammer`, `objeto.tongs` | sim | ferramentas da receita; no mapa há `hammerforged` (Martelo de Garra) e `metalworkingpliers`: trocar |
| objeto | `objeto.ironscrap`, `objeto.charcoal_ground`, `objeto.nails` | sim | entra e sai da receita |
| objeto | `objeto.ironingot` | sim | já no tampo da bancada |
| objeto | `objeto.headertool` | não * | Ferramenta de Encabeçamento sobre a bigorna |
| móvel | `movel.crafted_01_61`* | não * (importado 22/12) | Forja Primitiva em (10, 7), no lugar da forja do mapa; sprites do jogo `crafted_01_61` + `crafted_01_20` (de frente) ou `crafted_01_21` + `crafted_01_62` (de lado), 2 ladrilhos |
| móvel | `movel.furniture_shelving_01_26`*, `movel.location_business_machinery_01_16`* | não | prateleira, bancada |
| animação | `animacao.s_read`, `animacao.s_idlehammer_surface`, `animacao.s_lootmid` | sim | ler, forjar, pegar e pousar |
| animação | `animacao.s_emoteshrug`, `s_emoteundecided`, `s_emoteno`, `s_emoteyes`, `s_thumbsup`, `s_emotewavehi` | sim | reações |
| bicho | nenhum | — | oficina sem animal (regra do lugar) |
| efeito | `efeito.fire`, `efeito.luz_fogueira` | sim | brasa e luz da forja |
| som | `som.jogo_b42_player_crafting_smash_metal_dry_01_ogg`, `som.jogo_b42_player_crafting_smash_metal_stop_01_ogg`, `som.jogo_b42_player_reading_magazine_close_01_ogg`, `som.jogo_b42_player_rummage_in_inventory_loop_02_ogg` | faltam | sons das ações no jogo |
| som | `som.jogo_b42_player_reading_book_open_01_ogg`*, `som.jogo_b42_player_reading_book_page_flip_01_ogg`* | não | abrir e virar página |

## Modais
Nível A só em T0 e T5.

| T | palavra | componente | conteúdo | ícone | cor | nível |
|---|---|---|---|---|---|---|
| 0 | zero | Q.bloco | O QUE VOCÊ TEM: sucata, carvão, martelo, forja acesa → pregos 0 | Item_IronScrap, Item_Charcoal, Item_SmithingHammer, sprite da Forja Primitiva, Item_Nails | vermelho | A |
| 1 | travada · mas | Q.bloco | RECEITA DE PREGOS · TRAVADA · "Você não aprendeu esta receita." | Item_Nails | vermelho | B |
| 2 | dezessete | Q.bloco | FERRARIA DO DIA A DIA · 17 RECEITAS · FERRARIA: FORJAR METAL | Item_MagazineBlacksmith1 | laranja | B |
| 3 | fim · não | Q.bloco (barra) | ATÉ O FIM: APRENDE · PAROU NO MEIO: NÃO APRENDE (barra vazia) | Item_MagazineBlacksmith1 | vermelho | B |
| 4 | um · zero | Q.bloco | FERRARIA: PEDE 1 · VOCÊ TEM 0 | Item_SmithingHammer | vermelho | B |
| 5 | inventário · um | Q.bloco (muda) | REVISTA NO INVENTÁRIO · SEM A REVISTA pede Ferraria 1 → COM A REVISTA pede 0 · NO ESCURO NÃO VALE | Item_MagazineBlacksmith1 | laranja | A |
| 6 | Martelo (lista) · dois (ficha) · dez (número) | Q.bloco + Q.receita | O QUE USAR: as 3 ferramentas (sai em "saem"); ×2 Carvão, ×1 Sucata de Ferro ↓ Pregos; depois SAEM 10 PREGOS | Item_Charcoal, Item_IronScrap, Item_Nails | verde | B |
| 7 | fim · guarde · pregos | Q.bloco (lista) | LEIA ATÉ O FIM · GUARDE A REVISTA · FAÇA OS PREGOS | Item_MagazineBlacksmith1, Item_Nails | verde | B |
| 8 | — | sem modal: pergunta | — | — | — | — |

## Decupagem
### T0 · gancho · tem tudo, faz zero pregos
| campo | decisão | motivo |
|---|---|---|
| fala | Você juntou sucata, carvão e ferramentas, e acendeu a forja. Mesmo assim, faz zero pregos. Por quê? | perda concreta em cena; o "por quê" é respondido na T1 |
| lugar | `cenario.oficinaMetal:patio` · do pátio (11.5, 19.3) para o portão (11.4, 14.5) | a luta entra na oficina |
| luz | 17 h 57 → 17 h 58; sol baixo e fraco do entardecer de verão, céu limpo, sombra comprida; a forja acesa clareia o chão em volta | luz de lado: a régua do canal (V6) |
| roupa | ferreiro no verão: camisa jeans clara (`Shirt_Denim`), Avental Branco sujo de fuligem e sangue (`Apron_White`), jeans azul, bota de trabalho, luva de couro marrom e bandana vermelha na testa; sangue da luta, rasgo e fuligem; sem mochila | roupa por cenário (Bruno 22/12) |
| mão | Martelo de Ferreiro na direita (é a arma e a ferramenta) | item certo para a ação |
| animação | `horda({ mao: 1 })`: `s_attack1h2` → `s_attack1h` → `s_attack1hand02_crithit` → `s_attack1h3` → `s_attack1hand01_crithit`, com `s_walkbwdaim1hand` entre os golpes | luta contínua, nunca parado ao lado do zumbi |
| linha do tempo | 0–3,8 s: do alto, a oficina com a forja acesa, o portão e a horda no pátio; ele já golpeia e recua. "ferramentas", "forja" e "zero" caem em golpe; a câmera desce em 1,5 s: na palavra, a forja acesa está na modal. Um golpe a cada 1,2 a 1,6 s: mata seis, nenhum pisa em corpo, e recua para dentro | uma luta só, T0 e T1 |
| animais | 3 zumbis na luta e 5 chegando pelo pátio, nenhuma roupa repetida; 4 corpos antigos com moscas | o lugar fica vivo |
| objetos | `movel.crafted_01_61`* (forja@8,6.4, acesa); portão de tela no vão, folha esquerda aberta; `objeto.smithinghammer` (mão direita) | o que a ação usa |
| chão | cascalho do pátio e concreto no portão | o do mapa |
| câmera | abre do alto (oficina e pátio) e desce até o plano aberto que segue o recuo | a ação fica acima da modal |
| transição | corte: da abertura para a oficina | corte com motivo (G4) |
| duração | 8,4 s (voz medida) | palavras ÷ 2,6 + pausa |
| som | `som.combate_batswing_wav` (martelo no ar); `som.jogo_b42_melee_hit_small_hammer_heavy_01_ogg`* (martelo acerta o zumbi) | som só com causa (S1) |
| modal | A · Q.bloco "TEM TUDO, FAZ ZERO": Sucata de Ferro + Carvão + Martelo de Ferreiro → Pregos 0 (vermelho) em "zero" | a perda na tela |
| fato | `rec-pregos` | a receita existe e os itens estão ali |

```tomada
{"fala": "Você juntou sucata, carvão e ferramentas, e acendeu a forja. Mesmo assim, faz zero pregos. Por quê?", "lugar": "cenario.oficinaMetal:patio", "hora": [17.95, 17.98], "acoes": [{"acao": "animacao.s_attack1h2", "de": 0, "alvo": "zumbi.traje_metalworker_m@11.3,18.7"}, {"acao": "animacao.s_walkbwdaim1hand", "palavra": "sucata", "alvo": "recua@11.5,17.6"}, {"acao": "animacao.s_attack1h", "palavra": "ferramentas", "alvo": "zumbi.traje_waiter_diner_f@11.1,18.2"}, {"acao": "animacao.s_attack1hand02_crithit", "palavra": "forja", "alvo": "zumbi.traje_farmer_m@11.9,17.6"}, {"acao": "animacao.s_attack1h3", "palavra": "zero", "alvo": "zumbi.traje_constructionworker_m@11.5,17.5"}, {"acao": "animacao.s_attack1hand01_crithit", "palavra": "pregos", "alvo": "zumbi.traje_biker_m@11.1,17.2"}, {"acao": "animacao.s_walkbwdaim1hand", "palavra": "quê", "alvo": "recua@11.35,14.5"}], "maos_inicio": {"R": "Base.SmithingHammer", "L": null}, "quem": ["S", "zumbi.traje_metalworker_m", "zumbi.traje_waiter_diner_f", "zumbi.traje_farmer_m", "zumbi.traje_mechanic_m", "zumbi.traje_honorstudent_f", "zumbi.traje_gigamart_employee_f", "zumbi.traje_constructionworker_m", "zumbi.traje_biker_m", "zumbi.traje_nurse_f"], "bicho_acao": "zumbi.traje_metalworker_m", "costas": false, "camera": {"tipo": "alto-desce", "excecao": "vista do alto 1,5 s (C5)"}, "modais": [{"palavra": "zero", "numeros": ["0"], "nivel": "A"}], "objetos": [{"id": "movel.crafted_01_61", "onde": "forja@8,6.4", "estado": "brasa acesa"}, {"id": "objeto.blacksmithanvil", "onde": "toco@12,8"}, {"id": "objeto.ironscrap", "onde": "bigorna@12,8"}, {"id": "objeto.charcoal_ground", "onde": "chao@9.6,9.1"}, {"id": "objeto.smithinghammer", "onde": "mão direita"}, {"id": "jogo:portão de cerca de tela alta (fixtures_doors_fences_01) no vão x 10–14, z 16", "onde": "vão@10-14,16", "estado": "folha esquerda aberta para dentro"}, {"id": "zumbi.traje_mechanic_m", "onde": "pátio@10.2,27.4", "estado": "andando para o portão"}, {"id": "movel.location_business_machinery_01_16", "onde": "fundo da oficina"}, {"id": "zumbi.traje_gigamart_employee_f", "onde": "pátio@14.6,17.6", "estado": "anda atrás dos quatro"}, {"id": "objeto.headertool", "onde": "fundo da oficina"}, {"id": "objeto.ironingot", "onde": "fundo da oficina"}, {"id": "objeto.tongs", "onde": "fundo da oficina"}], "fontes": [{"id": "movel.crafted_01_61", "acesa": true}], "sons": [{"id": "som.combate_batswing_wav", "causa": "o martelo no ar em cada golpe"}, {"id": "som.jogo_b42_melee_hit_small_hammer_heavy_01_ogg", "causa": "o martelo acerta o zumbi"}], "derivados": [{"numero": "0", "motivo": "sem a receita aprendida, não sai nenhum prego (rec-travada)"}], "fato": {"ids": ["rec-pregos"], "conta": "a receita existe e os itens estão ali"}, "transicao": {"tipo": "corte", "motivo": "da abertura para a oficina"}, "entra_de": "abertura", "exemplo": {"tipo": "causa", "partes": [{"palavra": "sucata", "onde": "modal", "ve": "Sucata: TEM"}, {"palavra": "carvão", "onde": "modal", "ve": "Carvão: TEM"}, {"palavra": "forja", "onde": "cena", "ve": "a forja acesa na oficina, no plano do alto", "id": "movel.crafted_01_61"}, {"palavra": "zero", "onde": "modal", "ve": "Pregos: 0"}]}}
```

### T1 · fácil · por que não sai: receita travada
| campo | decisão | motivo |
|---|---|---|
| fala | Porque essa receita vem travada. Ela aparece na lista de criação, mas seu personagem não aprendeu. | responde o "por quê" do gancho e explica "travada" |
| lugar | `cenario.oficinaMetal:portao` · o vão da parede da frente (11.8, 15.4), pátio atrás | onde a ação acontece |
| luz | 17 h 58 → 18 h 00; sol baixo e fraco do entardecer de verão, céu limpo, sombra comprida; a forja acesa clareia o chão em volta | continuidade |
| roupa | ferreiro no verão: camisa jeans clara (`Shirt_Denim`), Avental Branco sujo de fuligem e sangue (`Apron_White`), jeans azul, bota de trabalho, luva de couro marrom e bandana vermelha na testa; sangue da luta, rasgo e fuligem; sem mochila | roupa por cenário (Bruno 22/12) |
| mão | Martelo de Ferreiro na direita; a esquerda empurra o portão | item certo para a ação |
| animação | `s_walkbwdaim1hand` → `s_shove` em "travada" (fecha a folha) → `s_walkbwdaim1hand` → `Emote:no` em "não" | continua a luta da T0 |
| linha do tempo | 0–2,6 s: recua para dentro com os outros vindo atrás; "travada": empurra a folha e o portão fecha na cara deles; eles batem e arranham a tela; recua mais um passo; "não": nega com a cabeça a 4 m do portão | travada = porta fechada |
| animais | 4 zumbis batendo na tela e 1 andando atrás deles; 6 corpos no pátio | o lugar fica vivo |
| objetos | portão de cerca de tela em 3D (`portaoTela()`, malha do jogo) no vão x 10–14, z 16; `objeto.smithinghammer` (mão direita); corpos da T0 | o que a ação usa |
| chão | concreto da oficina | o do mapa |
| câmera | segue: médio no vão, recua junto com ele | a ação fica visível acima da modal |
| transição | deslocamento: a mesma luta entra na oficina | corte com motivo (G4) |
| duração | 6,5 s (voz medida) | palavras ÷ 2,6 + pausa |
| som | `som.portas_e_janelas_thumpsqueak1_wav` (o portão fecha); `som.portas_e_janelas_thump1_wav` (batem na tela) | som só com causa (S1) |
| modal | B · Q.bloco "FORJAR PREGOS" (tag TRAVADA, vermelho): ícone Pregos · frase "Você não aprendeu esta receita." | texto real da tela de criação, em cartão (sem print) |
| fato | `rec-travada` | 345 das 965 receitas da tabela pedem aprender |

```tomada
{"fala": "Porque essa receita vem travada. Ela aparece na lista de criação, mas seu personagem não aprendeu.", "lugar": "cenario.oficinaMetal:portao", "hora": [17.98, 18.01], "acoes": [{"acao": "animacao.s_walkbwdaim1hand", "de": 0, "alvo": "recua@11.35,13.75"}, {"acao": "animacao.s_shove", "palavra": "travada", "alvo": "portão@11.8,16"}, {"acao": "animacao.s_walkbwdaim1hand", "palavra": "lista", "alvo": "recua@11.35,12.3"}, {"acao": "Emote:no", "palavra": "não", "alvo": "camera"}], "maos_inicio": {"R": "Base.SmithingHammer", "L": null}, "quem": ["S", "zumbi.traje_mechanic_m", "zumbi.traje_honorstudent_f", "zumbi.traje_fossoil_m", "zumbi.traje_chef_m", "zumbi.traje_gigamart_employee_f"], "bicho_acao": "zumbi.traje_mechanic_m", "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "travada", "numeros": [], "nivel": "B"}], "objetos": [{"id": "jogo:portão de cerca de tela alta (fixtures_doors_fences_01) no vão x 10–14, z 16", "onde": "vão@10-14,16", "estado": "fecha em travada"}, {"id": "objeto.smithinghammer", "onde": "mão direita"}, {"id": "zumbi.traje_mechanic_m", "onde": "fora do portão@10.7,16.2"}, {"id": "zumbi.traje_honorstudent_f", "onde": "fora do portão@12.4,16.2"}, {"id": "zumbi.traje_fossoil_m", "onde": "fora do portão@13,16.2"}, {"id": "zumbi.traje_chef_m", "onde": "fora do portão@13.6,16.2"}, {"id": "objeto.charcoal_ground", "onde": "fundo da oficina"}, {"id": "zumbi.traje_metalworker_m", "onde": "chão@10.4,19.1"}, {"id": "zumbi.traje_waiter_diner_f", "onde": "chão@10.9,18.8"}, {"id": "zumbi.traje_farmer_m", "onde": "chão@12.3,18.1"}, {"id": "zumbi.traje_constructionworker_m", "onde": "chão@11.5,18.1"}, {"id": "zumbi.traje_gigamart_employee_f", "onde": "pátio@14.6,17.6", "estado": "anda atrás dos quatro"}, {"id": "zumbi.traje_biker_m", "onde": "chão@10.9,17.8"}, {"id": "zumbi.traje_nurse_f", "onde": "chão@12.3,17.3"}], "fontes": [{"id": "movel.crafted_01_61", "acesa": true}], "sons": [{"id": "som.portas_e_janelas_thumpsqueak1_wav", "causa": "o portão de tela fecha"}, {"id": "som.portas_e_janelas_thump1_wav", "causa": "os zumbis batem na tela"}], "derivados": [], "fato": {"ids": ["rec-travada"], "conta": "345 das 965 receitas da tabela pedem aprender"}, "transicao": {"tipo": "deslocamento", "motivo": "a mesma luta recua do pátio para dentro"}, "entra_de": "T0.fim", "exemplo": {"tipo": "termo", "partes": [{"palavra": "travada", "onde": "modal", "ve": "a tag TRAVADA na receita"}, {"palavra": "mas", "onde": "modal", "ve": "a frase 'Você não aprendeu esta receita.'"}, {"palavra": "aprendeu", "onde": "animacao", "ve": "ele nega com a cabeça enquanto volta"}]}}
```

### T2 · fácil · a revista que ensina
| campo | decisão | motivo |
|---|---|---|
| fala | Quem ensina é a revista Ferraria do Dia a Dia, com dezessete receitas. Ferraria é a habilidade de forjar metal. | diz quem ensina, quanto ensina e explica Ferraria |
| lugar | `cenario.oficinaMetal:prateleira` · prateleiras de metal da sala ao lado (17.3, 3) | onde a ação acontece |
| luz | 18 h 01 → 18 h 03; sol baixo e fraco do entardecer de verão, céu limpo, sombra comprida | continuidade |
| roupa | ferreiro no verão: camisa jeans clara (`Shirt_Denim`), Avental Branco sujo de fuligem e sangue (`Apron_White`), jeans azul, bota de trabalho, luva de couro marrom e bandana vermelha na testa; sangue da luta, rasgo e fuligem; sem mochila | roupa por cenário (Bruno 22/12) |
| mão | mãos livres (martelo no inventário); pega a revista na prateleira (esquerda) | item certo para a ação |
| animação | `animacao.s_walk` → `animacao.s_lootmid` em "revista" → `Read:book` em "dezessete" → `Emote:yes` em "habilidade" | ação do jogo encadeada, sem tempo parado |
| linha do tempo | chega à prateleira; "revista": tira a revista; abre a revista enquanto anda para a luz; "dezessete": lê parado; "habilidade": confirma com a cabeça | cada segundo tem ação real |
| animais | nenhum: sala fechada; os zumbis ficaram atrás do portão | o lugar fica vivo; um zumbi de cada vez na luta |
| objetos | `objeto.magazine`* (prateleira@17.54,3.22); `movel.furniture_shelving_01_26`* (parede@17,3) | o que a ação usa |
| chão | concreto da oficina | o do mapa |
| câmera | do alto, de 3/4: prateleira inteira e ele de perfil | a ação fica visível acima da modal |
| transição | corte: muda de lugar: sala das prateleiras | corte com motivo (G4) |
| duração | 7,8 s (voz medida) | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_rummage_in_inventory_loop_02_ogg`* (a mão tira a revista da prateleira); `som.jogo_b42_player_reading_book_open_01_ogg`* (abre a revista) | som só com causa (S1) |
| modal | B · Q.bloco "QUEM ENSINA?": ícone da revista · "Ferraria do Dia a Dia" · 17 RECEITAS (laranja) em "dezessete" | nome e número no momento da voz |
| fato | `rec-mag-ferraria` | LearnedRecipes de Base.SmithingMag1 = 17 |

```tomada
{"fala": "Quem ensina é a revista Ferraria do Dia a Dia, com dezessete receitas. Ferraria é a habilidade de forjar metal.", "lugar": "cenario.oficinaMetal:prateleira", "hora": [18.03, 18.06], "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "prateleira@17.3,3.8"}, {"acao": "animacao.s_lootmid", "palavra": "revista", "alvo": "revista@17.54,3.22", "pega": {"item": "Base.SmithingMag1", "mao": "L"}}, {"acao": "Read:book", "palavra": "dezessete", "alvo": "revista na mão esquerda"}, {"acao": "Emote:yes", "palavra": "habilidade", "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "dezessete", "numeros": ["17"], "nivel": "B"}], "objetos": [{"id": "objeto.magazine", "onde": "prateleira@17.54,3.22"}, {"id": "movel.furniture_shelving_01_26", "onde": "parede@17,3"}, {"id": "objeto.ironscrap", "onde": "fundo da oficina"}], "fontes": [], "sons": [{"id": "som.jogo_b42_player_rummage_in_inventory_loop_02_ogg", "causa": "a mão tira a revista da prateleira"}, {"id": "som.jogo_b42_player_reading_book_open_01_ogg", "causa": "ele abre a revista"}], "derivados": [], "fato": {"ids": ["rec-mag-ferraria"], "conta": "LearnedRecipes de Base.SmithingMag1 = 17"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: sala das prateleiras"}, "entra_de": "corte", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "revista", "onde": "cena", "ve": "ele tira a revista da prateleira", "id": "objeto.magazine"}, {"palavra": "dezessete", "onde": "modal", "ve": "17 RECEITAS"}, {"palavra": "habilidade", "onde": "animacao", "ve": "ele confirma com a revista na mão"}]}, "termos": [{"termo": "Ferraria", "explica": "a habilidade de forjar metal", "mostra": "Base.SmithingMag1"}]}
```

### T3 · médio · largou no meio, não aprende
| campo | decisão | motivo |
|---|---|---|
| fala | Só que você precisa ler até o fim. Se largar no meio, não aprende nada e recomeça do zero. | o primeiro problema: situação, consequência e o que acontece depois |
| lugar | `cenario.oficinaMetal:bancada` · bancada de metal (9, 3) | onde a ação acontece |
| luz | 18 h 08 → 18 h 10; sol baixo e fraco do entardecer de verão, céu limpo, sombra comprida | continuidade |
| roupa | ferreiro no verão: camisa jeans clara (`Shirt_Denim`), Avental Branco sujo de fuligem e sangue (`Apron_White`), jeans azul, bota de trabalho, luva de couro marrom e bandana vermelha na testa; sangue da luta, rasgo e fuligem; sem mochila | roupa por cenário (Bruno 22/12) |
| mão | revista na esquerda; pousa na bancada no "meio" e pega de volta no "zero" | item certo para a ação |
| animação | `Read:book` → `animacao.s_lootmid` em "meio" → `Emote:no` em "nada" → `animacao.s_lootmid` em "recomeça" → `Read:book` em "zero" | ação do jogo encadeada, sem tempo parado |
| linha do tempo | lê junto à bancada; "meio": larga a revista no tampo, endireita e nega com a cabeça para a câmera; "recomeça": pega de novo e reabre do começo; a revista só muda de lugar com a mão encostada nela | cada segundo tem ação real |
| animais | nenhum: o assunto é a leitura | o lugar fica vivo; um zumbi de cada vez na luta |
| objetos | `movel.location_business_machinery_01_16`* (parede@9,3); `objeto.ironingot` (bancada@9.2,3.05); `objeto.magazine`* (mão, bancada e mão) | o que a ação usa |
| chão | concreto da oficina | o do mapa |
| câmera | médio de lado, aproxima devagar a tomada inteira | a ação fica visível acima da modal |
| transição | corte: muda de lugar: bancada | corte com motivo (G4) |
| duração | 6,7 s (voz medida) | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_reading_book_page_flip_01_ogg`* (ele vira a página); `som.jogo_b42_player_reading_magazine_close_01_ogg`* (fecha e larga a revista) | som só com causa (S1) |
| modal | B · Q.bloco "PAROU NO MEIO?": barra vazia com "NÃO APRENDE" em "não" | mostra o progresso perdido (barra sem escala) |
| fato | `rec-aprende-fim` | só complete() chama ReadLiterature; revista não guarda página |

```tomada
{"fala": "Só que você precisa ler até o fim. Se largar no meio, não aprende nada e recomeça do zero.", "lugar": "cenario.oficinaMetal:bancada", "hora": [18.14, 18.17], "acoes": [{"acao": "Read:book", "de": 0, "alvo": "revista na mão esquerda"}, {"acao": "animacao.s_lootmid", "palavra": "meio", "alvo": "bancada@10.3,3.8", "larga": {"item": "Base.SmithingMag1", "mao": "L", "onde": "bancada@10.3,3.8"}}, {"acao": "Emote:no", "palavra": "não", "alvo": "camera"}, {"acao": "animacao.s_lootmid", "palavra": "recomeça", "alvo": "revista@10.3,3.8", "pega": {"item": "Base.SmithingMag1", "mao": "L"}}, {"acao": "Read:book", "palavra": "zero", "alvo": "revista na mão esquerda"}], "maos_inicio": {"R": null, "L": "Base.SmithingMag1"}, "quem": ["S"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "fim", "numeros": [], "nivel": "B"}], "objetos": [{"id": "movel.location_business_machinery_01_16", "onde": "parede@9,3"}, {"id": "objeto.ironingot", "onde": "bancada@9.2,3.05"}, {"id": "objeto.magazine", "onde": "mão, bancada@10.3,3.8 e mão"}, {"id": "objeto.smithinghammer", "onde": "fundo da oficina"}, {"id": "objeto.blacksmithanvil", "onde": "fundo da oficina"}, {"id": "objeto.ironscrap", "onde": "fundo da oficina"}, {"id": "objeto.tongs", "onde": "fundo da oficina"}, {"id": "movel.crafted_01_61", "onde": "fundo da oficina", "estado": "brasa acesa"}, {"id": "objeto.headertool", "onde": "fundo da oficina"}], "fontes": [{"id": "movel.crafted_01_61", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_reading_book_page_flip_01_ogg", "causa": "ele vira a página"}, {"id": "som.jogo_b42_player_reading_magazine_close_01_ogg", "causa": "ele fecha e larga a revista"}], "derivados": [{"numero": "0", "motivo": "a leitura interrompida volta ao começo (rec-aprende-fim)"}], "fato": {"ids": ["rec-aprende-fim"], "conta": "só complete() chama ReadLiterature; revista não guarda página"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: bancada"}, "entra_de": "corte", "exemplo": {"tipo": "causa", "partes": [{"palavra": "fim", "onde": "animacao", "ve": "ele lê a revista"}, {"palavra": "meio", "onde": "animacao", "ve": "ele larga a revista na bancada no meio da leitura"}, {"palavra": "nada", "onde": "animacao", "ve": "ele nega"}, {"palavra": "recomeça", "onde": "cena", "ve": "ele pega a revista e reabre do começo", "id": "objeto.magazine"}]}}
```

### T4 · médio · ainda falta o nível
| campo | decisão | motivo |
|---|---|---|
| fala | Leu tudo? Ainda falta o nível. O prego pede Ferraria nível um, e você está no zero. E agora? | segundo bloqueio: leu e mesmo assim falta nível |
| lugar | `cenario.oficinaMetal:bigorna` · de volta à bigorna (12, 8), portão ao fundo | onde a ação acontece |
| luz | 18 h 19 → 18 h 21; sol baixo e fraco do entardecer de verão, céu limpo, sombra comprida; a forja acesa clareia o chão em volta | continuidade |
| roupa | ferreiro no verão: camisa jeans clara (`Shirt_Denim`), Avental Branco sujo de fuligem e sangue (`Apron_White`), jeans azul, bota de trabalho, luva de couro marrom e bandana vermelha na testa; sangue da luta, rasgo e fuligem; sem mochila | roupa por cenário (Bruno 22/12) |
| mão | mãos livres; a direita pega o martelo na bigorna e devolve no mesmo lugar | item certo para a ação |
| animação | `animacao.s_walk` → `animacao.s_lootmid` em "prego" (pega o martelo) → `animacao.s_lootmid` em "você" (devolve) → `Emote:undecided` em "zero" | ação do jogo encadeada, sem tempo parado |
| linha do tempo | chega andando à bigorna; "prego": pega o martelo e olha a peça; antes de "zero" devolve o martelo; "zero": dúvida, com os ombros | cada segundo tem ação real |
| animais | 4 zumbis batendo no portão e 1 atrás; 6 corpos no pátio | o lugar fica vivo; um zumbi de cada vez na luta |
| objetos | `movel.crafted_01_61`* (forja@8,6.4); `objeto.blacksmithanvil` (toco@12,8); `objeto.ironscrap` (bigorna@12,8.15); `objeto.tongs` (bigorna@11.9,8); `objeto.smithinghammer` (bigorna@12,7.95); portão fechado; corpos no chão | o que a ação usa |
| chão | concreto da oficina | o do mapa |
| câmera | abre do alto, com a horda batendo no portão, e desce até ele na bigorna | a ação fica visível acima da modal |
| transição | corte: terminou de ler e voltou à bigorna | corte com motivo (G4) |
| duração | 7,3 s (voz medida) | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_rummage_in_inventory_loop_02_ogg`* (a mão pega o martelo); `som.portas_e_janelas_thump1_wav` (zumbis batem no portão) | som só com causa (S1) |
| modal | B · Q.bloco "FERRARIA": PEDE 1 em "um" · VOCÊ TEM 0 (vermelho) em "zero" | comparação sem símbolo |
| fato | `rec-pregos`, `rec-nivel-continua` | SkillRequired = Blacksmith:1 |

```tomada
{"fala": "Leu tudo? Ainda falta o nível. O prego pede Ferraria nível um, e você está no zero. E agora?", "lugar": "cenario.oficinaMetal:bigorna", "hora": [18.33, 18.36], "acoes": [{"acao": "animacao.s_walk", "de": 0, "alvo": "bigorna@11.95,8.8"}, {"acao": "animacao.s_lootmid", "palavra": "prego", "alvo": "martelo@12,7.95", "pega": {"item": "Base.SmithingHammer", "mao": "R"}}, {"acao": "animacao.s_lootmid", "palavra": "você", "alvo": "martelo@12,7.95", "larga": {"item": "Base.SmithingHammer", "mao": "R", "onde": "bigorna@12,7.95"}}, {"acao": "Emote:undecided", "palavra": "zero", "alvo": "camera"}], "maos_inicio": {"R": null, "L": null}, "quem": ["S", "zumbi.traje_mechanic_m", "zumbi.traje_honorstudent_f", "zumbi.traje_fossoil_m", "zumbi.traje_chef_m", "zumbi.traje_gigamart_employee_f"], "bicho_acao": null, "costas": false, "camera": {"tipo": "alto", "excecao": null}, "modais": [{"palavra": "um", "numeros": ["1", "0"], "nivel": "B"}], "objetos": [{"id": "movel.crafted_01_61", "onde": "forja@8,6.4", "estado": "brasa acesa"}, {"id": "objeto.blacksmithanvil", "onde": "toco@12,8"}, {"id": "objeto.ironscrap", "onde": "bigorna@12,8.15"}, {"id": "objeto.tongs", "onde": "bigorna@11.9,8"}, {"id": "jogo:portão de cerca de tela alta (fixtures_doors_fences_01) no vão x 10–14, z 16", "onde": "vão@10-14,16", "estado": "fechado, com 4 zumbis do lado de fora"}, {"id": "zumbi.traje_mechanic_m", "onde": "fora do portão@10.7,16.2"}, {"id": "zumbi.traje_honorstudent_f", "onde": "fora do portão@12.4,16.2"}, {"id": "zumbi.traje_fossoil_m", "onde": "fora do portão@13,16.2"}, {"id": "zumbi.traje_chef_m", "onde": "fora do portão@13.6,16.2"}, {"id": "movel.location_business_machinery_01_16", "onde": "fundo da oficina"}, {"id": "objeto.headertool", "onde": "fundo da oficina"}, {"id": "objeto.ironingot", "onde": "fundo da oficina"}, {"id": "objeto.charcoal_ground", "onde": "fundo da oficina"}, {"id": "zumbi.traje_metalworker_m", "onde": "chão@10.4,19.1"}, {"id": "zumbi.traje_waiter_diner_f", "onde": "chão@10.9,18.8"}, {"id": "zumbi.traje_farmer_m", "onde": "chão@12.3,18.1"}, {"id": "zumbi.traje_constructionworker_m", "onde": "chão@11.5,18.1"}, {"id": "zumbi.traje_gigamart_employee_f", "onde": "pátio@14.6,17.6", "estado": "anda atrás dos quatro"}, {"id": "zumbi.traje_biker_m", "onde": "chão@10.9,17.8"}, {"id": "zumbi.traje_nurse_f", "onde": "chão@12.3,17.3"}, {"id": "objeto.smithinghammer", "onde": "bigorna@12,7.95, mão e bigorna"}], "fontes": [{"id": "movel.crafted_01_61", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_rummage_in_inventory_loop_02_ogg", "causa": "a mão pega o martelo na bigorna"}, {"id": "som.portas_e_janelas_thump1_wav", "causa": "os zumbis batem no portão fechado"}], "derivados": [{"numero": "0", "motivo": "exemplo: personagem sem nenhum nível de Ferraria"}], "fato": {"ids": ["rec-pregos", "rec-nivel-continua"], "conta": "SkillRequired = Blacksmith:1"}, "transicao": {"tipo": "corte", "motivo": "terminou de ler e voltou à bigorna"}, "entra_de": "corte (leu até o fim, guardou a revista e anda até a bigorna)", "passagem": "terminou de ler: 10 minutos de jogo", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "prego", "onde": "animacao", "ve": "ele pega o martelo na bigorna"}, {"palavra": "um", "onde": "modal", "ve": "PEDE 1"}, {"palavra": "zero", "onde": "modal", "ve": "VOCÊ TEM 0"}]}, "termos": []}
```

### T5 · extra · a revista vale um nível
| campo | decisão | motivo |
|---|---|---|
| fala | A saída? Não jogue a revista fora. Com ela no inventário, entre os seus itens, a receita aprendida pede um nível a menos. Só não dá no escuro, sem luz para ler. | responde o bloqueio do nível; virada e texto da capa |
| lugar | `cenario.oficinaMetal:bigorna` · bigorna (12, 8), pilha de carvão (8.2, 8.4) e forja (10, 7) | onde a ação acontece |
| luz | 18 h 28 → 18 h 30; sol baixo e fraco do entardecer de verão, céu limpo, sombra comprida; a forja acesa clareia o chão em volta | claro: no escuro a ajuda não vale |
| roupa | ferreiro no verão: camisa jeans clara (`Shirt_Denim`), Avental Branco sujo de fuligem e sangue (`Apron_White`), jeans azul, bota de trabalho, luva de couro marrom e bandana vermelha na testa; sangue da luta, rasgo e fuligem; sem mochila | roupa por cenário (Bruno 22/12) |
| mão | revista na esquerda; guarda no bolso; junta o carvão com a esquerda; na bigorna, a direita pega o martelo | item certo para a ação |
| animação | `Read:book` + `Emote:no` (cabeça) em "Não" → `animacao.s_lootmid` em "inventário" (guarda) → `animacao.s_walk` → `animacao.s_lootlow` → `animacao.s_walk` → `animacao.s_lootmid` (martelo) → `Emote:no` (cabeça) em "escuro" | ação do jogo encadeada, sem tempo parado |
| linha do tempo | lendo ao lado da bigorna, nega com a cabeça; "inventário": guarda a revista no bolso; anda, junta os dois carvões, volta com eles e pega o martelo na bigorna; "nível": a câmera chega nele; "escuro": nega com a cabeça | cada segundo tem ação real |
| animais | 4 zumbis batendo no portão e 1 atrás; 6 corpos no pátio | o lugar fica vivo; um zumbi de cada vez na luta |
| objetos | `movel.crafted_01_61`* (forja@8,6.4); `objeto.blacksmithanvil` (toco@12,8); `objeto.ironscrap` (bigorna@12,8.15); `objeto.charcoal_ground` (chao@9.6,9.1); `objeto.tongs` (bigorna@11.9,8); `objeto.magazine`* (mão e depois inventário); portão fechado | o que a ação usa |
| chão | concreto da oficina | o do mapa |
| câmera | segue: da revista na mão ao carvão e de volta à bigorna; aproxima 13% em "nível" | a ação fica visível acima da modal |
| transição | corte: passam 7 min: tirou a revista do inventário; muda o assunto e fecha o plano | corte com motivo (G4) |
| duração | 10,9 s (voz medida) | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_reading_magazine_close_01_ogg`* (fecha e guarda a revista); `som.jogo_b42_player_rummage_in_inventory_loop_02_ogg`* (junta o carvão) | som só com causa (S1) |
| modal | A · Q.bloco "REVISTA NO INVENTÁRIO" (laranja): antes × depois: SEM A REVISTA pede Ferraria 1 → COM A REVISTA pede 0 em "um" · linha "NO ESCURO NÃO VALE" | a informação mais forte do vídeo |
| fato | `rec-revista-mao` | nível pedido − nível atual = 1 |

```tomada
{"fala": "A saída? Não jogue a revista fora. Com ela no inventário, entre os seus itens, a receita aprendida pede um nível a menos. Só não dá no escuro, sem luz para ler.", "lugar": "cenario.oficinaMetal:bigorna", "hora": [18.47, 18.50], "acoes": [{"acao": "Emote:no", "palavra": "Não", "alvo": "camera"}, {"acao": "animacao.s_lootmid", "palavra": "inventário", "alvo": "quadril@11.95,8.8", "larga": {"item": "Base.SmithingMag1", "mao": "L", "onde": "inventário"}}, {"acao": "animacao.s_walk", "palavra": "itens", "alvo": "carvão@9.8,9.4"}, {"acao": "animacao.s_lootlow", "palavra": "receita", "alvo": "carvão@9.6,9.1", "pega": {"item": "Base.Charcoal", "mao": "L"}}, {"acao": "animacao.s_walk", "palavra": "um", "alvo": "bigorna@11.95,8.8"}, {"acao": "animacao.s_lootmid", "palavra": "menos", "alvo": "martelo@12,7.95", "pega": {"item": "Base.SmithingHammer", "mao": "R"}}, {"acao": "Emote:no", "palavra": "escuro", "alvo": "camera"}], "maos_inicio": {"R": null, "L": "Base.SmithingMag1"}, "quem": ["S", "zumbi.traje_mechanic_m", "zumbi.traje_honorstudent_f", "zumbi.traje_fossoil_m", "zumbi.traje_chef_m", "zumbi.traje_gigamart_employee_f"], "bicho_acao": null, "costas": false, "camera": {"tipo": "segue", "excecao": null}, "modais": [{"palavra": "um", "numeros": ["1", "0"], "nivel": "A"}], "objetos": [{"id": "movel.crafted_01_61", "onde": "forja@8,6.4", "estado": "brasa acesa"}, {"id": "objeto.blacksmithanvil", "onde": "toco@12,8"}, {"id": "objeto.ironscrap", "onde": "bigorna@12,8.15"}, {"id": "objeto.charcoal_ground", "onde": "chao@9.6,9.1 e depois mão"}, {"id": "objeto.smithinghammer", "onde": "bigorna@12,7.95 e depois mão"}, {"id": "objeto.tongs", "onde": "bigorna@11.9,8"}, {"id": "objeto.magazine", "onde": "mão e depois inventário"}, {"id": "jogo:portão de cerca de tela alta (fixtures_doors_fences_01) no vão x 10–14, z 16", "onde": "vão@10-14,16", "estado": "fechado, com 4 zumbis do lado de fora"}, {"id": "zumbi.traje_mechanic_m", "onde": "fora do portão@10.7,16.2"}, {"id": "zumbi.traje_honorstudent_f", "onde": "fora do portão@12.4,16.2"}, {"id": "zumbi.traje_fossoil_m", "onde": "fora do portão@13,16.2"}, {"id": "zumbi.traje_chef_m", "onde": "fora do portão@13.6,16.2"}, {"id": "objeto.headertool", "onde": "fundo da oficina"}, {"id": "movel.location_business_machinery_01_16", "onde": "fundo da oficina"}, {"id": "objeto.ironingot", "onde": "fundo da oficina"}, {"id": "zumbi.traje_metalworker_m", "onde": "chão@10.4,19.1"}, {"id": "zumbi.traje_waiter_diner_f", "onde": "chão@10.9,18.8"}, {"id": "zumbi.traje_farmer_m", "onde": "chão@12.3,18.1"}, {"id": "zumbi.traje_constructionworker_m", "onde": "chão@11.5,18.1"}, {"id": "zumbi.traje_gigamart_employee_f", "onde": "pátio@14.6,17.6", "estado": "anda atrás dos quatro"}, {"id": "zumbi.traje_biker_m", "onde": "chão@10.9,17.8"}, {"id": "zumbi.traje_nurse_f", "onde": "chão@12.3,17.3"}], "fontes": [{"id": "movel.crafted_01_61", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_reading_magazine_close_01_ogg", "causa": "ele fecha e guarda a revista"}, {"id": "som.jogo_b42_player_rummage_in_inventory_loop_02_ogg", "causa": "ele junta o carvão"}], "derivados": [{"numero": "0", "motivo": "Ferraria 1 pedida menos o nível que a revista cobre (rec-revista-mao)"}], "fato": {"ids": ["rec-revista-mao"], "conta": "nível pedido − nível atual = 1"}, "transicao": {"tipo": "corte", "motivo": "passam 7 min: tirou a revista do inventário; muda o assunto e fecha o plano"}, "entra_de": "corte (7 min depois: volta a ler a revista ao lado da bigorna)", "exemplo": {"tipo": "causa", "partes": [{"palavra": "Não", "onde": "animacao", "ve": "ele nega com a revista na mão"}, {"palavra": "inventário", "onde": "animacao", "ve": "ele guarda a revista"}, {"palavra": "receita", "onde": "animacao", "ve": "ele junta o carvão da receita"}, {"palavra": "um", "onde": "modal", "ve": "PEDE FERRARIA 1 → 0"}]}}
```

### T6 · extra · os dez pregos
| campo | decisão | motivo |
|---|---|---|
| fala | Então vá à forja com Martelo de Ferreiro, Pinça de Ferreiro e Ferramenta de Encabeçamento. Use dois carvões e uma sucata de ferro: saem dez pregos de uma vez. | o que fazer, passo a passo: onde, com o que, quanto sai |
| lugar | `cenario.oficinaMetal:bigorna` · bigorna (12, 8) | a receita-vitrine |
| luz | 18 h 33 → 18 h 34; sol baixo e fraco do entardecer de verão, céu limpo, sombra comprida; a forja acesa clareia o chão em volta | continuidade |
| roupa | ferreiro no verão: camisa jeans clara (`Shirt_Denim`), Avental Branco sujo de fuligem e sangue (`Apron_White`), jeans azul, bota de trabalho, luva de couro marrom e bandana vermelha na testa; sangue da luta, rasgo e fuligem; sem mochila | roupa por cenário (Bruno 22/12) |
| mão | Martelo de Ferreiro (direita) e Pinça de Ferreiro (esquerda): a pinça segura a peça, o martelo bate nela | ferramentas da receita; em "saem" as duas voltam para o lugar delas na bigorna |
| animação | `TA:HammerMetalStanding` → `animacao.s_lootmid` em "saem" (pousa a pinça e depois o martelo) → `Emote:yes` em "pregos" | ação do jogo encadeada, sem tempo parado |
| linha do tempo | martela a peça segura pela pinça, com faísca no ponto do golpe; "saem": surgem os pregos, ele pousa a pinça e o martelo na bigorna e confirma com a cabeça | cada segundo tem ação real |
| animais | nenhum no quadro fechado; as batidas no portão seguem fora do quadro | o lugar fica vivo; um zumbi de cada vez na luta |
| objetos | `movel.crafted_01_61`* (forja@8,6.4); `objeto.blacksmithanvil` (toco@12,8); `objeto.ironscrap` (bigorna@12,8.15); `objeto.charcoal_ground` (chao@9.6,9.1); `objeto.headertool`* (bigorna@12,7.72); `objeto.nails` (bigorna@12.05,8.2) | entra sucata, sai prego |
| chão | concreto da oficina | o do mapa |
| câmera | forja e bigorna de perfil; em "saem" chega nos pregos | ação de perfil, batida visível |
| transição | corte: passam 4 min: começa a martelar | corte com motivo (G4) |
| duração | 11,1 s (voz medida) | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_crafting_smash_metal_dry_01_ogg`* (cada batida do martelo na bigorna); `som.jogo_b42_player_crafting_smash_metal_stop_01_ogg`* (fim da receita: surgem os pregos) | som só com causa (S1) |
| modal | B · Q.receita lateral: ×2 Carvão, ×1 Sucata de Ferro ↓ Pregos · Q.bloco "O QUE USAR" com as 3 ferramentas, que sai em "saem" · SAEM 10 PREGOS em "dez" (verde) | receita na ficha, resultado na palavra; 2, 1 e 10 na tela |
| fato | `rec-pregos`, `rec-revista-mao` | 2 carvões + 1 sucata = 10 pregos |

```tomada
{"fala": "Então vá à forja com Martelo de Ferreiro, Pinça de Ferreiro e Ferramenta de Encabeçamento. Use dois carvões e uma sucata de ferro: saem dez pregos de uma vez.", "lugar": "cenario.oficinaMetal:bigorna", "hora": [18.56, 18.58], "acoes": [{"acao": "TA:HammerMetalStanding", "de": 0, "alvo": "sucata@12,8.15"}, {"acao": "animacao.s_lootmid", "palavra": "saem", "alvo": "bigorna@11.9,8", "larga": {"item": "Base.Tongs", "mao": "L", "onde": "bigorna@11.9,8"}}, {"acao": "animacao.s_lootmid", "palavra": "dez", "alvo": "bigorna@12,7.95", "larga": {"item": "Base.SmithingHammer", "mao": "R", "onde": "bigorna@12,7.95"}}, {"acao": "Emote:yes", "palavra": "pregos", "alvo": "pregos@12,8.15"}], "maos_inicio": {"R": "Base.SmithingHammer", "L": "Base.Tongs"}, "quem": ["S", "zumbi.traje_gigamart_employee_f"], "bicho_acao": null, "costas": false, "camera": {"tipo": "perto", "excecao": null}, "modais": [{"palavra": "dez", "numeros": ["2", "1", "10"], "nivel": "B"}], "objetos": [{"id": "movel.crafted_01_61", "onde": "forja@8,6.4", "estado": "brasa acesa"}, {"id": "objeto.blacksmithanvil", "onde": "toco@12,8"}, {"id": "objeto.ironscrap", "onde": "bigorna@12,8.15"}, {"id": "objeto.charcoal_ground", "onde": "chao@9.6,9.1"}, {"id": "objeto.headertool", "onde": "bigorna@12,7.72"}, {"id": "objeto.nails", "onde": "bigorna@12.05,8.2", "estado": "surge em \"saem\", no fim da ação"}, {"id": "objeto.tongs", "onde": "mão esquerda e depois bigorna@11.9,8"}, {"id": "objeto.ironingot", "onde": "fundo da oficina"}, {"id": "movel.location_business_machinery_01_16", "onde": "fundo da oficina"}, {"id": "zumbi.traje_gigamart_employee_f", "onde": "pátio@14.6,17.6", "estado": "anda atrás dos quatro"}, {"id": "objeto.smithinghammer", "onde": "mão direita e depois bigorna@12,7.95"}], "fontes": [{"id": "movel.crafted_01_61", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_crafting_smash_metal_dry_01_ogg", "causa": "cada batida do martelo na bigorna"}, {"id": "som.jogo_b42_player_crafting_smash_metal_stop_01_ogg", "causa": "fim da receita: surgem os pregos"}], "derivados": [], "fato": {"ids": ["rec-pregos", "rec-revista-mao"], "conta": "2 carvões + 1 sucata = 10 pregos"}, "transicao": {"tipo": "corte", "motivo": "passam 4 min: começa a martelar"}, "entra_de": "corte (4 min depois: o carvão foi para o inventário e daí para a forja; trabalha com martelo e pinça)", "ficha": {"palavra": "dois", "item": "Base.Nails"}, "exemplo": {"tipo": "causa", "partes": [{"palavra": "carvões", "onde": "cena", "ve": "o carvão que a receita gasta", "id": "objeto.charcoal_ground"}, {"palavra": "sucata", "onde": "cena", "ve": "a sucata na bigorna, sob o martelo", "id": "objeto.ironscrap"}, {"palavra": "dez", "onde": "modal", "ve": "Pregos: 10"}, {"palavra": "pregos", "onde": "cena", "ve": "os pregos surgem na bigorna", "id": "objeto.nails"}]}}
```

### T7 · fecho · regra que paga o gancho
| campo | decisão | motivo |
|---|---|---|
| fala | Resumindo: leia a revista até o fim e guarde com você. Depois, faça seus pregos na forja. | regra no imperativo; "pregos" volta do gancho |
| lugar | `cenario.oficinaMetal:bigorna` · bigorna (12, 8), com os dez pregos em cima | onde a ação acontece |
| luz | 18 h 36 → 18 h 37; sol baixo e fraco do entardecer de verão, céu limpo, sombra comprida; a forja acesa clareia o chão em volta | continuidade |
| roupa | ferreiro no verão: camisa jeans clara (`Shirt_Denim`), Avental Branco sujo de fuligem e sangue (`Apron_White`), jeans azul, bota de trabalho, luva de couro marrom e bandana vermelha na testa; sangue da luta, rasgo e fuligem; sem mochila | roupa por cenário (Bruno 22/12) |
| mão | mãos livres; tira a revista do bolso, lê e guarda; junta os pregos com a esquerda e pega o martelo com a direita | item certo para a ação |
| animação | `animacao.s_lootmid` (tira a revista) → `Read:book` em "leia" → `animacao.s_lootmid` em "guarde" → `animacao.s_lootmid` em "pregos" (pregos e martelo) | ação do jogo encadeada, sem tempo parado |
| linha do tempo | tira a revista do bolso e abre em "leia"; "guarde": guarda; "pregos": junta os pregos da bigorna e pega o martelo para voltar ao portão | cada segundo tem ação real |
| animais | 4 zumbis batendo no portão e 1 atrás | o lugar fica vivo; um zumbi de cada vez na luta |
| objetos | `movel.crafted_01_61`* (forja@8,6.4); `objeto.blacksmithanvil` (toco@12,8); `objeto.nails` (bigorna@12.05,8.2); `objeto.tongs` (bigorna@11.9,8); `objeto.magazine`* (mão e inventário); portão fechado | o que a ação usa |
| chão | concreto da oficina | o do mapa |
| câmera | médio, ele de 3/4, com a pinça e os pregos à vista | a ação fica visível acima da modal |
| transição | corte: terminou a receita | corte com motivo (G4) |
| duração | 7,0 s (voz medida) | palavras ÷ 2,6 + pausa |
| som | `som.jogo_b42_player_reading_magazine_close_01_ogg`* (fecha e guarda a revista); `som.jogo_b42_player_rummage_in_inventory_loop_02_ogg`* (junta os pregos) | som só com causa (S1) |
| modal | B · Q.bloco (lista) "LEIA ATÉ O FIM" em "fim" · "GUARDE A REVISTA" em "guarde" · "FAÇA OS PREGOS" em "pregos" | regra prática escrita, um passo por palavra |
| fato | `rec-aprende-fim`, `rec-revista-mao`, `rec-pregos` | resumo |

```tomada
{"fala": "Resumindo: leia a revista até o fim e guarde com você. Depois, faça seus pregos na forja.", "lugar": "cenario.oficinaMetal:bigorna", "hora": [18.61, 18.63], "acoes": [{"acao": "animacao.s_lootmid", "alvo": "quadril@11.95,8.8", "de": 0, "pega": {"item": "Base.SmithingMag1", "mao": "L"}}, {"acao": "Read:book", "palavra": "leia", "alvo": "revista na mão esquerda"}, {"acao": "animacao.s_lootmid", "palavra": "guarde", "alvo": "quadril@11.95,8.8", "larga": {"item": "Base.SmithingMag1", "mao": "L", "onde": "inventário"}}, {"acao": "animacao.s_lootmid", "palavra": "pregos", "alvo": "pregos@12,8.15"}, {"acao": "animacao.s_lootmid", "palavra": "forja", "alvo": "martelo@12,7.95", "pega": {"item": "Base.SmithingHammer", "mao": "R"}}], "maos_inicio": {"R": null, "L": null}, "quem": ["S", "zumbi.traje_mechanic_m", "zumbi.traje_honorstudent_f", "zumbi.traje_fossoil_m", "zumbi.traje_chef_m", "zumbi.traje_gigamart_employee_f"], "bicho_acao": null, "costas": false, "camera": {"tipo": "medio", "excecao": null}, "modais": [{"palavra": "fim", "numeros": [], "nivel": "B"}], "objetos": [{"id": "objeto.tongs", "onde": "bigorna@11.9,8"}, {"id": "movel.crafted_01_61", "onde": "forja@8,6.4", "estado": "brasa acesa"}, {"id": "objeto.blacksmithanvil", "onde": "toco@12,8"}, {"id": "objeto.nails", "onde": "bigorna@12.05,8.2"}, {"id": "objeto.magazine", "onde": "mão e inventário"}, {"id": "jogo:portão de cerca de tela alta (fixtures_doors_fences_01) no vão x 10–14, z 16", "onde": "vão@10-14,16", "estado": "fechado, com 4 zumbis do lado de fora"}, {"id": "zumbi.traje_mechanic_m", "onde": "fora do portão@10.7,16.2"}, {"id": "zumbi.traje_honorstudent_f", "onde": "fora do portão@12.4,16.2"}, {"id": "zumbi.traje_fossoil_m", "onde": "fora do portão@13,16.2"}, {"id": "zumbi.traje_chef_m", "onde": "fora do portão@13.6,16.2"}, {"id": "objeto.headertool", "onde": "fundo da oficina"}, {"id": "objeto.ironingot", "onde": "fundo da oficina"}, {"id": "movel.location_business_machinery_01_16", "onde": "fundo da oficina"}, {"id": "objeto.charcoal_ground", "onde": "fundo da oficina"}, {"id": "zumbi.traje_metalworker_m", "onde": "chão@10.4,19.1"}, {"id": "zumbi.traje_waiter_diner_f", "onde": "chão@10.9,18.8"}, {"id": "zumbi.traje_farmer_m", "onde": "chão@12.3,18.1"}, {"id": "zumbi.traje_constructionworker_m", "onde": "chão@11.5,18.1"}, {"id": "zumbi.traje_gigamart_employee_f", "onde": "pátio@14.6,17.6", "estado": "anda atrás dos quatro"}, {"id": "zumbi.traje_biker_m", "onde": "chão@10.9,17.8"}, {"id": "zumbi.traje_nurse_f", "onde": "chão@12.3,17.3"}, {"id": "objeto.smithinghammer", "onde": "bigorna@12,7.95 e depois mão"}], "fontes": [{"id": "movel.crafted_01_61", "acesa": true}], "sons": [{"id": "som.jogo_b42_player_reading_magazine_close_01_ogg", "causa": "ele fecha e guarda a revista"}, {"id": "som.jogo_b42_player_rummage_in_inventory_loop_02_ogg", "causa": "a mão junta os pregos"}], "derivados": [], "fato": {"ids": ["rec-aprende-fim", "rec-revista-mao", "rec-pregos"], "conta": "resumo"}, "transicao": {"tipo": "corte", "motivo": "terminou a receita"}, "entra_de": "corte (terminou a receita, deixou as ferramentas na bigorna e volta a ler)", "exemplo": {"tipo": "recap", "partes": [{"palavra": "fim", "onde": "modal", "ve": "LEIA ATÉ O FIM"}, {"palavra": "guarde", "onde": "animacao", "ve": "ele põe a revista no inventário"}, {"palavra": "pregos", "onde": "cena", "ve": "os dez pregos na bigorna, que ele junta", "id": "objeto.nails"}]}}
```

### T8 · fecho · pergunta e envio
| campo | decisão | motivo |
|---|---|---|
| fala | Qual receita travou para você? Manda pra quem joga revista fora. | pergunta fácil e envio |
| lugar | `cenario.oficinaMetal:portao` · do lado de dentro do portão (12.1, 15.4), o vão aberto na frente | onde a ação acontece |
| luz | 18 h 38 → 18 h 40; sol baixo e fraco do entardecer de verão, céu limpo, sombra comprida; a forja acesa clareia o chão em volta | fim da janela de hora |
| roupa | ferreiro no verão: camisa jeans clara (`Shirt_Denim`), Avental Branco sujo de fuligem e sangue (`Apron_White`), jeans azul, bota de trabalho, luva de couro marrom e bandana vermelha na testa; sangue da luta, rasgo e fuligem; sem mochila | roupa por cenário (Bruno 22/12) |
| mão | Martelo de Ferreiro na direita; a esquerda puxa o trinco | item certo para a ação |
| animação | `animacao.s_lootmid` (trinco) → `animacao.s_attack1h` → `animacao.s_attack1hand02_crithit` → `animacao.s_attack1h3` → `animacao.s_attack1hand01_crithit` → `animacao.s_attack1h2`, com `animacao.s_walkbwdaim1hand` entre os golpes | pedido do Bruno (24/12): ele mata os zumbis que ficaram lá fora |
| linha do tempo | puxa o trinco e as folhas abrem para dentro; os cinco entram um a um e cada um cai com um golpe, a cada 1,2 s, enquanto ele recua; termina de pé, martelo na mão, o vão aberto e a horda no chão | fecha o que a T1 deixou aberto |
| animais | 5 zumbis entram e morrem um por vez; 6 corpos no pátio | o lugar fica vivo; nenhum pisa em corpo |
| objetos | `movel.crafted_01_61`* (forja@8,6.4); `objeto.blacksmithanvil` (toco@12,8); `objeto.smithinghammer` (mão direita); `objeto.tongs` (bigorna@11.9,8); portão aberto; corpos no chão | o que a ação usa |
| chão | concreto da oficina | o do mapa |
| câmera | médio perto da luta; abre e sobe no fim, com todos no chão | a ação fica visível acima da modal |
| transição | corte: muda de lugar: portão da oficina | corte com motivo (G4) |
| duração | 7,3 s (4 s de voz e a luta até o último zumbi) | palavras ÷ 2,6 + pausa |
| som | `som.portas_e_janelas_thumpsqueak1_wav` (o portão abre); `som.combate_batswing_wav` e `som.jogo_b42_melee_hit_small_hammer_heavy_01_ogg`* (golpes); `som.portas_e_janelas_thump1_wav` (batidas até ele abrir) | som só com causa (S1) |
| modal | sem modal: pergunta ao público, sem dado novo | tela limpa para o comentário |
| fato | nenhum: fala sem dado do jogo | pergunta |

```tomada
{"fala": "Qual receita travou para você? Manda pra quem joga revista fora.", "lugar": "cenario.oficinaMetal:portao", "hora": [18.64, 18.67], "acoes": [{"acao": "animacao.s_lootmid", "de": 0, "alvo": "trinco do portão@12,15.8"}, {"acao": "animacao.s_attack1h", "palavra": "travou", "alvo": "zumbi.traje_honorstudent_f@11.6,16"}, {"acao": "animacao.s_attack1hand02_crithit", "palavra": "Manda", "alvo": "zumbi.traje_fossoil_m@12.1,15.8"}, {"acao": "animacao.s_walkbwdaim1hand", "palavra": "joga", "alvo": "recua@11.8,14.8"}, {"acao": "animacao.s_attack1h3", "palavra": "fora", "alvo": "zumbi.traje_chef_m@12.6,15.2"}, {"acao": "animacao.s_attack1hand01_crithit", "alvo": "zumbi.traje_gigamart_employee_f@12.1,15.4"}, {"acao": "animacao.s_attack1h2", "alvo": "zumbi.traje_mechanic_m@11.1,15.1"}], "maos_inicio": {"R": "Base.SmithingHammer", "L": null}, "quem": ["S", "zumbi.traje_mechanic_m", "zumbi.traje_honorstudent_f", "zumbi.traje_fossoil_m", "zumbi.traje_chef_m", "zumbi.traje_gigamart_employee_f"], "bicho_acao": "zumbi.traje_honorstudent_f", "costas": false, "camera": {"tipo": "sobe", "excecao": null}, "modais": [], "objetos": [{"id": "objeto.tongs", "onde": "bigorna@11.9,8"}, {"id": "movel.crafted_01_61", "onde": "forja@8,6.4", "estado": "brasa acesa"}, {"id": "objeto.blacksmithanvil", "onde": "toco@12,8"}, {"id": "objeto.smithinghammer", "onde": "mão direita"}, {"id": "jogo:portão de cerca de tela alta (fixtures_doors_fences_01) no vão x 10–14, z 16", "onde": "vão@10-14,16", "estado": "abre para dentro no começo e fica aberto"}, {"id": "zumbi.traje_mechanic_m", "onde": "fora do portão@10.7,16.2", "estado": "entra pelo portão e morre com um golpe"}, {"id": "zumbi.traje_honorstudent_f", "onde": "fora do portão@12.4,16.2", "estado": "entra pelo portão e morre com um golpe"}, {"id": "zumbi.traje_fossoil_m", "onde": "fora do portão@13,16.2", "estado": "entra pelo portão e morre com um golpe"}, {"id": "zumbi.traje_chef_m", "onde": "fora do portão@13.6,16.2", "estado": "entra pelo portão e morre com um golpe"}, {"id": "objeto.magazine", "onde": "inventário"}, {"id": "objeto.charcoal_ground", "onde": "fundo da oficina"}, {"id": "movel.location_business_machinery_01_16", "onde": "fundo da oficina"}, {"id": "objeto.headertool", "onde": "fundo da oficina"}, {"id": "objeto.ironingot", "onde": "fundo da oficina"}, {"id": "zumbi.traje_metalworker_m", "onde": "chão@10.4,19.1"}, {"id": "zumbi.traje_waiter_diner_f", "onde": "chão@10.9,18.8"}, {"id": "zumbi.traje_farmer_m", "onde": "chão@12.3,18.1"}, {"id": "zumbi.traje_constructionworker_m", "onde": "chão@11.5,18.1"}, {"id": "zumbi.traje_gigamart_employee_f", "onde": "pátio@14.6,17.6", "estado": "entra pelo portão e morre com um golpe"}, {"id": "zumbi.traje_biker_m", "onde": "chão@10.9,17.8"}, {"id": "zumbi.traje_nurse_f", "onde": "chão@12.3,17.3"}], "fontes": [{"id": "movel.crafted_01_61", "acesa": true}], "sons": [{"id": "som.portas_e_janelas_thumpsqueak1_wav", "causa": "o portão de tela abre"}, {"id": "som.combate_batswing_wav", "causa": "o martelo no ar em cada golpe"}, {"id": "som.jogo_b42_melee_hit_small_hammer_heavy_01_ogg", "causa": "o martelo acerta o zumbi"}, {"id": "som.portas_e_janelas_thump1_wav", "causa": "os zumbis batem no portão até ele abrir"}, {"id": "som.personagem_pz_footsteps_concrete_01_wav", "causa": "os passos dele recuando"}], "derivados": [], "fato": {"ids": [], "conta": "pergunta"}, "transicao": {"tipo": "corte", "motivo": "muda de lugar: portão da oficina"}, "entra_de": "corte (pegou o martelo e anda até o portão)", "exemplo": {"tipo": "mostra", "partes": [{"palavra": "travou", "onde": "cena", "ve": "o portão que travava a horda está aberto e ele acerta o primeiro", "id": "objeto.smithinghammer"}, {"palavra": "Manda", "onde": "animacao", "ve": "ele acerta o segundo zumbi"}]}}
```

## Voz (ElevenLabs)
Pausas: 1,2 s entre degraus, 0,8 s dentro. Provisória primeiro; ElevenLabs só com o ok do Bruno.

[curioso] Você juntou sucata, carvão e ferramentas, e acendeu a forja. Mesmo assim, faz zero pregos. Por quê?

[calmo] Porque essa receita vem travada. Ela aparece na lista de criação, mas seu personagem não aprendeu.
Quem ensina é a revista Ferraria do Dia a Dia, com dezessete receitas. Ferraria é a habilidade de forjar metal.

[sério] Só que você precisa ler até o fim. Se largar no meio, não aprende nada e recomeça do zero.
Leu tudo? Ainda falta o nível. O prego pede Ferraria nível um, e você está no zero. E agora?

[confiante] A saída? Não jogue a revista fora. Com ela no inventário, entre os seus itens, a receita aprendida pede um nível a menos. Só não dá no escuro, sem luz para ler.
Então vá à forja com Martelo de Ferreiro, Pinça de Ferreiro e Ferramenta de Encabeçamento. Use dois carvões e uma sucata de ferro: saem dez pregos de uma vez.

[animado] Resumindo: leia a revista até o fim e guarde com você. Depois, faça seus pregos na forja.
Qual receita travou para você? Manda pra quem joga revista fora.

## Capa
- **Título (2 linhas):** REVISTA VALE / 1 NÍVEL
- **Pose:** ele de 3/4 na bigorna, revista aberta erguida na mão esquerda, martelo na direita, olhar para a revista.
- **Item na mão:** revista (`objeto.magazine`) e `objeto.smithinghammer`.
- **Ícones:** Item_MagazineBlacksmith1, Item_Nails, Item_SmithingHammer.
- **Chip:** FERRARIA 0 → 10 PREGOS. Grupo EVOLUÇÃO `#FFD166`, 3º degrau (o mais alto). Só no render final.

## Textos por rede
**Instagram**
Você tem ferro, carvão e forja. E faz zero pregos.
▪ Receita travada aparece na lista, e a revista ensina
▪ Largou a leitura no meio? Recomeça do zero
▪ Revista no inventário: receita aprendida com 1 nível a menos
▪ Tem revista para conserva, armadilha, gerador e forja
Qual receita travou seu jogo?
Salva e manda pra quem joga com você.
Canal de fã, não oficial.
#projectzomboid #zomboid #pzdicas #build42 #sobrevivencia

**TikTok**
Leu a revista e jogou fora? Ela ainda vale um nível no Project Zomboid. Qual receita travou seu jogo? #projectzomboid #zomboid #pzdicas #build42

**YouTube**
Título: Como destravar receitas com revistas (B42) | Project Zomboid
Descrição: Receita travada, revista lida até o fim e o truque da revista no inventário: um nível a menos na B42.22. Canal de fã, não oficial. #projectzomboid #zomboid #shorts

## Ideias para outros vídeos
- **Livro × revista:** o livro multiplica a XP, a revista ensina a receita (cortado deste).
- **Pesquisar Receita:** segure um prego pronto e aprenda a receita sem revista (nível menor que o da receita; precisa de luz).
- **As 62 receitas que nenhum nível ensina** (só revista, profissão, traço ou pesquisa).
- **Qual revista procurar primeiro:** Como Usar Geradores, conservas, armadilhas, forja.
- **Onde achar a revista de Ferraria:** caixa de ferraria pesa mais que estante de casa.

## Pendências (não param o vídeo; Jose/Bruno veem depois)
- Cena viva: criar o portão de tela no vão da parede da frente (abrir/fechar) e conferir que os zumbis do lado de fora aparecem no quadro (T1, T4, T5, T7, T8).
- Cena viva: no kit, luta com arma de uma mão recuando, zumbi que cai e fica no chão entre tomadas e zumbi batendo em portão.
- O Martelo de Ferreiro é arma do jogo (Contundentes Curtos); a luta mostra um zumbi por golpe.
- Forja Primitiva: criar pelos sprites do jogo (`entity_forge_i.txt`) e pôr na cena no lugar da forja do mapa. Ocupa 2 ladrilhos: conferir a passagem até a bigorna. Não confirmado se o jogo desenha brasa nela.
- Malha da revista (`Magazine.fbx`, `MagazineOpen.fbx`) e da Ferramenta de Encabeçamento: adicionar pelo pipeline.
- A receita também pede a Ferramenta de Encabeçamento (fica com você). A voz cita na T6. Ela também é forjada com receita da mesma revista, Ferraria 1.
- Trocar no mapa martelo e alicate junto da bigorna pelos da receita.
- Surpresa no rosto (T6) é expressão além do jogo: não há clipe próprio.
