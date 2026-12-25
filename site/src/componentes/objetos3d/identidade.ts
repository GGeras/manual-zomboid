// Identidade da tela inicial: cada caminho do site tem um objeto 3D do catálogo (malha e textura do jogo) e uma cor.
// Onde o catálogo tem versão com mais detalhe, ela ganha (scripts/gerar-objetos.mjs). O MESMO objeto aparece na abertura e na seção do caminho: o visitante aprende "escopeta serrada = Tierlists" e reconhece ao rolar.
// Os nomes têm de existir em scripts/gerar-objetos.mjs (OBJETOS).
export const IDENTIDADE = {
  tierlists: { obj: 'shotgunsawnoff', cor: '#ffb020', icone: 'itens/Item_Firearm_PumpShotgun_Sawn' },
  comunidade: { obj: 'spiffoplushie', cor: '#ff3d55', icone: 'itens/Item_Keychain_SpiffoLogo' },
  discord: { obj: 'manpackradio_ground', cor: '#8b95ff', icone: 'itens/Item_Radio' },
  guias: { obj: 'bookfancyclosed', cor: '#8fe04a', icone: 'itens/Item_Book' },
  shorts: { obj: 'vhs', cor: '#efe5cf', icone: undefined },
  temas: { obj: 'revolver', cor: '#ff8a3d', icone: 'itens/Item_Revolver' },
  atualizacoes: { obj: 'radio_black', cor: '#3dd6c6', icone: 'itens/Item_Radio' },
} as const
export type Caminho = keyof typeof IDENTIDADE
