---
ep: 39
tema: Couro
responsavel: jose
status: rascunho
build: B42.22
fatos: [cou-so-gancho, cou-cadeia, cou-estacoes, cou-raspadeira, cou-raspadeira-fazer, cou-cerebro, cou-mistura, cou-curtimento, cou-secar, cou-secar-prazo, cou-tiras, cou-saco, cou-jaqueta, cou-mochila]
video: cenas v1 em projeto/ep39.* (06/12); voz provisória pelo previa.bat; sem prévia, sem capa
---

# EP 39 — Couro · ROTEIRO DE CENAS v1 (rascunho, 06/12/2026)

**Ideia-guia:** do animal à mochila: o couro é uma linha de produção com 4 etapas e 3 estações.
**Gancho:** perda concreta (`cou-so-gancho`): esquartejou no chão, perdeu o couro.
**Números:** só os de `info-validada/couro.md` (7 dias a 20 °C; tiras 25/12/6; Costura 1/4/5). Nada fora da tabela.
**Abertura:** padrão (`aberturaZumbi`). **Lugar:** `fazenda()` (aprovado/travado no que já existe), área ao lado do celeiro para as 3 estações; cena 9 em `casaDentro()`. Não trocar cenário.
**Luz:** `window.EP.luz = { padrao: 'exterior-dia', 9: 'interior-tarde', 7: 'chuva' }`.
**Estrutura:** gancho (0) · cadeia (1) · estações (2) · raspar (3–4) · cérebro e curtir (5–6) · secar (7) · tiras e peças (8–9) · fecho (10).

## Cenas

| # | Fala | CENA / ELEMENTOS | Fatos |
|---|---|---|---|
| 0 | [tenso] Esquartejou o animal no chão? Perdeu o couro. | Abertura padrão → `PZ.SOBREVIVENTE` ao lado de animal caído no chão; corte; chip PELE ✗ | cou-so-gancho |
| 1 | [calmo] A pele só sai no gancho. Daí são quatro passos: remover carne, remover pelo, curtir e secar. | Animal no gancho de açougueiro; ícone Pele (Não Processada) sai; trilha de 4 chips acende um por vez, no instante da palavra | cou-so-gancho, cou-cadeia |
| 2 | [confiante] Cada passo tem sua estação: o cavalete, o barril de tanino e o suporte de secagem. | Câmera passa pelas 3 estações enfileiradas ao lado do celeiro; nome PT-BR em chip sobre cada uma | cou-estacoes, cou-estacoes-fazer |
| 3 | [curioso] No cavalete, a raspadeira tira a carne e depois o pelo. E ela gasta. | Personagem no Cavalete para Amaciar Couro; ícone Raspadeira; pele muda: com pelo → bruta; barra de desgaste da raspadeira desce (sem escala) | cou-raspadeira |
| 4 | [calmo] A de osso sai com Entalhe dois, uma faca e um osso. | Cartão RASPADEIRA DE OSSO: chip Entalhe 2 + ícones faca + Osso de Animal | cou-raspadeira-fazer |
| 5 | [sério] Para curtir, precisa de cérebro. Ele vem da cabeça do animal, se ela não estiver podre. | Ícone cabeça → ação Descarnar Cabeça de Animal → ícones crânio + Cérebro de Animal; cabeça podre com ✗ | cou-cerebro |
| 6 | [calmo] Cérebro numa tigela com água vira a mistura. No barril, o couro sai curtido e molhado. | Tigela + água + cérebro → Tigela de Mistura para Curtimento com Cérebro; personagem no Barril de Tanino; sai Couro (Bruto, Molhado); tigela volta vazia | cou-mistura, cou-curtimento |
| 7 | [sério] Molhado não serve. Pendura no suporte: sete dias de jogo, com vinte graus ou mais. Chuva para tudo. | Couro no Suporte para Secagem de Couro; contador 7 DIAS + chip 20 °C; vira chuva: chip SECAGEM PARADA | cou-secar, cou-secar-prazo |
| 8 | [empolgado] Seco, vira tiras: vinte e cinco do grande, doze do médio, seis do pequeno. | Couro seco + faca/tesoura → pilha de Tiras de Couro; três cartões 25 · 12 · 6 | cou-tiras |
| 9 | [confiante] E as peças: saco de pele com Costura um, jaqueta com quatro, mochila com cinco. | Interior (`casaDentro()`): três cartões Saco de Pele · Jaqueta de Pele · Mochila Pequena de Couro com chip de Costura | cou-saco, cou-jaqueta, cou-mochila |
| 10 | [curioso] Qual peça você faria primeiro? | Os três itens lado a lado; COMENTA AÍ | cou-saco |

## Elementos (conferir no catálogo antes de criar)
- `python ferramentas/catalogo_aviso.py --ficha 39` e `--aprovados`: gancho de açougueiro (EP38), animal, fazenda, `casaDentro()`.
- Estações (cavalete, barril de tanino, suporte de secagem G/M/P): sprite/malha do jogo; sem sprite extraído, só ícone ou chip. Avisar o Jose.
- Ícones `Item_*`: Pele, Couro Bruto/Molhado, Raspadeira, Raspadeira de Osso, Cérebro de Animal, Tigela de Mistura, Tiras de Couro, Saco de Pele, Jaqueta de Pele, Mochila Pequena de Couro: conferir nome do ícone no repo.
- Animação de raspar/curtir: só se houver clipe em `pipeline/pz/lista.json`; sem ele, personagem parado + ícone.
- Tela do jogo: sem print de receita de couro em `referencias/telas-do-jogo/` → só cartões e chips.
- Reserva (não usados): `cou-tamanhos`, `cou-luvas-calca`.

**Capa (proposta):** SEM GANCHO / SEM COURO · selo B42. Só no render final.
