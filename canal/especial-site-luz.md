# Especial do site — cenário e iluminação (passagem para o render, Bruno)

Pedido do Jose (15/12): **ferro-velho no fim da tarde, com vários ângulos conforme o vídeo, realista e bonito**.
Já está aplicado na branch do PR 310: o render sai com o cenário e a luz sem mudar nada.

## Render
1. `git lfs pull` (os carros e itens do pátio estão no LFS; sem isso o cenário não monta).
2. `python cinema/pos.py epsite.plano.json --rascunho`, como nos rascunhos anteriores. O look já vem do plano: `por-do-sol` (era `neutro`).
3. `python ferramentas/medir_video.py <vídeo>`. Esperado: brilho médio perto de **80** (padrão 55–85).

**Regra principal:** a cena crua fica **escura no navegador, e é para ficar**. O look clareia muito (curva de celular); clarear a cena a olho lava o vídeo. Julgar sempre pelo vídeo com look.

## Configuração (`"luz"` em `projeto/epsite.plano.json`)
| campo | valor | o que faz |
|---|---|---|
| `exposicao` | 0.15 | **botão geral**: multiplica sol, ambiente, rosto, recorte, névoa e céu (não mexe no telão). Claro demais: 0.12. Escuro demais: 0.18 |
| `sol` | `#ff8752`, força 9, rumo 262°, altura 22° | luz principal, com sombra. Presa ao **oeste do mapa**: a sombra gira certo em cada ângulo. Altura menor = sombra mais longa |
| `ceu` | `#9496d8` / chão `#8a5248`, força 2 | luz ambiente: sombra azulada por cima, areia por baixo. Sombra muito preta: subir a força |
| `rosto` | `#ff9f92`, força 0.9, contraluz 3 | rebatedor no rosto, sem sombra. `contraluz` soma sozinho quando o sol fica atrás dele |
| `recorte` | `#ff7a35`, força 16 | luz de borda atrás de quem atua: separa do fundo |
| `telao` | força 2.2 | luz fria que sai da tela do site |
| `nevoa` | sol `#f5773c`, oposto `#8c5f86`, 16 a 95 m | ar do deserto: laranja do lado do sol, roxo do lado oposto |
| `sombra` | mapa 4096, alcance 20 m, maciez 4 | nitidez e área da sombra. Render lento: mapa 2048 |

- **Um plano só:** pôr `"luz": { "exposicao": 0.18 }` dentro do plano (só o que muda). Céu e `sombra` valem para o vídeo inteiro.
- **Céu:** valores em `LUZ.abobada`, no `projeto/epsite.cenario.js` (pintado pelo `ceu.js`); também pode entrar no bloco `"luz"` (`nuvens`, `bruma` e `sol` trocam inteiros).
- **Ao vivo:** abrir `epsite.html` e mudar `__LUZ.exposicao = 0.18` no console; seguir com `__seek(t)`.

## Ângulos do pátio (`"cen"` em cada plano)
`"cen": [i, j, rumo]` = ladrilho onde ele está + para onde a câmera olha (0 norte/rodovia, 90 leste, 180 sul, 270 oeste/pôr do sol). Sem `cen`, vale o do plano anterior.
O que ficaria entre a câmera e a cena some só naquele plano. Teste: `epsite.html?cen=20,3,277`. `?fundo=vazio` mostra o espaço vazio antigo.

| tempo | falas | canto do ferro-velho |
|---|---|---|
| 0:00 | f01, f02 | fileira de carros; carros empilhados |
| 0:03 | f03, f04 | portão, carro vermelho e van da oficina |
| 0:09 | f05 a f07 (chat) | escritório de tijolo e pneus |
| 0:14 | f08, f09 (zumbi) | pátio aberto com a rodovia ao fundo; cerca |
| 0:19 | Chapolin | carros do lado sul |
| 0:27 | f10 a f12 (comunidade) | galpão; cara triste com a ambulância atrás |
| 0:34 | f13, f14 | cerca e carros; escritório |
| 0:41 | f15 e persiana | galpão contra o pôr do sol |
| 0:45 | f16 a f18 (tierlists) | carros empilhados, sol batendo de frente |
| 0:52 | f19, f20 (raiva) | canto sudeste; carros do lado sul |
| 0:57 | f21, f22 (guias) | na rodovia, com os carros abandonados |
| 1:01 | f23, f24 (soco) | na rodovia, **de frente para o pôr do sol** |

## Conferido no navegador (15/12)
140 quadros (1 a cada 0,5 s) com o look `por-do-sol` aplicado pelo mesmo filtro do render: brilho médio 80,6; faixa de 58 a 125 (29 só na persiana preta de 0:44, proposital).
**Falta conferir no vídeo:** movimento, legenda por cima do cenário e brilho final.
