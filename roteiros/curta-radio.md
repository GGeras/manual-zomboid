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

## Fala corrida
- Novato: Alguém na escuta? Câmbio. / Primeira noite sozinho. E eu não sei o que fazer.
- Ferreiro: Na escuta. Manda tua dúvida, que alguém responde.
- Caçador: E se morrer, conta como foi. Ninguém repete teu erro.
- Novato: Quem são vocês?
- Ferreiro: A Comunidade do Manual Zomboid.
- Caçador: Tem gente procurando grupo pra jogar junto.
- Novato: Então... tô indo.
- Ferreiro: manualzomboid.site. Câmbio, desligo.

## Tomadas (rascunho 2: 24 takes, ~1,4 s cada; tempos e câmeras em `projeto/epradio.plano.json`)
| T | s | lugar | o quê |
|---|---|---|---|
| T1 | 0 | casa | GANCHO: de fora, os zumbis arranhando a janela tapada; a luz da vela vaza pelas frestas |
| T2 | 1,2 | casa | ele encolhido sob a janela, vela no chão, rádio na boca |
| T3 | 2,75 | casa | close: 'primeira noite sozinho' |
| T4 | 4,6 | casa | vela em primeiro plano, ele atrás: 'não sei o que fazer' |
| T5 | 5,3 | casa | as tábuas tremem |
| T6 | 6,6 | casa | insert: o LED do rádio dele acende, alguém responde |
| T7 | 7,6 | forja | o ferreiro na forja responde |
| T8 | 9,0 | forja | close ferreiro |
| T9 | 10,4 | forja | de baixo: o ferreiro, a bigorna na frente |
| T10 | 11,2 | mata | caçador na fogueira |
| T11 | 12,5 | mata | fogo em primeiro plano, brasas subindo, ele atrás |
| T12 | 13,6 | mata | close caçador |
| T13 | 15,6 | casa | 'quem são vocês?' |
| T14 | 16,9 | forja | 'a Comunidade do Manual Zomboid' |
| T15 | 18,6 | forja | ele concorda com a cabeça |
| T16 | 20,2 | mata | por trás do caçador: a fogueira e a mata escura |
| T17 | 21,5 | mata | acena: grupo para jogar junto |
| T18 | 23,3 | casa | ele levanta, de baixo |
| T19 | 24,9 | casa | de fora: os zumbis forçam a janela; hora de ir |
| T20 | 25,5 | casa | vai para a porta |
| T21 | 27,0 | forja | 'manualzomboid.site' |
| T22 | 28,9 | mata | a fogueira acesa espera |
| T23 | 29,6 | forja | 'câmbio, desligo': volta ao martelo, faíscas |
| T24 | 31,3 | mata | grua sobe da fogueira: o ponto de encontro |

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
