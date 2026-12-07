---
ep: 39
tema: Couro
responsavel: jose
status: aprovado
build: B42.22
fatos: [cou-muitas-pecas, cou-so-gancho, cou-cadeia, cou-estacoes, cou-estacoes-fazer, cou-tamanhos, cou-pecas-saco, cou-pecas-mochila, cou-pecas-defesa, cou-raspadeira, cou-raspadeira-fazer, cou-cerebro, cou-mistura, cou-curtimento, cou-secar, cou-secar-prazo, cou-tiras, cou-saco, cou-jaqueta, cou-mochila]
video: cenas v1 em projeto/ep39.* (06/12); voz provisória pelo previa.bat; sem prévia, sem capa
---

# EP 39 — Couro · ROTEIRO DE CENAS v4 (rascunho, 07/12/2026)

**v4 (07/12, revisão do Jose):** personagem de três quartos para a câmera em todas as estações (lado −j), contornando estações e mesas ao andar; vaca no gancho pelo método do EP38 (pose final do Cow_OnHook, cascos no gancho de ferro, poste do jogo na altura da vaca); cena 7 e cena 19 nas mesas do pátio; cena 19 nova: muitas criações com couro, útil para quem vive no mato (`cou-muitas-pecas`); CTA vira a cena 20.

**Ideia-guia:** do animal à mochila: o couro é uma linha de produção com 4 etapas e 3 estações.
**Gancho:** perda concreta (`cou-so-gancho`): esquartejou no chão, perdeu o couro.
**Números:** só os de `info-validada/couro.md` (7 dias a 20 °C; tiras 25/12/6; Costura 1/4/5). Nada fora da tabela.
**Abertura:** padrão (`aberturaZumbi`). **Lugar:** `fazenda()` (aprovado/travado no que já existe), área ao lado do celeiro para as 3 estações; cena 9 em `casaDentro()`. Não trocar cenário.
**Luz:** `window.EP.luz = { padrao: 'exterior-dia', 13: 'chuva', 15–18: 'interior-tarde' }`.
**Estrutura:** gancho (0–1) · cadeia e tamanhos (2–3) · estações e como construir (4–5) · raspadeira (6–7) · cérebro e curtir (8–10) · secar e chuva (11–13) · tiras (14) · peças e importância (15–18) · muitas criações (19) · fecho (20).

## Cenas (v3, 07/12: pátio limpo, ritmo mais lento, final com as peças e a importância de cada uma)

**Pátio do couro** ao lado da trilha da `fazenda()`: capim e arbusto da faixa das estações escondidos, terra batida e piso de madeira por baixo, caixote e lenha nas pontas; o resto do mapa mantém a vegetação. Estações (sprites ORIGINAIS de `Tiles2x.pack`): gancho `crafted_04_120`, cavalete `crafted_05_76`, balde de curtir `crafted_05_73`, suporte `crafted_05_74` + couro esticado `crafted_05_132`.
**Animais:** `A_cow` (`Cow_Dead`, `Cow_OnHook`, `cow_idle`) e `A_sheep` (`sheep_idle`). **Personagem:** `Bob_IdleMaking`, `Bob_IdleTanningBucket`, `Bob_IdleCraftTyingMid`. **Transição:** escurecer curto entre cenas.
**Final (17–19):** importância das peças com dados do jogo (`cou-pecas-*`): capacidade e peso do saco e da mochila; defesa de jaqueta, luvas e calça.

