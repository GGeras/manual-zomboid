---
ep: radio
tema: Comunidade do site como o rádio dos sobreviventes
responsavel: bruno
status: rascunho
nicho: Comunidade e site
camera: cinematografica
fatos: []
luz: noite; vela (casa), fogo da forja + lampião (forja), fogueira (mata) — luzmapa.js + luz.js
acao: falar no walkie-talkie (s_idle_usemegaphone), sentado no chão (s_sitground), levantar (s_sitground_in ao contrário), martelar na bigorna (s_idlehammer_surface)
destaque: walkie-talkie do jogo com o LED aceso quando a voz está no ar
variacoes: casa por dentro, forja (oficinaMetal), mata com fogueira
---

# Curta "Câmbio" (~35 s)

Pedido do Bruno (19/12): o especial anterior ("Ninguém viu você morrer") ficou igual ao curta-site. Este é novo do zero: outra história,
outros lugares, outros personagens, sem telão.

**Ideia:** a Comunidade do site é o rádio dos sobreviventes. Um novato cercado na primeira noite pede ajuda no rádio; quem responde
são sobreviventes de outros lugares. No fim ele decide ir até eles.

## Personagens (regra 17: roupas e vozes livres; roupas do jogo)
| quem | lugar | roupa do jogo | rádio |
|---|---|---|---|
| Novato | casa por dentro, cercado | Tshirt_WhiteTINT, Jacket_Varsity, Trousers_Denim, Shoes_RedTrainers | walkietalkievalue |
| Ferreiro | forja | Shirt_Lumberjack, Apron_Black, Trousers_Black, Shoes_WorkBoots, Gloves_LeatherGloves | walkietalkiepremium |
| Caçador | fogueira na mata | Tshirt/Jacket/Trousers_HuntingCamo, Shoes_HikingBoots, Hat_WoolyHat | walkietalkietactical |

## Fala corrida (rascunho 5: conversa mais coloquial, mesma base)
- Novato: Alô? Tem alguém na escuta? Câmbio. / É minha primeira noite sozinho... e eu não faço ideia do que fazer.
- Ferreiro: Tô na escuta, garoto. Calma. Manda tua dúvida, que alguém aqui responde.
- Caçador: E se morrer... conta como foi. Assim ninguém repete o teu erro.
- Novato: Mas... quem são vocês?
- Ferreiro: A Comunidade do Manual Zomboid.
- Caçador: Tem gente procurando grupo pra jogar junto. É só chegar.
- Novato: Beleza... então tô indo.
- Ferreiro: manualzomboid.site. Te espero lá. Câmbio, desligo.

## Tomadas (rascunho 3: 24 takes; corte na troca de quem fala, no golpe ou na ação; nenhum take abaixo de 0,9 s sem motivo)
| T | início (s) | duração (s) | lugar | o quê |
|---|---|---|---|---|
| T1 | 0 | 1,2 | casa | GANCHO: de fora, os zumbis arranhando a janela tapada; a luz da vela vaza pelas frestas |
| T2 | 1,2 | 1,7 | casa | ele encolhido sob a janela, vela no chão, rádio na boca |
| T3 | 2,9 | 1,55 | casa | close: 'primeira noite sozinho' |
| T4 | 4,45 | 0,9 | casa | vela em primeiro plano, ele atrás: 'não sei o que fazer' |
| T5 | 5,35 | 1,15 | casa | as tábuas tremem |
| T6 | 6,5 | 1,0 | casa | insert: o LED do rádio dele acende, alguém responde |
| T7 | 7,5 | 1,5 | forja | o ferreiro na forja responde |
| T8 | 9,0 | 1,3 | forja | close ferreiro |
| T9 | 10,3 | 1,0 | forja | de baixo: o ferreiro, a bigorna na frente |
| T10 | 11,3 | 1,3 | mata | caçador na fogueira |
| T11 | 12,6 | 1,2 | mata | fogo em primeiro plano, brasas subindo, ele atrás |
| T12 | 13,8 | 1,7 | mata | close caçador |
| T13 | 15,5 | 1,4 | casa | 'quem são vocês?' |
| T14 | 16,9 | 1,6 | forja | 'a Comunidade do Manual Zomboid' |
| T15 | 18,5 | 1,7 | forja | ele concorda com a cabeça |
| T16 | 20,2 | 1,3 | mata | por trás do caçador: a fogueira e a mata escura |
| T17 | 21,5 | 1,7 | mata | acena: grupo para jogar junto |
| T18 | 23,2 | 1,7 | casa | ele levanta, de baixo |
| T19 | 24,9 | 0,9 | casa | de fora: os zumbis forçam a janela; hora de ir |
| T20 | 25,8 | 1,4 | casa | vai para a porta |
| T21 | 27,2 | 1,8 | forja | 'manualzomboid.site' |
| T22 | 29,0 | 0,9 | casa | ele na porta, de costas: vai sair (som da porta) |
| T23 | 29,9 | 2,0 | forja | 'câmbio, desligo': volta ao martelo, faíscas |
| T24 | 31,9 | 2,7 | mata | grua sobe da fogueira: o ponto de encontro |

