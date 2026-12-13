// Etiquetas das anotações do catálogo: o revisor escolhe o tipo do ajuste e o texto vai como "[Tipo] texto".
// Sem mudança no banco: a etiqueta mora no começo da própria nota. O .txt agrupa por etiqueta e diz onde corrigir,
// para o Claude ir direto ao ponto (menos leitura de código = menos token).
//
// Cada etiqueta e cada erro comum vale só para as categorias em que faz sentido (`cats`; sem `cats` = todas):
// "Animação errada" não aparece para objeto, "Volume" só aparece para som etc.
// "Duplicado" e "Ruído" são marcas do item no catálogo (não um ajuste no código) e pedem justificativa.

export type Tag = { id: string; nome: string; onde: string; cats?: string[] }

// grupos de categorias
const ANIMADO = ['personagem', 'zumbi', 'animal', 'animacao', 'acao']    // tem esqueleto e clipe
const HUMANO = ['personagem', 'zumbi', 'animacao', 'acao']               // tem mãos e roupa
const MALHA = ['personagem', 'zumbi', 'animal', 'objeto', 'modelo', 'veiculo', 'movel', 'vegetacao', 'cenario']
const NO_MUNDO = ['objeto', 'modelo', 'veiculo', 'movel', 'vegetacao', 'cenario', 'efeito', 'acao']  // posição/rotação no lugar
const COM_TEMPO = ['animacao', 'acao', 'animal', 'efeito', 'clima']     // tem duração / loop
const COM_LUZ = ['personagem', 'zumbi', 'animal', 'animacao', 'acao', 'objeto', 'modelo', 'veiculo', 'movel', 'vegetacao', 'cenario', 'clima', 'efeito', 'textura']
// textura (frente mega 07/12): ladrilho de cenário do jogo (grama, água, neve, telhado, empena, parede) — sem malha 3D, sem tempo

