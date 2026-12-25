// Perfil de cada tipo do Catálogo (17/12): nome, símbolo, família, o que é, o que olhar na revisão e como a tela se arranja.
// A tela lê só daqui: tipo novo = uma linha em PERFIS (o teste confere que toda categoria tem perfil).
// "revisar" são critérios de revisão do canal (regras 2, 3, 4, 14 e 15), não dados do jogo.

/** Proporção inicial da prévia (largura/altura) até o arquivo dizer a real. */
export const RETRATO = 9 / 16
export const QUADRADO = 1
export const PAISAGEM = 16 / 9

export type Familia = 'gente' | 'movimento' | 'coisas' | 'lugar' | 'tela' | 'multiverso'
export const FAMILIAS: Record<Familia, string> = {
  gente: 'Gente e bichos',
  movimento: 'Movimento',
  coisas: 'Objetos',
  lugar: 'Lugar e clima',
  tela: 'Tela, som e cinema',
  multiverso: 'Multiverso',
}

export type Perfil = {
  nome: string
  /** Símbolo curto (texto, sem imagem): aparece no chip, na lista e no cabeçalho do item. */
  simbolo: string
  familia: Familia
  /** O que é, numa frase. */
  resumo: string
  /** O que olhar antes de aprovar (3–4 pontos). */
  revisar: string[]
  /** Proporção inicial da prévia; `audio` = só som (sem caixa de imagem). */
  aspecto: number | 'audio'
  /** Vista da lista ao abrir o tipo: grade de miniaturas (tipos que se reconhecem pela imagem) ou lista de nomes. */
  vista: 'lista' | 'grade'
}

const FIEL = 'Malha e textura originais do jogo (regra 14): nada de caixa ou cor chapada'
const APOIO = 'Apoiado pela base: não afunda, não flutua, não pisca'

