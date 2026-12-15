// Fotos prontas do perfil: os ícones de profissão do jogo (public/jogo/itens). Sem escolha, cada conta ganha uma
// sorteada pelo nome (sempre a mesma, só na tela; nada é gravado). O banco aceita só estes caminhos ou imagem enviada pelo site.
const PROFISSOES = [
  'burgerflipper', 'burglar2', 'chef2', 'constructionworker2', 'doctor2', 'electrician', 'engineer', 'farmer2', 'fireofficer2', 'fisher2',
  'fitnessinstructor', 'hammer2', 'lumberjack', 'mechanic', 'metalworker', 'nurse', 'parkranger2', 'policeofficer2', 'rancher', 'repairman2',
  'securityguard2', 'smither', 'tailor', 'veteran2',
]
export const AVATARES = PROFISSOES.map((p) => `/jogo/itens/profession_${p}.png`)
export const ehAvatarPronto = (url: string | null | undefined) => Boolean(url?.startsWith('/jogo/itens/profession_'))

function hash(s: string) {
  let h = 2166136261
  for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) }
  return h >>> 0
}
export const avatarPadrao = (usuario: string) => AVATARES[hash(usuario || '?') % AVATARES.length]
