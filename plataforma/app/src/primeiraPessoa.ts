// Aba Câmeras (10/12): vídeos com câmera cinematográfica (os outros são isométricos).
// Texto das regras e da cobertura = canal/primeira-pessoa.md (fonte para a busca do Claude): mudou lá, muda aqui.
// Iso e câmera cinematográfica usam o MESMO catálogo.
import type { ItemCatalogo, Status } from './tipos'

export type Camera = 'primeira-pessoa' | 'terceira-pessoa' | 'longe' | 'cinematografica'
export type Situacao = 'testado' | 'a testar' | 'falta'

export const CAMERAS: { id: Camera; nome: string; diz: string; situacao: Situacao; notas: string[] }[] = [
  { id: 'primeira-pessoa', nome: '1ª pessoa', diz: 'Câmera nos olhos do sobrevivente.', situacao: 'testado', notas: [
    'Perspectiva trocada só na página; o engine.js não muda.',
    'Olho no osso Bip01_Head; olhar com mola.',
    'Mãos e manga aparecem perto da lente: textura precisa aguentar close.',
    'Balanço da cabeça vem do clipe; clipe com tranco vira enjoo.',
    'Céu: projeto/ceus/ceu-suave.png (1920×480, pixelado, filtro Nearest).',
  ] },
  { id: 'terceira-pessoa', nome: '3ª pessoa', diz: 'Câmera acompanhando o sobrevivente.', situacao: 'a testar', notas: ['Sem teste ainda: distância, altura e movimento a definir.'] },
  { id: 'longe', nome: 'Câmera de longe', diz: 'Plano aberto, mostrando o lugar.', situacao: 'a testar', notas: ['Sem teste ainda: enquadramento a definir.'] },
  { id: 'cinematografica', nome: 'Jogo de câmeras', diz: 'Troca de câmeras e movimento de cinema no mesmo vídeo.', situacao: 'a testar', notas: ['Sem teste ainda: cortes e movimentos a definir.'] },
]

export const nomeCamera = (c: Camera) => CAMERAS.find((x) => x.id === c)!.nome

/** Vídeos e testes. Episódio de verdade: preencher `slug` (o status vem do roteiro, pela aba Episódios). */
export type Video = { nome: string; camera: Camera; arquivo: string; mostra: string; slug?: string; status?: Status }

export const VIDEOS: Video[] = [
  { nome: 'Teste: rua', camera: 'primeira-pessoa', status: 'rascunho', arquivo: 'projeto/teste-fp.html', mostra: 'Andar na rua, picape, vaca, golpe no zumbi, porta, céu 360°.' },
  { nome: 'Teste: elementos de perto', camera: 'primeira-pessoa', status: 'rascunho', arquivo: 'projeto/teste-fp-elementos.html', mostra: 'Portões, portas, lavanderia e arrombar com pé de cabra.' },
  { nome: 'Teste: cenário do jogo', camera: 'primeira-pessoa', status: 'rascunho', arquivo: 'projeto/teste-fp-cenario.html', mostra: 'Cenário do jogo em 1ª pessoa (modoFP do tiles.js).' },
]

export const REGRAS: { grupo: string; itens: string[] }[] = [
  { grupo: 'O que entra nesta aba', itens: [
    'Vídeos em 1ª pessoa, 3ª pessoa, câmera de longe e jogo de câmeras. Os isométricos ficam de fora.',
    'O roteiro leva camera: no cabeçalho (primeira-pessoa, terceira-pessoa, longe ou cinematografica).',
  ] },
  { grupo: 'Conteúdo', itens: [
    'Dado do jogo só de info-validada/; nomes PT-BR só de nomes-ptbr.md.',
    'Personagem sempre igual: jaqueta verde, camiseta clara, jeans, bota e mochila marrons.',
  ] },
  { grupo: 'Elementos', itens: [
    'Mesmo catálogo dos isométricos. Consultar no início do vídeo e antes do render final.',
    'Malha e textura do jogo primeiro. Móvel sem malha: caixa 3D com o sprite do jogo.',
    'Cenário só do nicho do vídeo; sem cenário adaptado, perguntar ao Jose antes.',
  ] },
  { grupo: 'Entrega', itens: [
    'Prévia antes do final; o Jose aprova a prévia.',
    'Render pelo .bat. Áudio em -16 LUFS, pico -1,5 dBTP.',
    'Capa só no render final.',
  ] },
]

