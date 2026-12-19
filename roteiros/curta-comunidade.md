---
ep: comunidade
tema: especial 3D, quebra a quarta parede — o sobrevivente do canal convida a postar na Comunidade do site (fórum): Como morri, Dúvida com melhor resposta, Brabo, sino, procuro grupo, selo Sobrevivente
responsavel: bruno
status: rascunho
nicho: Comunidade e site
cenario: ferro-velho da rodovia no fim da tarde (o mesmo do `curta-site`, escolhido pelo Jose para este nicho em 15/12; Bruno 18/12: "pode usar o cenário que achar melhor"). Luz e ângulos: `canal/especial-site-luz.md`
camera: cinematografica (`frente`, `rosto`, `fixo`; corte seco, zoom de soco)
fatos: []
abertura: nenhuma (curta, regra 9); logo no fim
luz: pôr do sol preso ao oeste do mapa, mesma `"luz"` do `epsite.plano.json` (exposição 0.15, look `por-do-sol`) + luz fria do telão
acao: animacao.s_thumbsup (o joinha vira o 👊 Brabo; mesma assinatura do `curta-site`)
destaque: A — categoria "Como morri" no telão (T3); A — selo "manualzomboid.site" no fim (T12)
variacoes: nenhuma do nicho (não há cenário nem elemento marcado para "Comunidade e site"); reaproveita do `curta-site` o telão, o zumbi "amigo" e os efeitos de `cinema/toon.js`
tomadas: aguardando
---

# Especial: "Ninguém viu você morrer" (a Comunidade em 38 s)

**Gancho:** "Você morreu no dia 3. E ninguém ficou sabendo."
**Virada (capa):** NINGUÉM VIU VOCÊ MORRER
**Regra prática:** Posta. Alguém responde.

Vídeo 3D de ~38 s, 9:16. É a continuação do `curta-site`, mas fala **só da Comunidade** (fórum): o sobrevivente do canal fala com quem assiste.
Atrás dele, um telão 3D mostra a gravação real da Comunidade, e o zumbi "amigo" volta como piada recorrente.
Retenção: um take a cada ~1,5 s (nenhum passa de 2,5 s), sempre com algo novo na tela (telão, modal ou gag) e sem plano parado com fala longa.
Nenhum fato do jogo é dito. Tudo vem do que o site tem hoje (`plataforma/site.md` §4): categorias "Como morri", "Dúvida" e "Multiplayer (procuro grupo)", colar print com Ctrl+V,
voto só positivo (Brabo), melhor resposta com selo verde, sino de aviso e selo "Sobrevivente" no 1º post.
De fora, por estar interditado ou não existir: entrar com Discord/Google, esqueci a senha, DM, seguidores.

## Fala corrida (prompt da voz)
Você morreu no dia 3. E ninguém ficou sabendo.
Isso acaba hoje.
Na Comunidade do manualzomboid.site tem uma categoria só pra isso: Como morri.
Cola o print, conta a desgraça... e a galera dá Brabo.
Travou em alguma coisa? Posta em Dúvida. Quem resolver ganha a melhor resposta.
Responderam seu tópico? O sino avisa.
Quer grupo? Tem Multiplayer, procuro grupo.
E aqui não existe deslike. Só Brabo.
Primeiro post já ganha o selo Sobrevivente.
É de graça. Manda pra quem sempre morre primeiro.

## Decupagem
Campos comuns a todas as tomadas (só muda onde a tomada diz):
| campo | decisão | motivo |
|---|---|---|
| lugar | ferro-velho, ângulo por `cen` (tabela de `especial-site-luz.md`) | cenário do nicho escolhido para o `curta-site`; série com a mesma cara |
| luz | `"luz"` do `epsite.plano.json` + telão (força 2.2) | R1: uma luz só (o sol do oeste); o telão é a única fonte extra e tem motivo |
| roupa | `PZ.SOBREVIVENTE` (jaqueta verde, camiseta clara, jeans, bota marrom, sem mochila) | regra 3 |
| mão | vazia, salvo onde a tomada diz | R3: item de mão só quando a fala pede |
| animais | nenhum | — |
| chão | terra/cascalho do pátio, como está | R5 |
| legenda | `{"estilo": "linha", "forte": …}` do `curta-site`, medida no áudio | mesma série |
| fato | — (`fatos: []`) | só recursos do site |