export const TAGS: Tag[] = [
  // movimento
  { id: 'animacao', nome: 'Animação', cats: ANIMADO, onde: 'ação v3 do item (empunhar.js, tomar.js, engine.js → pose) ou clip em pz.js → AJUSTE_CLIP' },
  { id: 'pose', nome: 'Pose / mãos', cats: HUMANO, onde: 'pz.js → AJUSTE_CLIP (ossos) ou a ação v3 do item' },
  { id: 'pes', nome: 'Pés / chão', cats: ANIMADO, onde: 'pz.js → AJUSTE_CLIP (raiz e altura)' },
  { id: 'velocidade', nome: 'Velocidade', cats: COM_TEMPO, onde: 'pz.js → AJUSTE_CLIP (velocidade) ou parâmetros do efeito/clima' },
  { id: 'loop', nome: 'Loop / trecho', cats: COM_TEMPO, onde: 'pz.js → AJUSTE_CLIP (início, fim, volta do loop) ou duração do efeito/clima' },
  { id: 'atravessa', nome: 'Atravessa', cats: [...ANIMADO, 'objeto', 'modelo', 'veiculo', 'movel', 'vegetacao', 'cenario'], onde: 'pose ou posição: o que encosta no quê' },
  // móvel 3D (caixas no formato da peça com o desenho do jogo: projeto/pipeline/pz/moveis3d.py)
  { id: 'forma3d', nome: 'Forma 3D', cats: ['movel'], onde: 'Muda sozinho na próxima geração: catalogo_central.py --ajustes3d → moveis3d.py testa todos os formatos (ou "tipo=cama2 h=0,6" na anotação trava formato e medida) → sandbox_modelos.py. Formatos: TIPOS em projeto/pipeline/pz/moveis3d.py' },
  { id: 'face', nome: 'Face / desenho', cats: ['movel'], onde: 'moveis3d.py → vistas_de/montar (desenho de cada lado, giros.js e moveis.js "d"); lado que o jogo não desenha usa o oposto só em peça simétrica' },
  { id: 'apoio', nome: 'Altura / apoio', cats: ['movel'], onde: 'moveis3d.py → TIPOS (yb, h); gera sandbox/faixas.json (convivência na Sandbox: o que divide o ladrilho)' },
  { id: 'ocupacao', nome: 'Ocupação', cats: ['movel', 'veiculo', 'objeto', 'modelo'], onde: 'peça de vários ladrilhos: moveis.js "d" (grupo); Sandbox: tamanho inicial pela medida do modelo (modelos.ts → tamanhoDoModelo)' },
  // veículo (malha + skin + pintura do jogo: pipeline/pz/veiculos)
  { id: 'pintura', nome: 'Pintura / skin', cats: ['veiculo'], onde: 'skin e máscara do jogo (assets/pz/veiculos/skins) e cor da paleta (pz.js PALETA_VEICULO; Sandbox: modelos.ts → pintar)' },
  { id: 'rodas', nome: 'Rodas', cats: ['veiculo'], onde: 'assets/pz/veiculos/_index.js (rodas, raio) — posição vem do script do veículo no jogo' },
  // aparência
  { id: 'malha', nome: 'Malha / textura', cats: [...MALHA, 'textura'], onde: 'media/models_X + media/textures pelo pipeline (pipeline/pz/add_meshes.py, add_worlditems.py, add_animais.py) — regra 14' },
  { id: 'roupa', nome: 'Roupa / cor', cats: ['personagem', 'zumbi', 'animacao', 'acao'], onde: 'pz.js (SOBREVIVENTE / ZUMBIS) ou textura do modelo' },
  { id: 'posicao', nome: 'Posição', cats: NO_MUNDO, onde: 'parâmetros do item (arquivo indicado)' },
  { id: 'rotacao', nome: 'Rotação', cats: NO_MUNDO, onde: 'parâmetros do item (arquivo indicado)' },
  { id: 'escala', nome: 'Escala', cats: [...MALHA, 'efeito'], onde: 'parâmetros do item (arquivo indicado)' },
  { id: 'intensidade', nome: 'Intensidade', cats: ['efeito', 'clima', 'filtro', 'ceu'], onde: 'parâmetros do efeito/clima (arquivo indicado): quantidade, opacidade, cor' },
  // lugar
  { id: 'ambiente', nome: 'Ambientação', cats: ['cenario', 'clima', 'textura'], onde: 'cenarios.js / tiles.js — lugar aprovado é travado (canal/lugares-de-gravacao.md); avisar o Jose' },
  { id: 'elementos', nome: 'Falta / sobra', cats: ['cenario'], onde: 'cenarios.js (função do lugar) — só elemento que existe no jogo; lugar aprovado é travado' },
  // tela
  { id: 'texto', nome: 'Texto / tradução', cats: ['tela'], onde: 'info-validada/nomes-ptbr.md (nunca _nao-usar.md) e a cfg da tela' },
  { id: 'layout', nome: 'Layout', cats: ['tela'], onde: 'cfg da tela — comparar com o print em referencias/telas-do-jogo/' },
  { id: 'icone', nome: 'Ícone', cats: ['tela', 'objeto'], onde: 'ícone do jogo (Item_*, pz:Mood_*, pz:Status_*)' },
  // som
  { id: 'som', nome: 'Som', cats: ['som', 'animacao', 'acao', 'animal', 'zumbi', 'efeito', 'clima', 'veiculo'], onde: 'arquivo de som do jogo usado pelo item' },
  { id: 'volume', nome: 'Volume', cats: ['som'], onde: 'canal/padrao-audio.md (o build.py aplica) — não mexer no arquivo do jogo' },
  { id: 'corte', nome: 'Corte / tempo', cats: ['som'], onde: 'início/fim do trecho usado (parâmetros do item)' },
  // geral
  { id: 'luz', nome: 'Luz / câmera', cats: COM_LUZ, onde: 'prévia (catalogo.js) — avisar o Jose, não mexer sozinho' },
  { id: 'fiel', nome: 'Fidelidade', onde: 'comparar com o jogo (pasta media); corrigir só o que diverge' },
  // vozes, céu e filtro dos vídeos 3D (13/12)
  { id: 'voz', nome: 'Voz', cats: ['personagem', 'voz'], onde: 'canal/vozes.json: no personagem, "[Voz] voz.<id>" = vínculo (python plataforma/scripts/catalogo_central.py --vozes grava em personagens); na voz, a configuração do ElevenLabs' },
  { id: 'ceu', nome: 'Céu', cats: ['ceu'], onde: 'projeto/ceu.js → CEUS (cores, sol, nuvens, estrelas, bruma); copiar para plataforma/app/src/sandbox/ceu.js' },
  { id: 'look', nome: 'Cor / look', cats: ['filtro'], onde: 'projeto/cinema/looks.json (pos.py aplica); copiar para plataforma/app/src/sandbox/looks.json' },
]

