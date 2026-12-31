// Dados das fichas (modal) do saque. `f` = número da fala no roteiro (1 = primeira). Todo número vem de info-validada/ (o id do
// fato está no comentário de cada cartão). `diz` = palavra da fala em que a linha entra.
const L = (f, diz, t, o = {}) => ({ f, diz, t, ...o });
const barra = (f, diz, lab, n, max, o = {}) => L(f, diz, 'barra', { lab, n, max, ...o });
const marca = (f, diz, ok, lab, val, o = {}) => L(f, diz, 'marca', { ok, lab, val, ...o });
const nota = (f, diz, txt, o = {}) => L(f, diz, 'nota', { txt, ...o });
const bolsa = (f, diz, lab, ic, a, b, diz2) => L(f, diz, 'duplo', { lab, ic, a, b, diz2 });

export const FICHAS = [
  // ---------- 1 · a mochila ----------
  // carga-equipada, moc-peso-equipada
  { id: 'vestir', ic: 'Item_Backpack', titulo: 'GUARDAR OU VESTIR', cor: 'A', linhas: [
    marca(6, 'guardar', 2, 'Guardar não é vestir'),
    marca(7, 'guardada', 0, 'Guardada no inventário', 'pesa tudo'),
    marca(7, 'mais', 0, 'E a própria bolsa', 'pesa junto'),
    marca(8, 'vista', 1, 'Vestida ou na mão', undefined, { ic: 'Item_Backpack' }),
    marca(8, 'cai', 1, 'O peso de dentro', 'cai'),
  ] },
  // carga-mochilas, moc-tabela
  { id: 'mochilas', ic: 'Item_AliceBag', titulo: 'AS MOCHILAS', cor: 'B', colunas: ['CABE', 'ALÍVIO'], ate: 14, linhas: [
    marca(9, 'dois', 2, 'Espaço e alívio do peso'),
    bolsa(10, 'Pequena', 'Pequena', 'Item_Backpack', 15, 70, 'setenta'),
    bolsa(11, 'Viagem', 'De Viagem', 'Item_Duffelbag', 18, 65, 'sessenta'),
    bolsa(12, 'Grande', 'Grande de Trilha', 'Item_BigHiking_Blue', 22, 80, 'oitenta'),
    bolsa(13, 'Militar', 'Militar', 'Item_AliceBag', 28, 85, 'oitenta'),
    bolsa(14, 'Armação', 'Com Armação', 'Item_Framepack_Large', 35, 75, 'setenta'),
  ] },
  // moc-cheia
  { id: 'cheia', ic: 'Item_Framepack_Large', titulo: 'CHEIA, PESA EM VOCÊ', cor: 'R', linhas: [
    barra(15, 'armação', 'Grande com Armação', 9.95, 10, { cor: 'R', ic: 'Item_Framepack_Large' }),
    barra(15, 'Militar', 'Militar', 4.8, 10, { cor: 'V', ic: 'Item_AliceBag' }),
    barra(15, 'quatro', 'Grande de Trilha', 4.85, 10, { cor: 'V', ic: 'Item_BigHiking_Blue' }),
  ] },
  // moc-organizado, moc-cheia
  { id: 'organizado', ic: 'trait_organized', titulo: 'TRAÇO ORGANIZADO', cor: 'V', linhas: [
    L(16, 'trinta', 'par', { lab: 'Toda bolsa cabe', de: '100%', para: '130%' }),
    L(17, 'pula', 'par', { lab: 'Mochila Militar', de: '28', para: '36' }),
    nota(17, 'trinta', 'Militar cheia com 36 pesa 6'),
  ] },
  // moc-tabela
  { id: 'alivio', ic: 'Item_AliceBag', titulo: 'COMPARE O ALÍVIO', cor: 'V', linhas: [
    barra(18, 'maior', 'Militar', 85, 100, { suf: '%', cor: 'V', ic: 'Item_AliceBag' }),
    barra(18, 'melhor', 'Grande de Trilha', 80, 100, { suf: '%', ic: 'Item_BigHiking_Blue' }),
    barra(18, 'Compare', 'Com Armação (a maior)', 75, 100, { suf: '%', cor: 'A', ic: 'Item_Framepack_Large' }),
    barra(18, 'alívio', 'Pequena', 70, 100, { suf: '%', ic: 'Item_Backpack' }),
    barra(18, 'primeiro', 'De Viagem', 65, 100, { suf: '%', ic: 'Item_Duffelbag' }),
  ] },
  // moc-onde
  { id: 'onde', ic: 'Item_Map', titulo: 'ONDE ACHAR', cor: 'Az', ate: 21, linhas: [
    marca(19, 'camping', 1, 'Loja de camping', '1ª parada'),
    L(20, 'Militar', 'chips', { itens: [['Militar', 'Item_AliceBag', 'Militar'], ['Grande de Trilha', 'Item_BigHiking_Blue', 'Trilha'], ['De Viagem', 'Item_Duffelbag', 'Viagem'], ['Pequena', 'Item_Backpack', 'Pequena']] }),
    marca(21, 'armário', 2, 'Armário de escola', 'Pequena'),
  ] },
  // moc-sacola
  { id: 'semmochila', ic: 'Item_Plasticbag', titulo: 'SEM MOCHILA', cor: 'A', linhas: [
    barra(22, 'Sacola', 'Sacola Plástica: alivia', 50, 100, { suf: '%', ic: 'Item_Plasticbag', cor: 'V' }),
    marca(22, 'metade', 2, 'Cabe 8, vai na mão', undefined, { ic: 'Item_Plasticbag' }),
    barra(23, 'Lixo', 'Saco de Lixo: cabe', 20, 35, { ic: 'Item_Garbagebag' }),
    marca(23, 'mão', 0, 'Alivia 50%, ocupa a mão', undefined, { ic: 'Item_Garbagebag' }),
  ] },

  // ---------- 2 · o peso ----------
  // carga-niveis, carga-dano
  { id: 'avisos', ic: 'Status_HeavyLoad', nivel: 2, titulo: 'AVISOS DE CARGA', cor: 'A', ate: 28, linhas: [
    marca(24, 'limite', 2, 'Todo personagem tem limite'),
    barra(25, 'Carga', 'Carga Pesada', 1, 4, { val: 'nível 1', cor: 'A', ic: 'Status_HeavyLoad', nivel: 1 }),
    barra(26, 'subindo', 'Sobrecarga', 2, 4, { val: 'nível 2', cor: 'A', ic: 'Status_HeavyLoad', nivel: 2 }),
    barra(26, 'Sobrecarga', 'Sobrecarga Elevada', 3, 4, { val: 'nível 3', cor: 'R', ic: 'Status_HeavyLoad', nivel: 3 }),
    barra(26, 'Extrema', 'Sobrecarga Extrema', 4, 4, { val: 'nível 4', cor: 'R', ic: 'Status_HeavyLoad', nivel: 4 }),
    marca(27, 'vida', 0, 'Na alta, a vida cai', 'e cansa'),
    marca(28, 'Sente', 1, 'Sentar para o dano', 'longe de casa'),
  ] },
  // carga-traco
  { id: 'limite', ic: 'trait_strong', titulo: 'SEU LIMITE, POR TRAÇO', cor: 'B', ate: 30, linhas: [
    barra(29, 'Forte', 'Forte', 1.25, 1.5, { pre: '×', cor: 'V' , ic: 'trait_stout', tipo: 'bom' }),
    barra(29, 'Musculoso', 'Musculoso', 1.5, 1.5, { pre: '×', cor: 'V' , ic: 'trait_strong', tipo: 'bom' }),
    barra(30, 'Fraco', 'Fraco', 0.9, 1.5, { pre: '×', cor: 'A' , ic: 'trait_feeble', tipo: 'ruim' }),
    barra(30, 'Franzino', 'Franzino', 0.75, 1.5, { pre: '×', cor: 'R' , ic: 'trait_weak', tipo: 'ruim' }),
  ] },
  // moc-exemplo-20
  { id: 'vinte', ic: 'Item_AliceBag', titulo: 'OS MESMOS 20 DE ITENS', cor: 'V', linhas: [
    barra(31, 'Vinte', 'Soltos no inventário', 20, 20, { cor: 'R', ic: 'Item_CannedCorn' }),
    barra(31, 'inventário', 'Saco de Lixo na mão', 10, 20, { cor: 'A', ic: 'Item_Garbagebag' }),
    barra(31, 'vira', 'Grande com Armação', 6.2, 20, { ic: 'Item_Framepack_Large' }),
    barra(31, 'três', 'Grande de Trilha', 4.45, 20, { ic: 'Item_BigHiking_Blue' }),
    barra(31, 'Militar', 'Militar vestida', 3.6, 20, { cor: 'V', ic: 'Item_AliceBag' }),
  ] },
  // carga-moodle
  { id: 'rouba', ic: 'Status_Hunger', titulo: 'TIRA CAPACIDADE', cor: 'R', ate: 33, linhas: [
    barra(32, 'Fome', 'Fome forte', 2, 3, { pre: '−', val: 'até −2', cor: 'A', ic: 'Status_Hunger', nivel: 3 }),
    barra(32, 'sede', 'Sede forte', 2, 3, { val: 'até −2', cor: 'A', ic: 'Status_Thirst', nivel: 3 }),
    marca(32, 'Coma', 1, 'Coma e beba antes de sair'),
    barra(33, 'Machucado', 'Ferimento', 3, 3, { val: 'até −3', cor: 'R', ic: 'Status_InjuredMajor', nivel: 3 }),
  ] },
  // moc-extras
  { id: 'somar', ic: 'Item_ChestRig', titulo: 'DÁ PARA SOMAR', cor: 'Az', ate: 35, linhas: [
    L(34, 'somar', 'chips', { itens: [['Costas', 'Item_Backpack', 'mochila'], ['Transversal', 'Item_Satchel_Leather', 'transversal'], ['Peito', 'Item_ChestRig', 'colete'], ['Mão', 'Item_Duffelbag', 'uma'], ['Mão', 'Item_Plasticbag', 'mão']] }),
    barra(35, 'Colete', 'Colete de Carga: alivia', 85, 100, { suf: '%', cor: 'V', ic: 'Item_ChestRig' }),
    barra(35, 'pouco', 'Mas só cabe', 5, 35, { cor: 'A', ic: 'Item_ChestRig' }),
  ] },
  // moc-lentidao
  { id: 'veloc', ic: 'Status_MovementRestricted', titulo: 'BOLSA DEIXA MAIS LENTO', cor: 'A', ate: 38, linhas: [
    barra(36, 'velocidade', 'Militar vazia', 6, 10, { pre: '−', suf: '%', cor: 'A', ic: 'Item_AliceBag' }),
    barra(36, 'lento', 'Armação vazia', 4, 10, { pre: '−', suf: '%', cor: 'A', ic: 'Item_Framepack_Large' }),
    barra(37, 'cheia', 'Militar cheia', 9, 10, { pre: '−', suf: '%', cor: 'R', ic: 'Item_AliceBag' }),
    barra(37, 'cinquenta', 'Armação cheia', 6, 10, { pre: '−', suf: '%', cor: 'R', ic: 'Item_Framepack_Large' }),
    marca(38, 'voltar', 0, 'Voltar correndo cheio', 'pesa'),
    nota(38, 'encher', 'Leve só o que vai encher'),
  ] },

  // ---------- 3 · a arma ----------
  // armcc-desgaste-exemplos (nível 0)
  { id: 'dura', ic: 'Item_Crowbar', titulo: 'QUANTO A ARMA DURA', cor: 'V', ate: 43, linhas: [
    marca(39, 'arma', 2, 'Arma é peso e fôlego'),
    marca(40, 'Cabra', 1, 'Vai longe? Pé de Cabra', undefined, { ic: 'Item_Crowbar' }),
    barra(41, 'mil', 'Pé de Cabra', 1050, 1050, { cor: 'V', ic: 'Item_Crowbar' }),
    barra(42, 'cabo', 'Machado de Bombeiro', 455, 1050, { cor: 'A', ic: 'Item_Axe' }),
    barra(43, 'Katana', 'Katana', 150, 1050, { cor: 'R', ic: 'Item_Katana' }),
    nota(43, 'cento', 'Golpes médios, sem treino'),
  ] },
  // armcc-cansaco
  { id: 'folego', ic: 'Mood_Exhausted', titulo: 'FÔLEGO POR GOLPE', cor: 'A', ate: 45, linhas: [
    barra(44, 'fôlego', 'Pé de Cabra', 2, 24, { cor: 'V', ic: 'Item_Crowbar' }),
    barra(44, 'Marreta', 'Marreta', 24, 24, { cor: 'R', ic: 'Item_Sledgehamer' }),
    barra(45, 'Lenha', 'Machado para Lenha', 9, 24, { cor: 'R', ic: 'Item_WoodAxe' }),
    barra(45, 'três', 'Machado de Bombeiro', 3, 24, { cor: 'A', ic: 'Item_Axe' }),
  ] },
  // armcc-duas-maos, combate-duas-maos-dano, combate-ataque-multiplo
  { id: 'maos', ic: 'Item_Crowbar', titulo: 'DUAS MÃOS', cor: 'A', ate: 49, linhas: [
    marca(46, 'duas', 2, 'Pé de Cabra pede duas', undefined, { ic: 'Item_Crowbar' }),
    barra(47, 'ocupada', 'Dano com uma ocupada', 50, 100, { pre: '≤', suf: '%', cor: 'R', ic: 'Item_Crowbar' }),
    marca(48, 'sacola', 0, 'Sacola na mão atrapalha', 'decida antes', { ic: 'Item_Plasticbag' }),
    L(49, 'golpe', 'zumbis', { n: 1, lab: 'No Apocalipse', val: '1 golpe, 1 zumbi', cor: 'A' }),
  ] },
  // armcc-reparo
  { id: 'reparo', ic: 'Item_DuctTape', titulo: 'CONSERTO', cor: 'B', linhas: [
    marca(50, 'Cabra', 0, 'Pé de Cabra', 'sem conserto', { ic: 'Item_Crowbar' }),
    marca(50, 'aceita', 0, 'Katana', 'sem conserto', { ic: 'Item_Katana' }),
    marca(51, 'Bombeiro', 1, 'Machado de Bombeiro', 'conserta', { ic: 'Item_Axe' }),
    L(51, 'fita', 'chips', { itens: [['Fita Adesiva', 'Item_DuctTape', 'adesiva'], ['Fita Isolante', 'Item_DuctTape', 'isolante'], ['Cola', 'Item_Glue', 'cola']] }),
  ] },

  // ---------- 4 · o caminho ----------
  // zum-ouvir-passos (sem traço, Discrição 0, de sapato, na rua)
  { id: 'barulho', ic: 'Item_BootsARmy', titulo: 'BARULHO DOS PASSOS', cor: 'A', ate: 55, linhas: [
    marca(52, 'escuta', 2, 'Zumbi escuta e enxerga'),
    barra(53, 'quatorze', 'Disparada', 14, 14, { suf: ' quad.', cor: 'R' }),
    barra(54, 'onze', 'Correndo', 11, 14, { suf: ' quad.', cor: 'A' }),
    barra(54, 'sete', 'Andando', 7, 14, { suf: ' quad.' }),
    barra(54, 'quatro', 'Agachado', 4, 14, { suf: ' quad.', cor: 'V' }),
    L(55, 'metade', 'metade', {}),
    nota(55, 'metade', 'Dentro de casa: metade', { cor: 'V' }),
  ] },
  // zum-ver-agachado, zum-ver-perto, zum-ver-direcao, zum-ver-luz
  { id: 'visto', ic: 'Status_VisionImpaired', titulo: 'CHANCE DE TE VEREM', cor: 'Az', ate: 60, linhas: [
    marca(56, 'Agachado', 1, 'Agachado', 'veem menos'),
    marca(56, 'Furtividade', 1, 'Furtividade 10, agachado', '×0,4'),
    marca(57, 'menos', 0, 'A menos de 5 quad., em pé', '×3'),
    marca(58, 'costas', 1, 'Bem pelas costas', 'não vê'),
    marca(58, 'frente', 0, 'Bem de frente', '×32'),
    marca(59, 'luz', 2, 'Mais luz no seu quadrado', 'vê mais'),
    marca(60, 'escuro', 1, 'Escuro total', 'não vê'),
  ] },
  // luz-alcance, luz-desliga-na-mochila, luz-duracao, zum-ver-carro
  { id: 'lanterna', ic: 'Item_Flashlight', titulo: 'LANTERNA', cor: 'B', ate: 64, linhas: [
    barra(61, 'quinze', 'Lanterna', 15, 25, { suf: ' quad.', ic: 'Item_Flashlight' }),
    barra(61, 'Reforçada', 'Lanterna Reforçada', 25, 25, { suf: ' quad.', cor: 'V', ic: 'Item_Flashlight2' }),
    marca(62, 'Guardada', 0, 'Guardada', 'apaga', { ic: 'Item_Flashlight' }),
    marca(62, 'mão', 1, 'Na mão ou presa no corpo', 'acesa', { ic: 'Item_Flashlight' }),
    barra(63, 'vinte', 'Carga cheia (comum)', 27, 27, { val: '27 h 40', ic: 'Item_Flashlight' }),
    marca(64, 'carros', 1, 'Carro no meio tapa a visão'),
  ] },

  // ---------- 5 · o carro ----------
  // carro-trancado-chance, carro-chave-onde
  { id: 'trancado', ic: 'Item_CarKey', titulo: 'CARRO NO APOCALIPSE', cor: 'A', ate: 66, linhas: [
    marca(65, 'rápido', 1, 'Vai rápido e traz mais'),
    L(66, 'metade', 'grade', { lab: 'Nascem trancados', n: 50, pre: '~', cor: 'A' }),
  ] },
  { id: 'chave', ic: 'Item_CarKey', titulo: 'ONDE ESTÁ A CHAVE', cor: 'B', ate: 68, linhas: [
    marca(67, 'ignição', 1, 'Aberto: na ignição', undefined, { ic: 'Item_CarKey' }),
    marca(67, 'porta-luvas', 1, 'Aberto: no porta-luvas', undefined, { ic: 'Item_CarKey' }),
    marca(68, 'móvel', 2, 'Trancado: num móvel'),
    marca(68, 'zumbi', 2, 'Trancado: zumbi por perto'),
    marca(68, 'chão', 2, 'Trancado: caída no chão'),
  ] },
  // carro-alarme-chance, carro-alarme-disparo
  { id: 'alarme', ic: 'Item_CarKey', titulo: 'ALARME DO CARRO', cor: 'R', ate: 72, linhas: [
    L(69, 'oito', 'grade', { lab: 'Carros com alarme', n: 8, pre: 'até ', cor: 'R' }),
    marca(70, 'porta', 0, 'Abrir sem a chave', 'dispara'),
    marca(70, 'vidro', 0, 'Quebrar o vidro', 'dispara'),
    barra(71, 'cento', 'Alarme se ouve a', 150, 150, { suf: ' quad.', cor: 'R' }),
    marca(72, 'destrancada', 1, 'Já destrancado', 'sem alarme'),
  ] },
  // carro-chave-ligacao, carro-ligacao-tempo
  { id: 'ligacao', ic: 'Item_Screwdriver', titulo: 'LIGAÇÃO DIRETA', cor: 'Az', ate: 74, linhas: [
    barra(73, 'Elétrica', 'Elétrica', 1, 10, { pre: 'nível ' }),
    barra(73, 'Mecânica', 'Mecânica', 2, 10, { pre: 'nível ' }),
    marca(74, 'Ladrão', 1, 'Ladrão', 'dispensa os dois', { ic: 'profession_burglar2', tipo: 'bom' }),
  ] },
  // veic-gasolina-inicio, veic-gasolina-quantidade
  { id: 'tanque', ic: 'Item_CarGastank', titulo: 'COMBUSTÍVEL', cor: 'A', linhas: [
    marca(75, 'combustível', 2, 'Depois: combustível'),
    L(75, 'quarenta', 'grade', { lab: 'Carros com gasolina', n: 45, cor: 'A' }),
    barra(76, 'quarto', 'No máximo, do tanque', 25, 100, { val: '1/4', cor: 'R' }),
    marca(77, 'marcador', 2, 'Olhe o marcador antes'),
  ] },

  // ---------- 6 · a porta ----------
  // barr-forcar-porta
  { id: 'forcar', ic: 'Item_Door', titulo: 'FORÇAR A PORTA', cor: 'A', ate: 81, linhas: [
    marca(78, 'trancada', 0, 'Porta trancada', undefined, { ic: 'Item_Door' }),
    barra(79, 'zero', 'Força 0', 1, 40, { suf: '%', cor: 'R' }),
    barra(80, 'cinco', 'Força 5', 6, 40, { suf: '%', cor: 'A' }),
    barra(80, 'oito', 'Força 8 ou mais', 20, 40, { suf: '%', cor: 'V' }),
    barra(81, 'Ladrão', 'Ladrão soma', 20, 40, { pre: '+', suf: ' pontos', cor: 'V', ic: 'profession_burglar2', tipo: 'bom' }),
    nota(81, 'cima', 'Chance por tentativa'),
  ] },
  // barr-porta-barulho, zum-janela-barulho, zum-janela-vida
  { id: 'quebrar', ic: 'Item_Door', titulo: 'QUEBRAR FAZ BARULHO', cor: 'R', ate: 84, linhas: [
    barra(82, 'vinte', 'Derrubar a porta', 20, 20, { suf: ' quad.', cor: 'R' }),
    barra(83, 'dez', 'Quebrar a janela', 10, 20, { suf: ' quad.', cor: 'A' }),
    barra(84, 'simples', 'Vida do vidro simples', 50, 100, { cor: 'V' }),
    barra(84, 'duplo', 'Vida do vidro duplo', 100, 100, {}),
  ] },
  // zum-porta-sozinho, sbx-saque-nao-volta
  { id: 'entrar', ic: 'Item_Door', titulo: 'ENTRE COM CALMA', cor: 'V', ate: 90, linhas: [
    marca(85, 'volta', 1, 'Teste portas e janelas'),
    marca(86, 'Feche', 1, 'Entrou? Feche a porta'),
    L(87, 'Sozinho', 'zumbis', { n: 1, lab: '1 zumbi', val: 'não derruba a porta', cor: 'V' }),
    L(87, 'Dois', 'zumbis', { n: 2, lab: '2 ou mais', val: 'derrubam', cor: 'R' }),
    marca(88, 'volta', 2, 'Saque tirado não volta'),
    marca(89, 'Anote', 2, 'Sobrou? Anote o lugar'),
    marca(90, 'vestida', 1, 'Encha a vestida primeiro'),
  ] },

  // ---------- 7 · a luta ----------
  // combate-cansaco-dano, folego-sentado
  { id: 'cansado', ic: 'Status_DifficultyBreathing', titulo: 'DANO DO GOLPE CANSADO', cor: 'R', ate: 94, linhas: [
    barra(91, 'zumbi', 'Descansado', 100, 100, { suf: '%', cor: 'V' }),
    barra(92, 'fraco', 'Sem Fôlego', 50, 100, { suf: '%', cor: 'A', ic: 'Status_DifficultyBreathing', nivel: 2 }),
    barra(93, 'metade', 'Esforço Intenso', 20, 100, { suf: '%', cor: 'A', ic: 'Status_DifficultyBreathing', nivel: 3 }),
    barra(93, 'Exaustão', 'Exaustão', 5, 100, { suf: '%', cor: 'R', ic: 'Status_DifficultyBreathing', nivel: 4 }),
    marca(94, 'sono', 0, 'Sono corta do mesmo jeito', 'descanse', { ic: 'Mood_Sleepy', nivel: 2 }),
  ] },
  { id: 'sentar', ic: 'Status_DifficultyBreathing', titulo: 'RECUPERAR O FÔLEGO', cor: 'V', ate: 96, linhas: [
    barra(95, 'Sentado', 'Sentado', 5, 5, { pre: '×', cor: 'V' }),
    barra(95, 'pé', 'Em pé, parado', 1, 5, { pre: '×', cor: 'A' }),
    marca(96, 'distância', 0, 'Antes, ganhe distância'),
  ] },
  // combate-empurrao-derrubar, combate-pisao, combate-zumbi-caido, combate-costas-dano
  { id: 'derrubar', ic: 'Item_BootsARmy', titulo: 'DERRUBE E PISE', cor: 'V', ate: 99, linhas: [
    barra(97, 'Empurre', 'Empurrão (Força 5, leve)', 45, 100, { suf: '%', cor: 'A' }),
    barra(97, 'cambaleia', 'Em quem cambaleia', 100, 100, { suf: '%', cor: 'V' }),
    marca(98, 'Pise', 1, 'Pisão não gasta a arma'),
    barra(99, 'Bota', 'Pisão de Bota Militar', 2.5, 2.5, { pre: '×', cor: 'V', ic: 'Item_BootsARmy' }),
    barra(99, 'descalço', 'Pisão descalço', 0.5, 2.5, { pre: '×', cor: 'R' }),
  ] },
  { id: 'bonus', ic: 'Item_Crowbar', titulo: 'GOLPE QUE RENDE MAIS', cor: 'V', ate: 101, linhas: [
    barra(100, 'caído', 'Caído, mirando o chão', 5, 5, { pre: '×', val: '×5 ou mais', cor: 'V' }),
    marca(100, 'cabeça', 1, 'Acertou a cabeça', '×3 a mais'),
    barra(101, 'costas', 'Pelas costas ou de lado', 1.5, 5, { pre: '×', cor: 'V' }),
    barra(101, 'cinquenta', 'De frente', 1, 5, { pre: '×', cor: 'A' }),
  ] },
  // zum-ataque-grupo (arma nível 2), combate-critico-chance
  { id: 'grupo', ic: 'Item_DeadPerson_MaleZombie', titulo: 'ZUMBIS DE FRENTE', cor: 'R', ate: 104, linhas: [
    L(102, 'grupo', 'zumbis', { n: 1, lab: '1 zumbi', val: 'dá para lidar', cor: 'V' }),
    L(102, 'dois', 'zumbis', { n: 2, lab: '2: escapa só 6%', val: 'mordida 44%', cor: 'A' }),
    L(103, 'três', 'zumbis', { n: 3, lab: '3: escapa 0%', val: 'mordida 74%', cor: 'R' }),
    marca(104, 'parado', 0, 'Nunca lute parado'),
    marca(104, 'Recue', 1, 'Recue e separe', 'um por vez'),
    nota(104, 'vez', 'Números com arma nível 2'),
  ] },
  { id: 'critico', ic: 'Status_HeavyLoad', titulo: 'PESADO NA LUTA', cor: 'A', linhas: [
    marca(105, 'Carga', 0, 'Carga Pesada', 'menos críticos', { ic: 'Status_HeavyLoad', nivel: 1 }),
    marca(105, 'Largue', 1, 'Apertou? Largue a sacola', undefined, { ic: 'Item_Plasticbag' }),
  ] },

  // ---------- 8 · a volta ----------
  // fad-cerca-queda
  { id: 'cerca', ic: 'Status_HeavyLoad', titulo: 'CAIR NA CERCA', cor: 'R', ate: 107, linhas: [
    marca(106, 'voltar', 2, 'Pesado, cansado e com pressa'),
    barra(107, 'correndo', 'Pular correndo: soma', 10, 40, { pre: '+', suf: '%', cor: 'A' }),
    barra(107, 'Carga', 'Carga Pesada: soma', 13, 40, { pre: '+', suf: '%', cor: 'R', ic: 'Status_HeavyLoad', nivel: 1 }),
    marca(107, 'portão', 1, 'Use o portão'),
  ] },
  // veic-smallcar, veic-carnormal, veic-suv, veic-van, veic-stepvan
  { id: 'malas', ic: 'Item_CarDoorFront', titulo: 'PORTA-MALAS', cor: 'V', ate: 112, linhas: [
    marca(108, 'porta-malas', 2, 'Sua maior mochila'),
    barra(109, 'Dart', 'Chevalier Dart', 40, 160, {}),
    barra(109, 'Nyala', 'Chevalier Nyala', 55, 160, {}),
    barra(110, 'oitenta', 'Franklin All-Terrain', 85, 160, { cor: 'A' }),
    barra(111, 'Valuline', 'Franklin Valuline', 130, 160, { cor: 'V' }),
    barra(111, 'Step', 'Chevalier Step Van', 160, 160, { cor: 'V' }),
    marca(112, 'ronca', 0, 'Motor: van 100 · Dart 55', 'mais barulho'),
  ] },
  // acao-bomba-rende, ferr-galao-de-gasolina, acao-abastecer
  { id: 'gas', ic: 'Item_CarGastank', titulo: 'GASOLINA', cor: 'A', ate: 115, linhas: [
    barra(113, 'bomba', 'Direto da bomba', 25, 25, { pre: '+', suf: '%', cor: 'V' }),
    marca(114, 'Galão', 0, 'No galão', 'sem bônus', { ic: 'Item_JerrycanMilitary' }),
    barra(114, 'vinte', 'O galão leva', 20, 20, { suf: ' L', ic: 'Item_JerrycanMilitary' }),
    marca(115, 'outro', 2, 'Tira de outro carro'),
    marca(115, 'dobro', 0, 'Demora contra despejar', '2×'),
  ] },
  { id: 'chegada', ic: 'Item_Door', titulo: 'A CHEGADA', cor: 'V', ate: 118, linhas: [
    marca(116, 'correndo', 0, 'Nada de entrar correndo'),
    marca(116, 'trás', 1, 'Olhe para trás antes'),
    marca(117, 'longe', 1, 'Veio alguém? Longe de casa'),
    marca(118, 'descarregue', 1, 'Descarregue'),
    marca(118, 'coma', 1, 'Coma, beba e descanse'),
  ] },

  // ---------- 9 · fechamento ----------
  { id: 'conferencia', ic: 'Item_Map', titulo: 'ANTES DO PORTÃO', cor: 'V', linhas: [
    marca(119, 'mochila', 1, 'Mochila vestida', undefined, { ic: 'Item_AliceBag' }),
    marca(119, 'arma', 1, 'Arma na mão', undefined, { ic: 'Item_Crowbar' }),
    marca(119, 'lanterna', 1, 'Lanterna carregada', undefined, { ic: 'Item_Flashlight' }),
    marca(119, 'comida', 1, 'Comida e água', undefined, { ic: 'Item_WaterBottle_Full' }),
  ] },
  { id: 'proximo', ic: 'Item_Map', titulo: 'PRÓXIMO VÍDEO', cor: 'Az', linhas: [
    marca(121, 'camiseta', 2, 'Da camiseta à armadura'),
    marca(121, 'mordidas', 1, 'Como se proteger de mordidas'),
  ] },
];
