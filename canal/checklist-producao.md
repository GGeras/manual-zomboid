# 04 Checklist de Producao

_(convertido de `00 Referencias/10 Roteiro, Voz e Publicacao/04 Checklist de Producao.txt`)_

```text
CHECKLIST DE PRODUÇÃO — por vídeo (v3, do 11 em diante)

1. ROTEIRO (Claude)
  [ ] Fatos tirados da base do canal (fatos.json) ou conferidos em fonte build 42.20+
  [ ] Nenhum fato contradiz vídeo anterior (lista "não usar" da base)
  [ ] Todo custo, número e nome que vai à tela (ex.: pontos de cada traço citado) em info-validada/ ANTES do rascunho
  [ ] Gancho -> base -> exemplo -> armadilhas -> fecho/CTA | duração que a explicação pedir | tags de emoção

2. VOZ (Jose)
  [ ] 2 versões no ElevenLabs, enviadas
  [ ] Claude roda a checagem da voz: tag lida em voz alta, frase repetida, pausa longa

3. RASCUNHO (Claude, ~10 min) — antes de gastar 25 min de render
  [ ] Inspeção automática sem avisos: texto sobreposto, texto na área dos botões do app,
      personagem fora do quadro ou escondido, trecho parado mais de 3 s
  [ ] Claude confere ANTES de mandar o .bat (o render do Jose não é a conferência)
  [ ] Cada ação: UMA folha com 5+ momentos do ciclo, recorte próximo na mão e no objeto
  [ ] Autorrevisão: 1 foto por cena numa folha só, respondendo (regras: doc 11, 4.6–4.11):
      a tela mostra a frase? ação com alvo? objeto certo e igual ao já aprovado?
      lugar completo, sem móvel repetido? alguém (inclusive zumbi) atravessa ou flutua?
      0 avisos da inspeção NÃO substitui estas folhas
  [ ] Lista de sons: cada som cai numa ação visível, nenhum som atravessa a troca de cena
  [ ] PRÉVIA enviada ao Jose -> APROVADA

4. FINAL (automático)
  [ ] video.mp4 (versão anterior guardada em "versoes", nunca sobrescrita)
  [ ] capa.jpg + 2 opções de capa | instrucoes.txt (YouTube, Reels, TikTok) | legendas.srt

5. ANTES DE POSTAR (Jose)
  [ ] Assistir com som (Claude não ouve): volume da música, sons no tempo certo
  [ ] Escolher a capa | Subir legendas.srt no YouTube e TikTok
  [ ] Vídeo já publicado: nunca substituir o arquivo; correção vira "video_v2"
```

## Entrega do render

- Toda entrega traz a **rota completa** do `.bat` (`C:\Users\Geras\manual-zomboid\ferramentas\…`).
- Um `.bat` por episódio e tipo (`rascunho` / `render-final`): ajuste reaproveita o mesmo arquivo.
- Menu geral: `ferramentas/manual.bat` (prévia, final, voz provisória, Drive, GitHub, relatório, atualizar a pasta).

## Pedido de revisão

Uma mensagem só, com todos os pontos: `EPNN · tempo · o que está errado · como deve ficar` (print quando der).

## Antes de entregar o final

1. Voz final recebida e tempos refeitos.
2. Cada ponto da revisão conferido em foto.
3. Depois do render: ler `inspecao/relatorio.txt` e olhar os trechos revisados no `video.mp4`.

## Economia nos ajustes

1. Um chat por episódio.
2. Voz final antes de polir animação.
3. Fotos só dos trechos citados, com `projeto/pipeline/shot.mjs`, no máximo 2 rodadas.
4. O Claude lê só os trechos necessários e não lista pastas grandes.
5. Mexer só nas cenas citadas.
6. Antes de editar, copiar de novo o arquivo do PC (outro chat pode ter mudado).
