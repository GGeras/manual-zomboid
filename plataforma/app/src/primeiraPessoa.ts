// Primeira pessoa (10/12): o que um vídeo em 1ª pessoa precisa e onde procurar no catálogo.
// Mesma lista de canal/primeira-pessoa.md (fonte para a busca do Claude). Iso e 1ª pessoa usam o MESMO catálogo.
import type { ItemCatalogo } from './tipos'

export type Necessidade = {
  id: string
  grupo: 'corpo' | 'mundo' | 'construcao' | 'vida' | 'efeito'
  nome: string
  /** como checar no catálogo: categoria e, se houver, prefixos de id */
  categoria: string
  prefixos?: string[]
  /** o que muda na 1ª pessoa em relação ao isométrico */
  nota: string
}

export const NECESSIDADES: Necessidade[] = [
  { id: 'corpo', grupo: 'corpo', nome: 'Corpo do sobrevivente (braços, mãos, pernas)', categoria: 'modelo', nota: 'Câmera nos olhos; mãos e manga aparecem perto da lente: textura precisa aguentar close.' },
  { id: 'empunhar', grupo: 'corpo', nome: 'Itens na mão (taco, machado, faca, arma)', categoria: 'acao', prefixos: ['acao.inHand', 'acao.machado', 'acao.swing'], nota: 'Item fica grande na tela; conferir pega e escala.' },
  { id: 'clipes', grupo: 'corpo', nome: 'Clipes do sobrevivente (andar, ataque, interagir)', categoria: 'animacao', prefixos: ['animacao.s_'], nota: 'Balanço da cabeça vem do clipe; clipe com tranco vira enjoo.' },
  { id: 'objetos', grupo: 'mundo', nome: 'Objetos do mundo (itens soltos)', categoria: 'objeto', nota: 'Vistos de perto e de lado: malha do jogo obrigatória.' },
  { id: 'moveis', grupo: 'mundo', nome: 'Móveis e eletrodomésticos', categoria: 'movel', nota: 'No jogo são sprites; em 1ª pessoa a caixa com sprite mostra o lado chapado. Precisa versão 3D.' },
  { id: 'veiculos', grupo: 'mundo', nome: 'Veículos', categoria: 'veiculo', nota: 'Malha do jogo já funciona (teste da picape).' },
  { id: 'chao', grupo: 'construcao', nome: 'Chão (grama, asfalto, calçada, terra)', categoria: 'cenario', nota: 'Piso do jogo repetido no plano 3D.' },
  { id: 'paredes', grupo: 'construcao', nome: 'Paredes, portas, janelas', categoria: 'cenario', nota: 'Sprites 2D do jogo: precisa caixa 3D com a textura.' },
  { id: 'telhado', grupo: 'construcao', nome: 'Telhados e cercas', categoria: 'cenario', nota: 'Idem paredes.' },
  { id: 'arvores', grupo: 'construcao', nome: 'Árvores e arbustos', categoria: 'cenario', nota: 'Sprite em planos cruzados.' },
  { id: 'ceu', grupo: 'construcao', nome: 'Céu 360°', categoria: 'clima', nota: 'Jogo não tem céu: imagem pixelada própria (projeto/ceus/).' },
  { id: 'zumbis', grupo: 'vida', nome: 'Zumbis', categoria: 'zumbi', nota: 'Rosto e roupa em close.' },
  { id: 'animais', grupo: 'vida', nome: 'Animais', categoria: 'animal', nota: 'Malha e clipes do jogo funcionam (vaca, galinha).' },
  { id: 'efeitos', grupo: 'efeito', nome: 'Efeitos (sangue, golpe, fumaça)', categoria: 'efeito', nota: 'Partículas precisam escala de perto.' },
  { id: 'clima', grupo: 'efeito', nome: 'Clima (chuva, neblina, noite)', categoria: 'clima', nota: 'Chuva vista de frente, não de cima.' },
]

export const GRUPOS: Record<Necessidade['grupo'], string> = {
  corpo: 'Corpo e mãos', mundo: 'Objetos e veículos', construcao: 'Construção e paisagem', vida: 'Zumbis e animais', efeito: 'Efeitos e clima',
}

/** Itens do catálogo que atendem a necessidade (aprovados e total). */
export function contar(n: Necessidade, itens: ItemCatalogo[]) {
  const ok = itens.filter((i) => i.categoria === n.categoria && (!n.prefixos || n.prefixos.some((p) => i.id.startsWith(p))))
  return { total: ok.length, aprovados: ok.filter((i) => i.etapa === 'aprovado').length }
}