/** Feito para as câmeras de perto e já no catálogo (a etapa vem do banco). */
export const NOVOS: { nome: string; prefixos: string[] }[] = [
  { nome: 'Portas e portões 3D do jogo', prefixos: ['cenario.porta_'] },
  { nome: 'Lavanderia 3D', prefixos: ['movel.iso_'] },
  { nome: 'Pé de cabra', prefixos: ['objeto.w_crowbar'] },
  { nome: 'Arrombar porta', prefixos: ['animacao.s_crowbar'] },
  { nome: 'Pegar item a meia altura e no alto', prefixos: ['animacao.s_lootmid', 'animacao.s_loothigh'] },
]

/** Anotações para implementar depois, resumidas de canal/primeira-pessoa.md. */
export const FUTURO: { grupo: string; diz: string; itens: string[] }[] = [
  { grupo: 'Testar de perto', diz: 'Já existe, falta ver na câmera.', itens: [
    'Faca, armas de fogo e ferramentas na mão: conferir pega e escala.',
    'Chuva e neblina vistas de frente.',
    'Sangue e golpe de perto: escala em cada take.',
    'Objetos soltos e móveis vistos de lado.',
    'Portas 3D, pé de cabra e pegar item no alto: estão a revisar.',
  ] },
  { grupo: 'Câmeras novas', diz: 'Ainda sem teste.', itens: [
    '3ª pessoa: distância, altura e movimento.',
    'Câmera de longe: enquadramento.',
    'Jogo de câmeras: cortes e movimentos.',
  ] },
  { grupo: 'Dá para criar', diz: 'Melhorias possíveis.', itens: [
    'Céu por hora do dia (cor + clima); hoje há 1 céu.',
    'Mais roupas de zumbi: o jogo tem 409 peças e trajes.',
    'Editar situação e cadastrar vídeo direto no site (exige mudar o banco).',
  ] },
  { grupo: 'O jogo não tem', diz: 'Não esperar do jogo; resolver de outro jeito ou evitar no take.', itens: [
    'Interior e painel de veículo.',
    'Malha de móvel, parede, janela e telhado (são sprites).',
    'Clipe de abrir porta (a folha é que gira).',
    'Textura de céu e textura do corpo acima de 256×256.',
  ] },
]

export type Necessidade = {
  id: string
  grupo: 'corpo' | 'mundo' | 'construcao' | 'vida' | 'efeito'
  nome: string
  /** como checar no catálogo: categoria e, se houver, prefixos de id */
  categoria: string
  prefixos?: string[]
  /** como está na câmera de perto (testado em teste-fp*, a testar ou falta criar) */
  situacao: Situacao
  /** o que muda em relação ao isométrico */
  nota: string
}