// Marcas do item no catálogo: não pedem ajuste no código, pedem limpar o catálogo. Justificativa obrigatória.
export const MARCAS: Tag[] = [
  { id: 'duplicado', nome: 'Duplicado', onde: 'projeto/catalogo/catalogo.json — manter um só (o indicado), trocar o uso nos episódios e tirar o outro; avisar o Jose' },
  { id: 'ruido', nome: 'Ruído', onde: 'projeto/catalogo/catalogo.json — tirar do catálogo o que não serve (não apagar arquivo do jogo); avisar o Jose' },
]

// Motivos prontos do "Ruído": o revisor escolhe um e pode completar.
export const MOTIVOS_RUIDO = [
  'Sobra de teste',
  'Não é usado em nada',
  'Prévia vazia ou quebrada',
  'Não é do jogo',
  'Variação sem diferença visível',
]

// Erros comuns: um clique preenche a etiqueta e o começo do texto ("[Animação] Animação certa, mas fraca. …").
// O revisor só completa o detalhe. O filtro da lista usa o mesmo texto para achar os itens com cada erro.
export type Erro = { id: string; texto: string; tag: string; cats?: string[] }

export const ERROS: Erro[] = [
  { id: 'nao-fiel', texto: 'Não está fiel ao jogo', tag: 'fiel' },
  { id: 'anim-fraca', texto: 'Animação certa, mas fraca', tag: 'animacao', cats: ANIMADO },
  { id: 'anim-errada', texto: 'Animação errada', tag: 'animacao', cats: ANIMADO },
  { id: 'mao', texto: 'Mão não segura o item', tag: 'pose', cats: ['acao', 'animacao'] },
  { id: 'pe-desliza', texto: 'Pé desliza ou flutua', tag: 'pes', cats: ANIMADO },
  { id: 'atravessa', texto: 'Atravessa objeto ou corpo', tag: 'atravessa', cats: [...ANIMADO, 'objeto', 'modelo', 'veiculo', 'movel', 'vegetacao', 'cenario'] },
  { id: 'rapida', texto: 'Rápida demais', tag: 'velocidade', cats: COM_TEMPO },
  { id: 'lenta', texto: 'Lenta demais', tag: 'velocidade', cats: COM_TEMPO },
  { id: 'loop', texto: 'Loop com pulo', tag: 'loop', cats: COM_TEMPO },
  { id: 'roupa', texto: 'Roupa ou cor errada', tag: 'roupa', cats: ['personagem', 'zumbi', 'animacao', 'acao'] },
  { id: 'textura', texto: 'Textura errada ou faltando', tag: 'malha', cats: [...MALHA, 'textura'] },
  { id: 'malha', texto: 'Forma feita à mão (o jogo tem a malha)', tag: 'malha', cats: MALHA },
  { id: 'flutua', texto: 'Flutua ou afunda no chão', tag: 'posicao', cats: ['objeto', 'modelo', 'veiculo', 'movel', 'vegetacao', 'cenario'] },
  { id: 'virado', texto: 'Virado para o lado errado', tag: 'rotacao', cats: NO_MUNDO },
  { id: 'tamanho', texto: 'Tamanho errado', tag: 'escala', cats: [...MALHA, 'efeito'] },
  { id: 'fraco', texto: 'Fraco demais', tag: 'intensidade', cats: ['efeito', 'clima'] },
  { id: 'forte', texto: 'Forte demais', tag: 'intensidade', cats: ['efeito', 'clima'] },
  { id: 'ambiente', texto: 'Ambientação não está fiel ao jogo', tag: 'ambiente', cats: ['cenario', 'clima'] },
  { id: 'falta', texto: 'Falta elemento do jogo', tag: 'elementos', cats: ['cenario'] },
  { id: 'texto', texto: 'Texto diferente do jogo', tag: 'texto', cats: ['tela'] },
  { id: 'layout', texto: 'Layout diferente do print', tag: 'layout', cats: ['tela'] },
  { id: 'som', texto: 'Som errado ou fora de tempo', tag: 'som', cats: ['som', 'animacao', 'acao', 'animal', 'zumbi', 'efeito', 'clima', 'veiculo'] },
  { id: 'alto', texto: 'Alto demais', tag: 'volume', cats: ['som'] },
  { id: 'baixo', texto: 'Baixo demais', tag: 'volume', cats: ['som'] },
  { id: 'cortado', texto: 'Cortado no começo ou no fim', tag: 'corte', cats: ['som'] },
  { id: 'camera', texto: 'Câmera ou luz atrapalha', tag: 'luz', cats: COM_LUZ },
  { id: 'forma3d', texto: 'Formato 3D errado (não parece a peça)', tag: 'forma3d', cats: ['movel'] },
  { id: 'metade', texto: 'Peça pela metade (é de 2+ ladrilhos)', tag: 'forma3d', cats: ['movel'] },
  { id: 'esticada', texto: 'Textura esticada', tag: 'face', cats: ['movel'] },
  { id: 'sem-desenho', texto: 'Lado sem desenho (cor chapada)', tag: 'face', cats: ['movel'] },
  { id: 'apoio', texto: 'Altura errada (devia apoiar no chão/tampo/parede)', tag: 'apoio', cats: ['movel'] },
  { id: 'divide', texto: 'Na Sandbox não divide o ladrilho com o que devia', tag: 'apoio', cats: ['movel'] },
  { id: 'ocupa', texto: 'Ocupa ladrilhos demais ou de menos', tag: 'ocupacao', cats: ['movel', 'veiculo', 'objeto', 'modelo'] },
  { id: 'pintura', texto: 'Pintura ou skin errada', tag: 'pintura', cats: ['veiculo'] },
  { id: 'rodas', texto: 'Rodas fora do lugar', tag: 'rodas', cats: ['veiculo'] },
]

