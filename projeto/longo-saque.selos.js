// Selos (ícone grande do jogo) do saque: fala (número no roteiro), palavra em que entra, ícone, nome do jogo (info-validada/nomes-ptbr.md).
const s = (f, diz, ic, nome, tipo = 'item', o = {}) => ({ f, diz, ic, nome, tipo, ...o });
const mochila = (f, diz, ic, nome) => s(f, diz, ic, nome, 'item', { k: 'MOCHILA' });
const bolsa = (f, diz, ic, nome) => s(f, diz, ic, nome, 'item', { k: 'BOLSA' });
const arma = (f, diz, ic, nome) => s(f, diz, ic, nome, 'item', { k: 'ARMA' });
const passo = (diz, ic, nome, nivel) => s(4, diz, ic, nome, 'item', { k: 'NA SAÍDA', nivel });

const PEQUENA = 'Item_Backpack', VIAGEM = 'Item_Duffelbag', TRILHA = 'Item_BigHiking_Blue', MILITAR = 'Item_AliceBag', ARMACAO = 'Item_Framepack_Large';
const CABRA = 'Item_Crowbar', BOMBEIRO = 'Item_Axe', LADRAO = 'profession_burglar2';

export const SELOS = [
  // abertura: o caminho do vídeo em ícones
  passo('Mochila', MILITAR, 'Mochila'), passo('peso', 'Status_HeavyLoad', 'Peso', 1), passo('arma', CABRA, 'Arma'), passo('caminho', 'Item_Map', 'Caminho'),
  passo('carro', 'Item_CarKey', 'Carro'), passo('porta', 'Item_Door', 'Porta'), passo('luta', 'Item_DeadPerson_MaleZombie', 'Luta'), passo('volta', PEQUENA, 'Volta'),

  // 1 · a mochila
  mochila(10, 'Pequena', PEQUENA, 'Mochila Pequena'),
  bolsa(11, 'Viagem', VIAGEM, 'Bolsa de Viagem'),
  mochila(12, 'Grande', TRILHA, 'Grande de Trilha'),
  mochila(13, 'Militar', MILITAR, 'Mochila Militar'),
  mochila(14, 'Armação', ARMACAO, 'Grande com Armação'),
  mochila(15, 'armação', ARMACAO, 'Com Armação'), mochila(15, 'Militar', MILITAR, 'Militar'),
  s(16, 'Organizado', 'trait_organized', 'Organizado', 'bom'),
  s(17, 'Militar', 'trait_organized', 'Organizado', 'bom'), mochila(17, 'vinte', MILITAR, 'Militar'),
  mochila(20, 'Militar', MILITAR, 'Militar'), mochila(20, 'Grande', TRILHA, 'Grande de Trilha'), bolsa(20, 'Viagem', VIAGEM, 'Bolsa de Viagem'), mochila(20, 'Pequena', PEQUENA, 'Pequena'),
  mochila(21, 'Pequena', PEQUENA, 'Mochila Pequena'),
  s(22, 'Sacola', 'Item_Plasticbag', 'Sacola Plástica'),
  s(23, 'Lixo', 'Item_Garbagebag', 'Saco de Lixo'),

  // 2 · o peso
  s(25, 'Carga', 'Status_HeavyLoad', 'Carga Pesada', 'aviso', { nivel: 1 }),
  s(26, 'Extrema', 'Status_HeavyLoad', 'Sobrecarga Extrema', 'aviso', { nivel: 4 }),
  s(29, 'Forte', 'trait_stout', 'Forte', 'bom'), s(29, 'Musculoso', 'trait_strong', 'Musculoso', 'bom'),
  s(30, 'Fraco', 'trait_feeble', 'Fraco', 'ruim'), s(30, 'Franzino', 'trait_weak', 'Franzino', 'ruim'),
  mochila(31, 'Militar', MILITAR, 'Militar vestida'),
  s(32, 'Fome', 'Status_Hunger', 'Fome', 'aviso', { nivel: 3 }), s(32, 'sede', 'Status_Thirst', 'Sede', 'aviso', { nivel: 3 }),
  s(33, 'Machucado', 'Status_InjuredMajor', 'Ferimento', 'aviso', { nivel: 3 }),
  bolsa(34, 'transversal', 'Item_Satchel_Leather', 'Bolsa Transversal'), s(34, 'colete', 'Item_ChestRig', 'Colete de Carga'),
  s(35, 'Colete', 'Item_ChestRig', 'Colete de Carga'),

  // 3 · a arma
  arma(40, 'Cabra', CABRA, 'Pé de Cabra'),
  arma(42, 'Machado', BOMBEIRO, 'Machado de Bombeiro'),
  arma(43, 'Katana', 'Item_Katana', 'Katana'),
  arma(44, 'Marreta', 'Item_Sledgehamer', 'Marreta'), arma(44, 'Cabra', CABRA, 'Pé de Cabra'),
  arma(45, 'Lenha', 'Item_WoodAxe', 'Machado para Lenha'), arma(45, 'Bombeiro', BOMBEIRO, 'Machado de Bombeiro'),
  s(48, 'sacola', 'Item_Plasticbag', 'Sacola Plástica'), arma(48, 'arma', CABRA, 'Arma'),
  arma(50, 'Cabra', CABRA, 'Pé de Cabra'), s(50, 'fita', 'Item_DuctTape', 'Fita Adesiva'), s(50, 'cola', 'Item_Glue', 'Cola'),
  arma(51, 'Bombeiro', BOMBEIRO, 'Machado de Bombeiro'), s(51, 'adesiva', 'Item_DuctTape', 'Fita Adesiva'), s(51, 'cola', 'Item_Glue', 'Cola'),

  // 4 · o caminho
  s(61, 'Lanterna', 'Item_Flashlight', 'Lanterna'), s(61, 'Reforçada', 'Item_Flashlight2', 'Lanterna Reforçada'),

  // 5 · o carro
  s(67, 'chave', 'Item_CarKey', 'Chave do Carro'),
  s(74, 'Ladrão', LADRAO, 'Ladrão', 'prof'),

  // 6 · a porta
  s(81, 'Ladrão', LADRAO, 'Ladrão', 'prof'),

  // 7 · a luta
  s(93, 'Fôlego', 'Status_DifficultyBreathing', 'Sem Fôlego', 'aviso', { nivel: 2 }), s(93, 'Exaustão', 'Status_DifficultyBreathing', 'Exaustão', 'aviso', { nivel: 4 }),
  s(94, 'sono', 'Mood_Sleepy', 'Sono', 'aviso', { nivel: 2 }),
  s(99, 'Bota', 'Item_BootsARmy', 'Bota Militar'),
  s(105, 'Carga', 'Status_HeavyLoad', 'Carga Pesada', 'aviso', { nivel: 1 }), s(105, 'sacola', 'Item_Plasticbag', 'Sacola Plástica'),

  // 8 · a volta
  s(107, 'Carga', 'Status_HeavyLoad', 'Carga Pesada', 'aviso', { nivel: 1 }),
  s(114, 'Galão', 'Item_Petrol', 'Galão de Gasolina'),

  // 9 · fechamento: a conferência em ícones
  s(119, 'mochila', MILITAR, 'Mochila', 'item', { k: 'CONFERE' }), s(119, 'arma', CABRA, 'Arma', 'item', { k: 'CONFERE' }), s(119, 'lanterna', 'Item_Flashlight', 'Lanterna', 'item', { k: 'CONFERE' }),
  s(119, 'comida', 'Item_CannedCorn', 'Comida', 'item', { k: 'CONFERE' }), s(119, 'água', 'Item_WaterBottle_Full', 'Água', 'item', { k: 'CONFERE' }),
];