export const NECESSIDADES: Necessidade[] = [
  { id: 'corpo', grupo: 'corpo', nome: 'Corpo do sobrevivente (braços, mãos, pernas)', categoria: 'modelo', situacao: 'testado', nota: 'Mão e manga testadas; a textura do jogo é 256×256, não há versão em alta.' },
  { id: 'empunhar', grupo: 'corpo', nome: 'Itens na mão (taco, machado, faca, arma)', categoria: 'acao', prefixos: ['acao.inHand', 'acao.machado', 'acao.swing'], situacao: 'a testar', nota: 'Só o taco foi testado de perto: conferir pega e escala dos outros.' },
  { id: 'clipes', grupo: 'corpo', nome: 'Clipes do sobrevivente (andar, ataque, interagir)', categoria: 'animacao', prefixos: ['animacao.s_'], situacao: 'a testar', nota: 'Andar e golpe testados; arrombar porta e pegar item no alto a revisar.' },
  { id: 'objetos', grupo: 'mundo', nome: 'Objetos do mundo (itens soltos)', categoria: 'objeto', situacao: 'a testar', nota: 'Vistos de perto e de lado: malha do jogo obrigatória.' },
  { id: 'moveis', grupo: 'mundo', nome: 'Móveis e eletrodomésticos', categoria: 'movel', situacao: 'a testar', nota: 'No jogo são sprites (caixa 3D + sprite); de lado pode ficar chapado.' },
  { id: 'veiculos', grupo: 'mundo', nome: 'Veículos', categoria: 'veiculo', situacao: 'testado', nota: 'Picape testada. O jogo não tem interior nem painel.' },
  { id: 'chao', grupo: 'construcao', nome: 'Chão (grama, asfalto, calçada, terra)', categoria: 'cenario', prefixos: ['cenario.sprites_pisos', 'cenario.sprites_rua'], situacao: 'testado', nota: 'Piso do jogo repetido no plano 3D.' },
  { id: 'paredes', grupo: 'construcao', nome: 'Paredes, portas, janelas', categoria: 'cenario', prefixos: ['cenario.sprites_paredes', 'cenario.sprites_portasJanelas', 'cenario.porta_'], situacao: 'testado', nota: 'Parede com espessura (modoFP) e portas 3D do jogo.' },
  { id: 'telhado', grupo: 'construcao', nome: 'Telhados e cercas', categoria: 'cenario', prefixos: ['cenario.sprites_casa', 'cenario.sprites_construcao', 'cenario.porta_cerca_'], situacao: 'a testar', nota: 'Portões 3D do jogo prontos; telhado é sprite.' },
  { id: 'arvores', grupo: 'construcao', nome: 'Árvores e arbustos', categoria: 'cenario', prefixos: ['cenario.sprites_arvores', 'cenario.sprites_plantas'], situacao: 'testado', nota: 'Árvores grandes do B42 em pé, girando para a câmera.' },
  { id: 'ceu', grupo: 'construcao', nome: 'Céu 360°', categoria: 'clima', situacao: 'testado', nota: 'Só 1 céu (projeto/ceus/); variar por hora com cor + clima.' },
  { id: 'zumbis', grupo: 'vida', nome: 'Zumbis', categoria: 'zumbi', situacao: 'testado', nota: 'Andar, golpe e queda testados. Rosto e roupa em close.' },
  { id: 'animais', grupo: 'vida', nome: 'Animais', categoria: 'animal', situacao: 'testado', nota: 'Vaca e galinha testadas (malha e clipes do jogo).' },
  { id: 'efeitos', grupo: 'efeito', nome: 'Efeitos (sangue, golpe, fumaça)', categoria: 'efeito', situacao: 'testado', nota: 'hitFx e burst testados; conferir escala em cada take.' },
  { id: 'clima', grupo: 'efeito', nome: 'Clima (chuva, neblina, noite)', categoria: 'clima', situacao: 'a testar', nota: 'Chuva e neblina vistas de frente ainda não testadas.' },
]

export const GRUPOS: Record<Necessidade['grupo'], string> = {
  corpo: 'Corpo e mãos', mundo: 'Objetos e veículos', construcao: 'Construção e paisagem', vida: 'Zumbis e animais', efeito: 'Efeitos e clima',
}

/** Itens do catálogo que atendem a necessidade. */
export function doCatalogo(n: Necessidade, itens: ItemCatalogo[]) {
  return itens.filter((i) => i.categoria === n.categoria && (!n.prefixos || n.prefixos.some((p) => i.id.startsWith(p))))
}