### T1 · Gancho
| campo | decisão | motivo |
|---|---|---|
| fala | "Você morreu no dia 3. E ninguém ficou sabendo." | gancho de perda concreta (`regras-conteudo-redes.md` §2) |
| lugar | `cen` [23.6, 27.4, 345] (carros empilhados) | fundo carregado e quente, abre "no fim do mundo" |
| câmera | `rosto`, ele encara a lente | quebra a quarta parede logo no 1º quadro |
| animação | `animacao.s_emoteundecided` em "ninguém ficou sabendo" | da tabela de reações: dúvida/"tanto faz" |
| edição | congela-quadro de 4 quadros em "sabendo" + "tum" seco | piada do vazio; segura o polegar |
| transição | corte (início) | — |
| duração | 2,8 s | — |
| som | vento baixo do jogo; "tum" (TOON) | — |
| modal | sem modal: o gancho é só a fala | um modal aqui tiraria o foco do rosto |

### T2 · Virada
| campo | decisão | motivo |
|---|---|---|
| fala | "Isso acaba hoje." | — |
| câmera | `frente`, zoom de soco (`lente` 38→30) em "hoje" | energia da virada |
| animação | `animacao.s_idle` → mistura para o telão descer | ele não faz nada: quem age é o telão |
| objetos | telão (plano 3D do `epsite`) desce do alto atrás dele e apoia no chão | o telão é a resposta |
| transição | mistura | — |
| duração | 1,4 s | — |
| som | `efeito.swoosh` na descida, `efeito.puff` ao tocar o chão | sons no mesmo quadro da ação (regra 17) |
| modal | sem modal | — |

### T3 · Como morri (destaque A)
| campo | decisão | motivo |
|---|---|---|
| fala | "Na Comunidade do manualzomboid.site tem uma categoria só pra isso: Como morri." | — |
| lugar | `cen` [26, 16.5, 330] (portão e van) | troca de ângulo = respiro sem perder o ritmo |
| câmera | `fixo` de lado, depois corte para o telão em close em "Como morri" | dois planos numa fala longa (nenhum passa de 2,5 s) |
| animação | `animacao.s_lookright` (olha o telão) | ele mostra, o público olha junto |
| objetos | telão = feed da Comunidade → chip "Como morri" aceso | tela real (T-A, T-B) |
| transição | giro (câmera) e depois corte | — |
| duração | 3,6 s (2 planos) | — |
| som | clique de interface na troca de tela | — |
| modal | **A** `selo` vermelho "Como morri" entra na palavra | destaque do vídeo |

### T4 · Print
| campo | decisão | motivo |
|---|---|---|
| fala | "Cola o print, conta a desgraça..." | — |
| câmera | `frente` | — |
| mão | `objeto.clipboard` (esquerda) | prancheta = post, mesmo código do `curta-site` |
| animação | `animacao.s_read` | ele "escreve/lê" o post |
| objetos | telão: post com print colado (a imagem aparece no texto) | mostra o Ctrl+V sem dizer "Ctrl+V" |
| transição | passagem (a mão sobe com a prancheta) | sem teleporte de item (R3) |
| duração | 2,0 s | — |
| som | papel | — |
| modal | B `card` "Até 10 imagens por post" | número do site (não do jogo), `plataforma/site.md` §4 |

### T5 · Brabo
| campo | decisão | motivo |
|---|---|---|
| fala | "...e a galera dá Brabo." | — |
| câmera | `fixo` aberto: o zumbi "amigo" (`zumbi.03`, `animacao.z_walk` → `animacao.z_idle`) entra e para ao lado | volta do `curta-site` = piada recorrente |
| animação | ele: `animacao.s_thumbsup` em "Brabo" (assinatura) | aprovação |
| edição | zumbi sem gesto: só para do lado, "posando" | o zumbi não tem clipe de joinha; sem ação inventada |
| transição | deslocamento (o zumbi entra andando) | — |
| duração | 1,6 s | — |
| som | gemido do jogo quando o zumbi entra; `efeito.burst` + soco grave no "Brabo" | — |
| modal | B `selo` "👊 Brabo" | — |

