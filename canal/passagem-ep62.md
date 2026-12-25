# EP62 "Flexão não dá fôlego": pausado em 22/12 (pedido do Bruno)

Rascunho no repo, **sem final e sem voz do ElevenLabs** (só com SIM). Para retomar: branch nova de `origin/main`, linha `62=<branch>` em `ferramentas/branches.txt`, `previa.bat 62` com `PZ_REVISAR_AVISO=1 SEM_SUBIR=1`.

## Feito
Sala de musculação fechada (paredes, janelas, porta dupla), movimentos em trilho contínuo, pega e larga taco e Haltere, 12 horas passando na luz (T7), zumbis com a passada do jogo, luta curta do lado de fora.

## Falta
1. **Prévia nova**: a última foi interrompida no meio dos portões; a enviada ao Bruno é a anterior a estas mudanças (receção/salão aberto).
2. **Portões**: conferir de novo `roteiro` (T6 corria a 3,2 palavras/s; pausa já aumentada), `voz` (fala 4 "Abra a aba Saúde" fora do tempo na prévia anterior) e `saltos`; depois `tela`, `cena`, `luz`, `quadro` e duração (máx. 75 s; estava 75,7 s).
3. **Kit novo da main** (PR 391, animação em tempo real e passagens entre ações): entrou por merge depois da montagem; rever a cena com ele.
4. **Roteiro e fichas** (`roteiros/ep62-exercicio-certo.md`, `ep62.tomadas.json`) ainda descrevem a montagem anterior (lugar, objetos, T7, T9, T10): atualizar antes do `revisor-roteiro`.
5. Olhar nos quadros: batente/mureta tapando o personagem (T1, T9), trechos parado em pé (T3, T4, T7), na T9 só um zumbi morre (regra: nunca parado ao lado do zumbi).
6. 5 revisores, depois o final.

## Referência
Branch `bruno/ep62-alternativa` (commit b7e5b6f5), montagem de outra sessão; não mesclar inteira. Vale copiar: luta contínua com `horda()` + opção `o.chega` (`tomada.js`), resumo da T10 com o corpo (flexão, agachamento, aceno) e `zumbiClipe()` para zumbis forçando a porta.
