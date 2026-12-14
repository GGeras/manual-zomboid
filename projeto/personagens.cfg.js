// Dois personagens do canal. Tudo do jogo: malhas de media/models_X e texturas de media/textures.
const ARMS = ['leftarm', 'rightarm'], J = (c, g) => ['clothingjeanstint', c, g];
const CAB = '#17110d';
export const PERSONAGENS = [
  { nome: 'Fone JBL', cfg: { sex: 'M', skin: 'malebody02', layers: [J('#2a3446'), ['tshirt_black', '#4a4744'], 'blackshoes'], masks: ARMS, hair: 'shortcurly', hairColor: CAB,
      beard: [['M_beard_goatee', CAB], ['M_beard_moustache', CAB]], glasses: ['g_normal', 'glasses_horn', '#1c1c1e'],
      wear: [['M_jacketleather', 'jacket_leatherblack', '#ffffff']], pack: ['M_schoolbag', 'schoolbag_black', '#26262a', 3.2], seed: 3, hd: true } },
  { nome: 'Klistro', cfg: { sex: 'M', skin: 'malebody02', layers: [J('#4a3626', 1.1), ['tshirt_longsleeve_white', '#7a5a3a'], 'brownshoes'], masks: ARMS, hair: 'shortcurly', hairColor: CAB,
      beard: [['M_beard_moustache', CAB], ['M_beard_chin', CAB]], glasses: ['g_round', 'glasses_round', '#c9cdd2', 1.7],
      wear: [['M_jacket', 'jacket_sheepskin', '#a07c5a']], seed: 5, hd: true } },
];