## Como montar (skill `cinema-3d`)
- `projeto/epradio.plano.json`, `.js`, `.cfg.js`, `.html`, `.sfx.py`. Voz: `python cinema/voz.py epradio.plano.json` (Piper com tom por personagem no rascunho).
- Render: `cd projeto && python cinema/pos.py epradio.plano.json --rascunho`.

## Rascunho 1 (19/12) — desvios
- Vozes: Piper com tom diferente por personagem (só há 1 voz Piper); final com vozes do ElevenLabs a escolher.
- Chiado de rádio sintetizado: não há som de rádio nos sons do jogo baixados.
- Cenário: o nicho "Comunidade e site" não tem cenário marcado pelo Jose; Bruno liberou a escolha ("pode usar o cenário que achar melhor").

## Rascunho 2 (19/12) — pedido do Bruno: luz, ambientação, retenção, som estourado
- **Luz:** casa no escuro azul da noite com luar frio pelas frestas da janela; a vela clareia pouco a parede e aquece só o rosto (luz pontual nos modelos). Forja e lampião mais fracos (a pedra estourava). Mata com brasas subindo e duas colunas de fumaça.
- **Ambientação:** objetos do jogo no tamanho do jogo (casa: mochila, taco de beisebol, atum aberto, garrafa vazia; mata: saco de dormir, rifle de caça, caneca, feixe de gravetos). Faíscas a cada martelada na bigorna. LED do rádio acende ao transmitir e ao receber.
- **Retenção:** gancho novo de fora da casa (zumbis arranhando a janela tapada, golpe no quadro 0,3 s); 24 takes (~1,4 s), push-in de lente, inserts (rádio, fogo, janela), fala final adiantada 1,2 s (sem buraco depois do "tô indo").
- **Som:** a voz entrava 15 dB abaixo e o filme subia ~18 dB no fim, esmagando golpes e chiado no limitador. Agora a voz entra no próprio nível, o fundo é medido em LUFS por arquivo, cada som solto tem teto de pico abaixo da voz, a voz do rádio é compensada (+10 dB da faixa estreita) e o ganho final é ~+4 dB.

## Rascunho 3 (19/12) — pedido do Bruno: duração dos takes, rosto falando, 3D no lugar do 2D, coerência da luz
- **Takes:** cortes na troca de quem fala, no golpe da janela ou na ação; inserts de 0,9–1,0 s; nada sobrando nem cortando palavra.
- **Rosto:** `cinema/rosto.js` (rascunho): boca pela voz (`out/radio-voz/boca.json`, gerado na trilha), piscada e sobrancelha por emoção do plano (`atores.<k>.rosto`): novato com medo → surpreso → decidido; ferreiro calmo → orgulhoso; caçador sério → amigável.
- **3D:** móveis com modelo 3D do jogo também na câmera livre (`EP.m3dFP`, opt-in em `tiles.js`); tábuas da janela com o item Plank; fogueira com pedras (LargeStone) e lenha (Firewood) do jogo + chamas e brasas; chama na vela e no forno da forja.
- **Coerência:** o ferreiro só larga o rádio depois de "câmbio, desligo" e o rádio fica pousado na bigorna (antes sumia); o novato anda até a porta, para e abre (som da porta), sem andar no lugar.

## Rascunho 4 (19/12) — vozes, câmeras, 3D
- Vozes no Qwen3-TTS (PR #364): Ferreiro = timbre do Tygas; Novato e Caçador = VoiceDesign. 13 planos com lente fixa, sem zoom nem giro. Bigorna 3D do jogo em pé num toco; caçador num tronco (s_satchair_1hand); novato contra a parede (s_satagainstwall_idle).

## Rascunho 5 (19/12) — pedido do Bruno: roteiro, voz do Novato, naturalidade, transições, som
- **Roteiro:** falas mais coloquiais (acima); tempos refeitos pela duração das vozes (`cinema/retempo.py`, mantém as pausas).
- **Voz do Novato:** escolhida entre 8 candidatas do VoiceDesign (pt-BR), pela clareza no Whisper.
- **Atuação:** as poses de sentar do jogo são de 1 quadro (paradas). Camada por cima (`vivo` em `epradio.js`): respiração, peso do corpo, cabeça no ritmo da voz, acenos (`acenos`), olhar a janela (`olhaJanela`), mão livre gesticulando; o rádio sobe à boca só para falar e desce ao colo/peito para ouvir (camadaUp com peso).
- **Transição:** corte entre lugares passa pelo rádio (estática 2+4 quadros + chiado baixo); o ambiente do próximo lugar entra 0,35 s antes do corte.
- **Som:** efeitos ~3 dB mais baixos; ambiente em camadas por lugar; clique do botão do rádio; coruja, cachorro longe, rangido, arranhões, suspiros, tosse; passos no assoalho.


## Rascunho 6 (Bruno, 19/12)
- Forja: barra em brasa na bigorna + tenaz; rádio num toco ao lado (não na bigorna); martelo pela ponta do cabo.
- Mata: corça pastando ao fundo, coelho abatido, barraca dobrada, mochila, panela, lenha, machadinha, cantil, pedras.
- Caçador come carne de coelho no espeto enquanto fala; mastiga entre as falas.
- Expressões por fala: medo/surpresa (Novato), sorriso (Ferreiro na Comunidade e no convite), seriedade → sorriso leve (Caçador).