| # | Fala | TAKE | Fatos |
|---|---|---|---|
| 0 | Esquartejou o animal no chão? Perdeu o couro. | Vaca morta no chão (Cow_Dead), ele agachado esquartejando, sangue; gancho vazio ao fundo | cou-so-gancho |
| 1 | A pele só sai do animal no gancho de açougueiro. | Ele chega ao gancho; a vaca pendurada (Cow_OnHook); a pele sai do corpo e vai para a mão dele | cou-so-gancho |
| 2 | Daí são quatro passos: remover carne, remover pelo, curtir e secar. Cada passo transforma a pele. | Ele leva a pele por cada estação no instante da palavra: gancho → cavalete (carne, pelo) → barril (curtir) → suporte (secar) | cou-cadeia |
| 3 | A pele vem em três tamanhos: grande, de vaca e touro; média, de ovelha, porco e cervo; pequena, de coelho e guaxinim. | Vaca (grande), ovelha (média) e a pele pequena, a câmera passa de um para o outro; cartões GRANDE · MÉDIA · PEQUENA | cou-tamanhos |
| 4 | Cada passo tem sua estação: o cavalete, o barril de tanino e o suporte de secagem. | Câmera percorre cavalete → barril → suporte, um chip em cada | cou-estacoes |
| 5 | Cavalete e barril se constroem com martelo, duas tábuas e dois pregos cada. O suporte pede varas longas e barbante. | Martelo, 2 tábuas e 2 pregos no cavalete (ele martela); depois vai ao suporte com barbante | cou-estacoes-fazer |
| 6 | No cavalete, a raspadeira tira a carne e depois o pelo. E ela gasta. | Raspando no cavalete (Making), poeira de pelo; a raspadeira escurece ao gastar | cou-raspadeira |
| 7 | A de osso sai com Entalhe dois, uma faca e um osso. A de metal pede Ferraria três. | Osso + faca → ele entalha → raspadeira de osso; depois carvão + martelo, brilho de forja (metal) | cou-raspadeira-fazer |
| 8 | Para curtir, precisa de cérebro. Ele vem da cabeça do animal, se ela não estiver podre. | Vaca pendurada; ele descarna a cabeça: crânio + cérebro; cabeça podre não dá | cou-cerebro |
| 9 | Cérebro numa tigela com água vira a mistura. | Tigela + água + cérebro no balde de curtir → mistura (brilho) | cou-mistura |
| 10 | Curtir pede a tigela de mistura. O couro sai curtido e molhado, e a tigela volta vazia. | A mistura vai para o barril; o couro sai curtido e molhado (pinga); a tigela volta vazia | cou-curtimento |
| 11 | Molhado não serve. Pendura no suporte e espera. | Ele leva o couro pingando do barril ao suporte e pendura (Bob_IdleCraftTyingMid) | cou-secar |
| 12 | Sete dias de jogo, com vinte graus ou mais. A quarenta graus, metade. A dez graus, vinte e oito dias. A zero, não seca. | Contador de dias e termômetro (painel) a cada temperatura; o couro clareia ao secar; a 0 °C não seca (escurece, luz fria) | cou-secar-prazo |
| 13 | E chuva sobre o suporte ao ar livre molha o couro e para a secagem. | Chuva sobre o suporte: o couro escurece de novo, secagem parada | cou-secar-prazo |
| 14 | Seco, vira tiras, com faca afiada ou tesoura: vinte e cinco do grande, doze do médio, seis do pequeno. | Couro seco + faca/tesoura → pilha de tiras; 25 · 12 · 6 | cou-tiras |
| 15 | Agora as peças: saco de pele com Costura um, jaqueta com quatro, mochila com cinco. | Dentro de casa (sala/cozinha do EP37): saco, jaqueta e mochila, um por palavra; Costura 1 · 4 · 5 | cou-saco, cou-jaqueta, cou-mochila |
| 16 | Luvas e calça de couro pedem Costura seis, e só aceitam couro sem pelo. | Luvas e calça de couro (Costura 6); a pele com pelo fica de fora | cou-luvas-calca |
| 17 | O saco leva vinte de capacidade e corta metade do peso. A mochila leva quatorze, vai nas costas e corta sessenta e cinco por cento. | Painel PESO CARREGADO: barra do saco cai 50%, a da mochila 65%; capacidades 20 e 14 | cou-pecas-saco, cou-pecas-mochila |
| 18 | A jaqueta defende dez de mordida e vinte de arranhão. As luvas, quinze e trinta. A calça, vinte e quarenta. | Painel de defesa: barras de mordida e arranhão (jaqueta 10/20, luvas 15/30, calça 20/40) | cou-pecas-defesa |
| 19 | E isso é só uma parte. O couro tem dezenas de receitas: botas, chapéu, casaco, cinto, cantil e até saco de dormir. Para quem vive no mato, o animal vira roupa, bolsa e cama. | Pátio, mesa de acabamento: ele trabalha de frente para a câmera; seis peças do jogo nos cartões, uma por palavra (Botas de Pele, Chapéu de Pele, Casaco de Pele, Cinto, Cantil de Couro, Saco de Dormir de Pele); chips DEZENAS DE RECEITAS / NO MATO: ROUPA · BOLSA · CAMA | cou-muitas-pecas |
| 20 | Qual peça você faria primeiro? | Cinco peças lado a lado (saco, mochila, jaqueta, luvas, calça), joinha; COMENTA AÍ | — |

## Elementos NOVOS no repo (avisar o Jose; ainda sem aprovação no catálogo)
- Tiles: `crafted_04_120`, `crafted_05_73/74/75/76/77`, `crafted_05_108-111`, `crafted_05_128/129/132/133` (+ `meta.js` regerado).
- Animações do jogo: `cow_dead`, `cow_onhook` (assets/animais.js); `s_making`, `s_tanbucket`, `s_takerack`, `s_tying` (assets/pz/models.js).
- Tela do jogo: sem print de receita de couro em `referencias/telas-do-jogo/` → só cartões e chips.
- Reserva (não usados): `cou-tamanhos`, `cou-luvas-calca`.

**Capa (proposta):** SEM GANCHO / SEM COURO · selo B42. Só no render final.
