# 03 Modelo de Descricoes

_(convertido de `00 Referencias/10 Roteiro, Voz e Publicacao/03 Modelo de Descricoes.txt`)_

```text
MODELO DE DESCRIÇÕES POR PLATAFORMA   (o instrucoes.txt de cada vídeo já vem preenchido neste formato)

O MESMO VÍDEO E A MESMA CAPA nas 3 plataformas. Muda só o texto.
Modelo abaixo: só até o EP66. Do EP67 em diante YouTube e TikTok são as principais (seção final). Texto ADAPTADO a cada rede;
gancho de surpresa ou perda concreta, nunca "5 regras". Ver canal/regras-conteudo-redes.md.

YOUTUBE SHORTS  — objetivo: ser achado na busca
  Título: [assunto como a pessoa pesquisa, com "como"/"iniciante"/"começar"] (B42)   (até 100 caracteres; palavra-chave no começo; sem "Project Zomboid", ver sem_sufixo)
  Descrição (EP64+): gancho + resumo com as palavras da busca + pontos numerados + inscrever, site, link do jogo e aviso de canal de fã
  Obrigatório: https://projectzomboid.com  (a The Indie Stone pede o link do jogo nos vídeos)
  Hashtags, no fim da descrição (EP67+): canal/regras-conteudo-redes.md §7 (só de nicho, sem #shorts). Até o EP66: #projectzomboid + tema + #shorts.
  Tags (EP64+): campo próprio do YouTube Studio, nunca na descrição (lista de tags na descrição é spam para o YouTube).

INSTAGRAM REELS — objetivo: salvar e compartilhar
  Legenda: gancho nas primeiras 125 letras (o resto fica escondido) + os 5 pontos com marcador
           + pergunta para comentar + "Salva e manda pra quem joga com você"
           + lembrete do site: "Tierlists e Comunidade no nosso site: link na bio."
  Hashtags (EP67+): 5, da §7. Até o EP66: 5 a 8.   Capa: capa.jpg

TIKTOK — objetivo: comentário e tempo de tela
  Legenda curta (até 150 letras), voltada a iniciante: gancho + pergunta.   Hashtags (EP67+): 5, da §7.
  Linha própria depois da legenda: "Tierlists e Comunidade: manualzomboid.site".
  Responder os primeiros comentários no mesmo dia.

SEMPRE
  - "Canal de fã, sem ligação com a The Indie Stone."
  - Nada de promessa que o vídeo não cumpre. O número citado na legenda é o mesmo do vídeo.
  - Pergunta de comentário ligada ao tema: "Você já morreu por ___?"
```

## Descrição e tags do YouTube, do EP64 em diante (Bruno, 24/12)
Em `projeto/epNN.ep.json`, dentro de `post`. Escrever junto com o roteiro; o final não renderiza sem isso (`python pipeline/post.py NN --conferir`, em `projeto/`).
```json
"youtube": {
  "resumo": "2 ou 3 frases, 80 a 400 caracteres",
  "tags": ["5 a 15 termos deste vídeo"],
  "hashtags": ["1 a 3 do tema (regras-conteudo-redes.md §7), sem #"]
}
```
- **resumo**: diz o que a pessoa aprende, com o termo principal da busca na 1ª frase. Só fato dito no vídeo; não repetir o gancho nem a lista de pontos.
- **tags**: como a pessoa digita ("cogumelo venenoso project zomboid"), do mais específico ao mais geral: assunto, item, habilidade, dúvida e grafia errada comum. Nada fora do tema.
- O `post.py` soma sozinho as tags do canal (`TAGS_CANAL`) e as hashtags fixas (até o EP66, também `#shorts`), tira repetidas e barra acima de 500 caracteres.
- Peso real: para o YouTube, título, capa e descrição contam mais; a tag ajuda pouco, principalmente com grafia errada (support.google.com/youtube/answer/146402).

## Texto por rede, do EP67 em diante (Bruno, 25/12)
Regra de cada rede: `canal/regras-conteudo-redes.md` §1; hashtags: §7 (tabela de tema, nunca palavra do mundo real). Dentro de `post`, junto do bloco `youtube`; o `post.py` monta os 3 textos e barra o final se faltar campo ou passar do limite.
```json
"redes": {
  "proximo": "o que o convite promete, sem ponto (igual ao cabeçalho do roteiro)",
  "fixado": "pergunta de escolha para fixar nos comentários",
  "playlist": "nome da série",
  "relacionado": "vídeo longo do tema ou o anterior da série",
  "instagram": {"abre": "Project Zomboid: [tema e perda], até 125", "envio": "Manda pra quem [situação deste vídeo].", "hashtags": ["2 do tema, da tabela"]},
  "tiktok": {"busca": "Project Zomboid: [problema que o vídeo resolve].", "hashtags": ["2 do tema, da tabela"]}
}
```
Título do YouTube: até 70 caracteres, já com o sufixo (usar `"sem_sufixo": true` e "(B42)" no fim). O modelo por plataforma acima vale até o EP66.

`instrucoes.txt` = só o que se cola ou marca ao postar. Narração: `legendas.pt_BR.srt` e roteiro. Texto do ElevenLabs: só no `ep.json` (`roteiro`), nunca no txt.

## Bio dos perfis (16/12)
Textos para colar no app. O post.py já põe o lembrete do site em toda descrição.

**Instagram** (até 150 caracteres). Link: `https://manualzomboid.site/links`
```text
🧟 Project Zomboid B42 em PT-BR
Dicas com as regras reais do jogo
🏆 Tierlists · 💬 Comunidade e chat
👇 Tudo no nosso site
```

**TikTok** (até 80 caracteres). Link (se o perfil liberar): `https://manualzomboid.site/links`
```text
Dicas de Project Zomboid B42 🧟
Tierlists e comunidade:
manualzomboid.site
```

**YouTube** (descrição do canal). Links do canal: site, Discord, Instagram, TikTok.
```text
Dicas curtas de Project Zomboid (Build 42) em português, com as regras reais do jogo: horta, animais, cozinha, medicina, sobrevivência e mais.

No nosso site: https://manualzomboid.site
🏆 Vote nas tierlists
💬 Poste sua base e tire dúvidas na Comunidade
🗨️ Converse no chat ao vivo
📖 Leia os guias dos vídeos

Discord para jogar junto: https://discord.gg/gxsn9SYPFu

Vídeo novo às 12h e às 18h30.
Canal de fã, sem ligação com a The Indie Stone. Jogo: https://projectzomboid.com
```