### T6 · Dúvida
| campo | decisão | motivo |
|---|---|---|
| fala | "Travou em alguma coisa? Posta em Dúvida." | — |
| lugar | `cen` [20, 12.5, 0] (escritório e pneus) | — |
| câmera | `rosto` em "Travou", corte para o telão (categoria Dúvida) em "Dúvida" | — |
| animação | `animacao.s_emoteshrug` em "Travou" | tabela de reações: dúvida |
| transição | corte seco | — |
| duração | 2,2 s | — |
| som | clique | — |
| modal | C `linha` "Dúvida" (cor de HUD da categoria) | — |

### T7 · Melhor resposta
| campo | decisão | motivo |
|---|---|---|
| fala | "Quem resolver ganha a melhor resposta." | — |
| câmera | telão em close: resposta subindo para baixo da pergunta, com selo verde | é o que o site faz |
| animação | corte para ele: `animacao.s_emoteyes` em "resolver" | concorda/solução |
| transição | corte | — |
| duração | 2,0 s | — |
| som | flash + "tum" na entrada do selo | — |
| modal | B `selo` verde "Melhor resposta" | — |

### T8 · Sino
| campo | decisão | motivo |
|---|---|---|
| fala | "Responderam seu tópico? O sino avisa." | — |
| câmera | `frente`; em "sino", corte para o telão com o sino do site balançando | — |
| animação | `animacao.s_lookup` em "Responderam" | — |
| transição | corte | — |
| duração | 2,0 s | — |
| som | "plim" de interface no sino | — |
| modal | C `card` "Aviso no sino" | — |

### T9 · Procuro grupo
| campo | decisão | motivo |
|---|---|---|
| fala | "Quer grupo? Tem Multiplayer, procuro grupo." | — |
| lugar | `cen` [25, 16, 180] (pátio aberto, rodovia ao fundo) | — |
| câmera | `fixo` aberto: o zumbi chega perto dele, "se candidatando" | piada: o zumbi quer entrar no grupo |
| animação | ele: `animacao.s_emoteno` olhando o zumbi em "procuro grupo" | nega |
| transição | deslocamento | — |
| duração | 2,4 s | — |
| som | gemido curto do jogo | — |
| modal | C `linha` "Multiplayer (procuro grupo)" | nome da categoria como está no site |

### T10 · Sem deslike
| campo | decisão | motivo |
|---|---|---|
| fala | "E aqui não existe deslike. Só Brabo." | — |
| câmera | `frente`; em "deslike", ele faz `animacao.s_emotethumbsdown` e corta para a **tela quebrada** (`toon.js`) que volta com linhas de pixel; em "Só Brabo", `animacao.s_thumbsup` | quebra a regra na hora e o vídeo "pune" |
| edição | tela quebrada + `efeito.shake` | gag do `curta-site` reaproveitado |
| transição | mistura (polegar para baixo → para cima) | — |
| duração | 2,4 s | — |
| som | vidro + glitch (TOON) no quebrado; soco grave no "Brabo" | — |
| modal | B `selo` "👊 Brabo" (o mesmo de T5) | repete de propósito: fixa a palavra |

### T11 · Selo Sobrevivente
| campo | decisão | motivo |
|---|---|---|
| fala | "Primeiro post já ganha o selo Sobrevivente." | — |
| lugar | `cen` [10, 15.5, 180] (galpão) | — |
| câmera | telão: perfil da equipe com o selo; corte para ele | — |
| animação | `animacao.s_emoteclap` | comemoração |
| transição | corte | — |
| duração | 2,2 s | — |
| som | `efeito.burst` | — |
| modal | B `selo` "Sobrevivente" | — |

