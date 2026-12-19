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

## Tomadas (tempos e câmeras em `projeto/epradio.plano.json`)
| T | s | lugar | o quê |
|---|---|---|---|
| T1 | 0,0 | casa | sentado sob a janela tapada; zumbis batendo nas tábuas |
| T2 | 2,75 | casa | close: "primeira noite sozinho" |
| T3 | 5,2 | casa | as tábuas tremem |
| T4–T5 | 6,7 | forja | o rádio responde: ferreiro na bigorna |
| T6–T7 | 11,2 | mata | caçador na fogueira |
| T8 | 15,6 | casa | "quem são vocês?" |
| T9 | 16,9 | forja | "a Comunidade do Manual Zomboid" (concorda) |
| T10 | 20,2 | mata | acena: grupo para jogar junto |
| T11 | 23,3 | casa | ele levanta (de baixo) |
| T12 | 25,4 | casa | vai para a porta |
| T13 | 27,0 | mata | a fogueira acesa |
| T14 | 28,3 | forja | "câmbio, desligo" |
| T15 | 31,0 | forja | volta ao martelo |
| T16 | 32,6 | mata | grua sobe da fogueira; legenda "manualzomboid.site › Comunidade" |

## Como montar (skill `cinema-3d`)
- `projeto/epradio.plano.json`, `.js`, `.cfg.js`, `.html`, `.sfx.py`. Voz: `python cinema/voz.py epradio.plano.json` (Piper com tom por personagem no rascunho).
- Render: `cd projeto && python cinema/pos.py epradio.plano.json --rascunho`.

## Rascunho 1 (19/12) — desvios
- Vozes: Piper com tom diferente por personagem (só há 1 voz Piper); final com vozes do ElevenLabs a escolher.
- Chiado de rádio sintetizado: não há som de rádio nos sons do jogo baixados.
- Cenário: o nicho "Comunidade e site" não tem cenário marcado pelo Jose; Bruno liberou a escolha ("pode usar o cenário que achar melhor").