// Parte do elemento onde está o problema: muda por tipo (um móvel tem tampo e lados; uma figura, cabeça e mãos).
// Um clique acrescenta "Parte: …" ao texto da anotação, para o Claude achar o ponto sem abrir a prévia inteira.
const PARTES: { cats: string[]; partes: string[] }[] = [
  { cats: ['movel'], partes: ['Frente', 'Lado', 'Trás', 'Tampo / cima', 'Base / pés', 'Porta / gaveta'] },
  { cats: ['veiculo'], partes: ['Carroceria', 'Rodas', 'Vidros', 'Frente', 'Traseira', 'Interior'] },
  { cats: ANIMADO, partes: ['Cabeça', 'Tronco', 'Braços / mãos', 'Pernas / pés', 'Item na mão', 'Corpo todo'] },
  { cats: ['objeto', 'modelo', 'vegetacao'], partes: ['Forma', 'Textura', 'Base', 'Tamanho'] },
  { cats: ['cenario', 'textura'], partes: ['Piso', 'Paredes', 'Teto / telhado', 'Móveis', 'Céu / luz', 'Fundo'] },
  { cats: ['tela'], partes: ['Título', 'Lista', 'Ícones', 'Botões', 'Barras', 'Texto de ajuda'] },
  { cats: ['som'], partes: ['Começo', 'Meio', 'Fim', 'Volume', 'Mistura'] },
  { cats: ['efeito', 'clima'], partes: ['Início', 'Durante', 'Fim', 'Cor', 'Quantidade'] },
]
/** Partes do elemento que fazem sentido para a categoria (vazio = sem atalho de parte). */
export const partesDa = (cat: string | null | undefined) => PARTES.find((p) => cat && p.cats.includes(cat))?.partes ?? []
const PARTE = /\s*Parte: [^.]+\.\s*$/
/** Põe (ou troca) a parte no fim do texto: "… Parte: Tampo / cima." · mesma parte de novo = tira. */
export function comParte(texto: string, parte: string) {
  const atual = texto.match(PARTE)?.[0]
  const limpo = texto.replace(PARTE, '').trimEnd()
  return atual?.includes(`Parte: ${parte}.`) ? limpo : `${limpo}${limpo ? ' ' : ''}Parte: ${parte}.`
}
/** Parte marcada no texto, ou null. */
export const lerParte = (texto: string) => texto.match(/Parte: ([^.]+)\.\s*$/)?.[1] ?? null