### T12 · Fecho (destaque A)
| campo | decisão | motivo |
|---|---|---|
| fala | "É de graça. Manda pra quem sempre morre primeiro." | o pedido de envio é o que mais move as views (correlação 0,7, `regras-conteudo-redes.md` §4) |
| lugar | `cen` [20, 3, 277] (rodovia, de frente para o pôr do sol) | mesmo fim do `curta-site` |
| câmera | `rosto`; zoom de soco em "primeiro"; corte para o logo | — |
| animação | `animacao.s_emotewavehi` em "manda" | chamada final, despedida |
| edição | o zumbi entra no fundo, desfocado, ao "morre primeiro" | callback: ele é quem sempre morre primeiro |
| transição | corte para o logo | — |
| duração | 3,4 s | — |
| som | tema do jogo volta; soco final | — |
| modal | **A** `selo` vermelho "manualzomboid.site" + logo do canal | destaque do fim |

Total: ~28 s de takes + respiros e falas ≈ **36–40 s** (medir na voz Piper).

## Telas a gravar (Comunidade real, celular 390×844 @2x)
Gravação rolando (não print), **conta da equipe**, sem nome de usuário de terceiro na tela. Base: `ferramentas/destaques/site.mjs` (falta o modo vídeo).
| # | tela | o que mostrar | tomada |
|---|---|---|---|
| T-A | feed da Comunidade | feed rolando | T3 |
| T-B | categorias | chip "Como morri" aceso | T3 |
| T-C | novo tópico | print colado no texto | T4 |
| T-D | categoria Dúvida | lista de dúvidas | T6 |
| T-E | tópico de Dúvida | resposta com o selo verde de melhor resposta | T7 |
| T-F | sino | sino com aviso de resposta | T8 |
| T-G | perfil da equipe | selo Sobrevivente | T11 |
Os posts das telas são da equipe e combinados antes (o público tem menores). Se a Comunidade ainda estiver vazia, essas telas mostram isso; vale conferir antes.

## Como montar (skill `cinema-3d`)
- Arquivos novos: `projeto/epcomunidade.plano.json`, `.js`, `.cfg.js`, `.html`, `.sfx.py`. Do `epsite` vêm só **por import** o cenário (`epsite.cenario.js`), o telão e os gags de `cinema/toon.js`, sem copiar o cfg (CLAUDE.md, economia).
- Voz: rascunho Piper (`tts_rascunho.py`); final na voz Jhony Tygas, só depois da prévia aprovada.
- Render (vídeo 3D, skill `cinema-3d`): `cd projeto && python cinema/pos.py epcomunidade.plano.json --rascunho` (trilha antes: `python epcomunidade.sfx.py`; voz: `python cinema/voz.py epcomunidade.plano.json`).

## Cuidados
- O zumbi não tem clipe de gesto (joinha, aceno): ele só anda, para e fica parado. Não inventar pose.
- O telão é a única camada não 3D da cena, como no `curta-site` (decisão 1 de `especial-site-producao.md`).
- Nada do site que esteja "interditado" em `plataforma/site.md` (login com Discord/Google, esqueci a senha).
- O "dia 3" do gancho é exemplo de quem assiste, não regra do jogo.

## Precisa do ok do Jose
- Uso do ferro-velho do `curta-site` neste vídeo (ok do Bruno em 18/12; o Jose escolheu esse cenário para o nicho em 15/12).
- Prévia antes do final (regra 5).

## Rascunho 1 (18/12)
- Montado conforme a decupagem. Desvios:
  - Telas da Comunidade vazias no site ao vivo ("Nada em … ainda"): o telão mostra o cabeçalho real de cada categoria com o destaque; print no post, melhor resposta e sino não têm tela (precisam de post da equipe, gravado pelo Jose) → texto na legenda + sino do jogo na mão.
  - Sino: não há som de sino nos sons do jogo baixados; "plim" sintetizado (como os sons de desenho do `curta-site`).
  - Sem boca falando (a do `epsite` fica para o rascunho 2, se pedirem).
