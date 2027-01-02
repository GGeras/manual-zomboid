---
name: video-longo
description: Cria um vídeo longo 16:9 do canal (YouTube, ~10 min) no padrão de "O caminho da comida" - história em capítulos, mundo 3D, modal dinâmica presa à voz, retenção medida, miniaturas para teste A/B, descrição, hashtags e story. Use ao pedir vídeo longo, vídeo 16:9, vídeo para monetizar no YouTube, ou ajustar um deles.
---

# video-longo

É cena nova, num mundo só: **nunca** emendar Shorts prontos (conta como conteúdo repetitivo).
Índice e regras: `canal/longo/README.md`. Kit e comandos: `projeto/longo/README.md`. Não ler o código do kit inteiro.
Montar com o que o saque usa: `estilo: 'texto'`, `fichas`, `selos`, `antes: jornada`, `simula`, bichos, cidade (`projeto/longo-saque.js` como exemplo de uso, sem copiar cenas).

## Passos
1. `git fetch` e merge da main (`CLAUDE.md` 8). Ler `canal/longo/README.md` e `canal/longo/padrao-saque.md` (a régua).
2. Roteiro: `canal/longo/roteiro-e-historia.md` → `roteiros/longo-<id>.md` → `python ferramentas/roteiro_longo.py longo-<id>` + revisor-roteiro.
3. Criar: em `projeto/`, `python longo/novo.py <id> "Título"`. Editar só os dados (`longo-<id>.js`, `.json`, `.som.json`, falas e capítulos).
4. Cena: **primeiro o piloto de ~30 s, no chat, e esperar o ok** (`padrao-saque.md` LQ1). `canal/longo/cena-camera-ambiente.md`. `ferramentas\longo.bat <id> --so-conferir --colisoes` até zerar.
5. Modal e retenção: `canal/longo/retencao-e-modal.md`. Rascunho (`longo.bat <id>`), folha de quadros, revisor-retencao. Ajustes em um lote.
6. Voz real só com SIM no chat (crédito do ElevenLabs): um mp3 por capítulo. Sem SIM, sai com a provisória.
7. Final: `ferramentas\longo.bat <id> final`; depois `medir_video.py`.
8. Publicação: `canal/longo/publicacao.md` (3 miniaturas, descrição, capítulos, hashtags, story/Reels). Release em rascunho; quem posta é o dono.
9. Fechar: `CHANGELOG.md`, `canal/revisoes-registro.md`, PR.

Para agilizar, separar agentes por dono de arquivo (cena, modal/retenção, publicação); um agente nunca edita o arquivo do outro.
