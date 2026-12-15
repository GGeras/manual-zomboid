// Salas do chat (usado no servidor e no navegador; o banco confere a mesma lista em enviar_chat).
export const SALAS = [
  { id: 'geral', nome: 'Geral', descricao: 'Papo livre sobre Project Zomboid.' },
  { id: 'ajuda', nome: 'Ajuda', descricao: 'Travou em algo? Pergunte aqui.' },
  { id: 'jogar-junto', nome: 'Jogar junto', descricao: 'Procure grupo e servidor para multiplayer.' },
] as const
export type Sala = (typeof SALAS)[number]['id']
export const lerSala = (s?: string | null): Sala => (SALAS.some((x) => x.id === s) ? (s as Sala) : 'geral')
export const MAX_CHAT = 500