export const PERFIS: Record<string, Perfil> = {
  personagem: {
    nome: 'Personagem', simbolo: '☺', familia: 'gente', aspecto: RETRATO, vista: 'grade',
    resumo: 'Quem aparece nos vídeos: ficha de roupas e a voz que usa.',
    revisar: ['Dicas: sempre o mesmo sobrevivente (jaqueta verde, jeans, bota, sem mochila)', 'Roupas e cores do jogo', 'Voz vinculada certa (curta/história)'],
  },
  zumbi: {
    nome: 'Zumbis', simbolo: '☠', familia: 'gente', aspecto: RETRATO, vista: 'grade',
    resumo: 'Zumbis com roupa e textura do jogo.',
    revisar: [FIEL, 'Roupa e sangue coerentes (R4)', 'Pés no chão'],
  },
  animal: {
    nome: 'Animais', simbolo: '◗', familia: 'gente', aspecto: QUADRADO, vista: 'grade',
    resumo: 'Animais do jogo, com malha, textura e animação originais.',
    revisar: [FIEL, 'De lado e inteiro, legível (R10)', 'Patas no chão, sem atravessar'],
  },
  animacao: {
    nome: 'Animações', simbolo: '↻', familia: 'movimento', aspecto: RETRATO, vista: 'lista',
    resumo: 'Clipes de animação do jogo aplicados no personagem.',
    revisar: ['Movimento certo para o nome', 'Pés sem deslizar', 'Mãos e item na mão no lugar', 'Loop sem salto'],
  },
  acao: {
    nome: 'Ações v3', simbolo: '▶', familia: 'movimento', aspecto: RETRATO, vista: 'lista',
    resumo: 'Ação completa (animação + item + posição) pronta para a fala do roteiro.',
    revisar: ['Ação com sentido lógico (regra 15)', 'Item de mão do jogo (R5)', 'Começo e fim com ponte, sem teleporte'],
  },
  efeito: {
    nome: 'Efeitos', simbolo: '✦', familia: 'movimento', aspecto: RETRATO, vista: 'lista',
    resumo: 'Fogo, fumaça, sangue, faíscas e outros efeitos de cena.',
    revisar: ['Parece o do jogo', 'Intensidade e cor', 'Começo, meio e fim'],
  },
  cenario: {
    nome: 'Cenários', simbolo: '⌂', familia: 'lugar', aspecto: RETRATO, vista: 'lista',
    resumo: 'Lugares de gravação: montados com piso, paredes e móveis do jogo.',
    revisar: ['Lugar aprovado é travado (regra 12)', 'Uma luz só, fonte acesa (R2)', 'Chão natural e cercas fechadas (R7, R8)', 'Só elementos que existem no jogo'],
  },
  textura: {
    nome: 'Texturas', simbolo: '▦', familia: 'lugar', aspecto: QUADRADO, vista: 'grade',
    resumo: 'Ladrilhos do jogo: grama, água, neve, telhado, parede.',
    revisar: ['Textura do jogo', 'Sem linha na emenda (objeto plano = 1 textura)', 'Cor e brilho naturais'],
  },
  clima: {
    nome: 'Clima', simbolo: '☂', familia: 'lugar', aspecto: RETRATO, vista: 'lista',
    resumo: 'Chuva, neve, neblina e vento.',
    revisar: ['Parece o do jogo', 'Intensidade', 'Loop sem salto'],
  },
  objeto: {
    nome: 'Objetos', simbolo: '◆', familia: 'coisas', aspecto: QUADRADO, vista: 'grade',
    resumo: 'Itens do jogo (worlditem) com malha e textura originais.',
    revisar: [FIEL, 'Tamanho real perto do personagem', APOIO],
  },
  movel: {
    nome: 'Móveis', simbolo: '▤', familia: 'coisas', aspecto: QUADRADO, vista: 'grade',
    resumo: 'Móveis e eletrodomésticos: caixa 3D com o desenho (sprite) do jogo.',
    revisar: ['Forma 3D bate com o desenho (nota 3D)', 'Cada face com o desenho certo', 'Altura e apoio', 'Ocupa os ladrilhos certos'],
  },
  vegetacao: {
    nome: 'Vegetação', simbolo: '♣', familia: 'coisas', aspecto: QUADRADO, vista: 'grade',
    resumo: 'Árvores, arbustos e plantas do jogo.',
    revisar: [FIEL, 'Tamanho natural', 'Base no chão'],
  },
  veiculo: {
    nome: 'Veículos', simbolo: '▭', familia: 'coisas', aspecto: QUADRADO, vista: 'grade',
    resumo: 'Veículos do jogo: malha, skin e pintura.',
    revisar: [FIEL, 'Pintura e skin', 'Rodas no lugar e no chão'],
  },
  modelo: {
    nome: 'Modelos', simbolo: '◇', familia: 'coisas', aspecto: QUADRADO, vista: 'grade',
    resumo: 'Modelos 3D do jogo usados em cena (armas, ferramentas, peças).',
    revisar: [FIEL, 'Escala', 'Rotação de frente'],
  },
  tela: {
    nome: 'Telas', simbolo: '▣', familia: 'tela', aspecto: PAISAGEM, vista: 'lista',
    resumo: 'Réplicas de telas do jogo (menus, abas) para os vídeos.',
    revisar: ['Igual ao print real (regra 4)', 'Textos de nomes-ptbr.md', 'Ícones do jogo'],
  },
  som: {
    nome: 'Sons', simbolo: '♪', familia: 'tela', aspecto: 'audio', vista: 'lista',
    resumo: 'Sons e músicas originais do jogo.',
    revisar: ['Som certo para o nome', 'Começo e fim sem corte seco', 'Volume no padrão (regra 13)'],
  },
  voz: {
    nome: 'Vozes', simbolo: '◉', familia: 'tela', aspecto: 'audio', vista: 'lista',
    resumo: 'Vozes do ElevenLabs e os personagens que usam cada uma.',
    revisar: ['Configuração registrada', 'Combina com o personagem', 'Sem clonar voz'],
  },
  ceu: {
    nome: 'Céus 360°', simbolo: '◐', familia: 'lugar', aspecto: PAISAGEM, vista: 'lista',
    resumo: 'Céus pintados em código para vídeos 3D (o jogo não tem céu).',
    revisar: ['Arraste para olhar em volta', 'Sol ou lua na hora certa', 'Bruma e nuvens'],
  },
  filtro: {
    nome: 'Filtros de cinema', simbolo: '◑', familia: 'tela', aspecto: RETRATO, vista: 'lista',
    resumo: 'Looks de cor para vídeos 3D (antes × depois).',
    revisar: ['Pele e céu naturais', 'Brilho dentro do limite', 'Combina com a cena'],
  },
  // Multiverso (Jose, 17/12): fora do jogo, outra estética de vídeo
  mv_personagem: { nome: 'Personagens', simbolo: '☺', familia: 'multiverso', aspecto: RETRATO, vista: 'grade', resumo: 'Personagens fora do jogo.', revisar: ['Nunca entra em vídeo de dicas', 'Estilo do Multiverso'] },
  mv_efeito: { nome: 'Efeitos', simbolo: '✦', familia: 'multiverso', aspecto: QUADRADO, vista: 'grade', resumo: 'Efeitos fora do jogo.', revisar: ['Nunca entra em vídeo de dicas', 'Legível no celular'] },
  mv_animacao: { nome: 'Animações', simbolo: '↻', familia: 'multiverso', aspecto: QUADRADO, vista: 'grade', resumo: 'Animações fora do jogo.', revisar: ['Nunca entra em vídeo de dicas', 'Loop sem salto'] },
  mv_som: { nome: 'Sons', simbolo: '♪', familia: 'multiverso', aspecto: 'audio', vista: 'lista', resumo: 'Sons fora do jogo.', revisar: ['Nunca entra em vídeo de dicas', 'Volume no padrão (regra 13)'] },
  mv_meme: { nome: 'Memes', simbolo: '☻', familia: 'multiverso', aspecto: QUADRADO, vista: 'lista', resumo: 'Memes (som ou imagem).', revisar: ['Nunca entra em vídeo de dicas', 'Corte no tempo certo'] },
  mv_fala: { nome: 'Falas / dublagem', simbolo: '❝', familia: 'multiverso', aspecto: 'audio', vista: 'lista', resumo: 'Falas e dublagens.', revisar: ['Nunca entra em vídeo de dicas', 'Texto audível', 'Sem clonar voz'] },
}

/** Perfil da categoria; desconhecida ganha um genérico (a tela não quebra com tipo novo do repo). */
export function perfilDe(categoria: string | null | undefined): Perfil {
  return PERFIS[categoria ?? ''] ?? {
    nome: categoria ?? 'Item', simbolo: '•', familia: categoria?.startsWith('mv_') ? 'multiverso' : 'coisas',
    resumo: 'Tipo sem perfil ainda (catalogo-perfis.ts).', revisar: [], aspecto: RETRATO, vista: 'lista',
  }
}

/** Categorias em ordem de família (para a barra de tipos). */
export function porFamilia(categorias: string[]): { familia: Familia; nome: string; cats: string[] }[] {
  const ordem = Object.keys(FAMILIAS) as Familia[]
  const conhecidas = Object.keys(PERFIS)
  const pos = (c: string) => { const k = conhecidas.indexOf(c); return k < 0 ? 999 : k }
  return ordem.map((f) => ({ familia: f, nome: FAMILIAS[f], cats: categorias.filter((c) => perfilDe(c).familia === f).sort((a, b) => pos(a) - pos(b)) }))
    .filter((g) => g.cats.length)
}