const vale = (x: { cats?: string[] }, cat: string | null | undefined) => !cat || !x.cats || x.cats.includes(cat)
/** Etiquetas de ajuste que fazem sentido para a categoria do item. */
export const tagsDa = (cat: string | null | undefined) => TAGS.filter((t) => vale(t, cat))
/** Erros comuns que fazem sentido para a categoria do item. */
export const errosDa = (cat: string | null | undefined) => ERROS.filter((e) => vale(e, cat))

export const tagDoErro = (e: Erro) => TAGS.find((t) => t.id === e.tag) ?? null
const TODAS = [...TAGS, ...MARCAS]

/** Erro comum que abre a anotação (depois da etiqueta), ou null. */
export function lerErro(nota: string): Erro | null {
  const t = lerTag(nota).texto.trim().toLowerCase()
  return ERROS.find((e) => t.startsWith(e.texto.toLowerCase())) ?? null
}

const PADRAO = /^\[([^\]]{1,24})\]\s*/

/** "[Velocidade] mais lenta" → { tag: TAGS(velocidade), texto: 'mais lenta' }. Sem etiqueta: tag null. Lê também as marcas. */
export function lerTag(nota: string): { tag: Tag | null; texto: string } {
  const m = nota.match(PADRAO)
  if (!m) return { tag: null, texto: nota }
  const tag = TODAS.find((t) => t.nome.toLowerCase() === m[1].toLowerCase() || t.id === m[1].toLowerCase()) ?? null
  return tag ? { tag, texto: nota.slice(m[0].length) } : { tag: null, texto: nota }
}

export function comTag(tag: Tag | null, texto: string) {
  const t = texto.trim()
  return tag ? `[${tag.nome}] ${t}` : t
}

/** Nota de marca: "[Duplicado] de animal.cow — mesma malha" · "[Ruído] Sobra de teste — nunca entrou em vídeo". */
export function notaDeMarca(marca: 'duplicado' | 'ruido', alvo: string, porque: string) {
  const m = MARCAS.find((x) => x.id === marca)!
  const a = alvo.trim(), p = porque.trim()
  return comTag(m, marca === 'duplicado' ? `de ${a}${p ? ` — ${p}` : ''}` : `${a}${p ? ` — ${p}` : ''}`)
}

/** Lê uma nota de marca de volta: { marca, alvo, porque } ou null. */
export function lerMarca(nota: string): { marca: 'duplicado' | 'ruido'; alvo: string; porque: string } | null {
  const { tag, texto } = lerTag(nota)
  if (!tag || (tag.id !== 'duplicado' && tag.id !== 'ruido')) return null
  const [a, ...r] = texto.split(' — ')
  return { marca: tag.id, alvo: tag.id === 'duplicado' ? a.replace(/^de\s+/, '').trim() : a.trim(), porque: r.join(' — ').trim() }
}
