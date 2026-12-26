// CONFIGURAÇÃO DA LIVE — é o único arquivo que se edita no dia a dia. Senhas ficam em config.local.js (fora do git).
window.LIVE = {
  estilo: 'misto',                        // 'misto' (Manual + HUD) | 'manual' | 'hud' | 'barricada' (o painel também troca)
  canal: 'Manual Zomboid',
  plataforma: 'twitch',                   // onde o bot responde antes da 1ª mensagem do chat: 'twitch' | 'youtube'
  twitch: 'twitch.tv/klistrowtgeras',
  site: 'manualzomboid.site',
  discord: 'discord.gg/gxsn9SYPFu',
  instagram: '@manualzomboid', tiktok: '@manualzomboid',
  objetivo: 'Chegar vivo ao fim da live',  // muda no painel ou com !objetivo
  esperaMin: 10,                           // cronômetro da tela Em breve
  trocaAoZerar: false,                     // true: ao zerar, vai sozinho para a cena Jogo
  voltaMin: 5,                             // cronômetro da tela Já volto

  // Quem pode: 'todos' ou 'mod' (moderador e dono). espera = segundos entre respostas do mesmo comando.
  // {chaves} são trocadas na hora: {dia} {mortes} {objetivo} {site} {discord} {twitch} {instagram} {tiktok} {tempo} {dica} {lista} {nome}
  comandos: [
    { nomes: ['comandos', 'ajuda'], resposta: 'Comandos: {lista}', espera: 30 },
    { nomes: ['dica'], resposta: 'Dica do manual: {dica}', espera: 15 },
    { nomes: ['dia', 'dias'], resposta: 'Estamos no dia {dia} desta vida. Objetivo: {objetivo}', espera: 20 },
    { nomes: ['mortes'], resposta: 'Mortes até agora: {mortes}', espera: 20 },
    { nomes: ['tempo'], resposta: 'No ar há {tempo}', espera: 30 },
    { nomes: ['discord'], resposta: 'Discord: https://{discord}', espera: 20 },
    { nomes: ['site'], resposta: 'Tierlists, guias e comunidade: https://{site}', espera: 20 },
    { nomes: ['redes'], resposta: 'Instagram e TikTok: {instagram}', espera: 20 },
    { nomes: ['humor'], acao: 'humor', uso: '!humor medo | tedio | sono | estresse | fome | cheio' },
    { nomes: ['clipe'], acao: 'clipe', espera: 60, resposta: 'Marcado, {nome}. Vai para a pilha dos Shorts.' },

    { nomes: ['morreu'], acao: 'morreu', quem: 'mod' },
    { nomes: ['setdia'], acao: 'dia', quem: 'mod' },
    { nomes: ['objetivo'], acao: 'objetivo', quem: 'mod' },
    { nomes: ['cena'], acao: 'cena', quem: 'mod', uso: '!cena jogo | semcam | conversa | volto | fim' },
    { nomes: ['cronometro'], acao: 'cronometro', quem: 'mod', uso: '!cronometro 10' },
    { nomes: ['enquete'], acao: 'enquete', quem: 'mod', uso: '!enquete Pergunta | opção 1 | opção 2' },
    { nomes: ['fimenquete'], acao: 'fimenquete', quem: 'mod' },
  ],

  // Avisos no chat, em rodízio. Só saem se o chat andou, para o bot não falar sozinho.
  avisos: { cadaMin: 12, minMensagens: 6, textos: [
    'Quer uma dica do jogo? Digite !dica',
    'Grupo para jogar junto e tirar dúvida: https://{discord}',
    'Viu um momento bom? Digite !clipe e ele vira Short',
    'Como está o chat? !humor medo, !humor tedio, !humor sono',
  ] },

  // Moodles do jogo que o chat vota com !humor (nomes oficiais: info-validada/nomes-ptbr.md)
  humores: {
    medo: ['Mood_Panicked', ['Nervosismo', 'Em Alerta', 'Medo', 'Terror']],
    tedio: ['Mood_Bored', ['Um Pouco de Tédio', 'Tédio', 'Tédio Intenso', 'Tédio Extremo']],
    sono: ['Mood_Sleepy', ['Sonolência', 'Cansaço', 'Cansaço Intenso', 'Cansaço Absurdo']],
    estresse: ['Mood_Stressed', ['Tensão', 'Agitação', 'Estresse', 'À Beira do Colapso']],
    fome: ['Status_Hunger', ['Fome Leve', 'Fome', 'Fome Intensa', 'Morrendo de Fome']],
    cheio: ['Mood_Happy', ['Saciado', 'Bem Alimentado', 'Empanturrado', 'Cheio até Estourar']],
  },

  // Dicas: [id do fato em info-validada/, texto]. Fato novo só entra com id validado (teste.mjs confere).
  dicas: [
    ['barr-visao', 'Três tábuas do mesmo lado já tapam a vista da janela. Barras de metal deixam ver.'],
    ['barr-luz', 'À noite, feche a cortina antes de acender a luz: zumbi vem se te vê pela janela.'],
    ['barr-saida', 'Corda de Lençol pede martelo, prego e janela sem barricada. Vai uma por andar.'],
    ['col-andar', 'Procurando item no mato? Ande, mas não em círculos.'],
    ['fad-pisao', 'Pisar em zumbi caído cansa menos que dar outro golpe.'],
    ['fad-analgesico', 'Analgésico tira a dor, mas a distensão continua lá.'],
    ['cons-podre', 'Vegetal podre não entra na conserva.'],
    ['comp-tempo', 'No modo Apocalipse, o composto leva 2 semanas para ficar pronto.'],
    ['agr-sem-nov-dez', 'Nenhuma planta tem plantio em novembro ou dezembro.'],
    ['agr-mes-tomate', 'Tomate se planta de abril a junho.'],
    ['arm-recolocar', 'A armadilha pegou o bicho? A isca some. Coloque outra.'],
    ['ani-ovo', 'Galinha bota ovo sem galo, mas só o ovo fecundado choca.'],
    ['ani-galinheiro-20', 'Um galinheiro abriga 20 animais.'],
    ['fogo-fogueira', 'Na Build 42, a fogueira se faz com 3 Pedras, pelo Menu de Construção.'],
    ['cozinha-fogo-sem-luz', 'Acabou a energia? Fogueira, lareira e churrasqueira cozinham.'],
    ['cad-cova', 'Cada cova recebe 5 cadáveres.'],
  ],
};
// Lugares do jogo e da câmera em cada estilo × cena: [x, y, largura, altura]. A moldura e o OBS leem daqui, então nunca desencontram.
window.GEO = {
  misto:     { jogo: { jogo: [0, 0, 1920, 1080], cam: [42, 764, 400, 225] }, semcam: { jogo: [0, 0, 1920, 1080] }, conversa: { cam: [104, 150, 1120, 680] } },
  hud:       { jogo: { jogo: [0, 0, 1920, 1080], cam: [28, 800, 448, 252] }, semcam: { jogo: [0, 0, 1920, 1080] }, conversa: { cam: [72, 170, 1240, 698] },
               vertical: { cam: [40, 282, 1000, 500], jogo: [0, 798, 1080, 870] } },   // HUD 9:16: jogo na largura toda; o rodapé fica para o chat do app
  manual:    { jogo: { jogo: [24, 24, 1472, 828], cam: [1550, 74, 316, 237] }, semcam: { jogo: [24, 24, 1472, 828] }, conversa: { cam: [104, 150, 1120, 720] } },
  barricada: { jogo: { jogo: [336, 0, 1584, 891], cam: [48, 128, 240, 312] }, semcam: { jogo: [336, 0, 1584, 891] }, conversa: { cam: [150, 170, 1060, 640] } },
  vertical:  { cam: [40, 270, 1000, 562], jogo: [40, 868, 1000, 660] },
};
window.CENAS = [['embreve', '1 Em breve'], ['jogo', '2 Jogo'], ['semcam', '3 Jogo sem câmera'], ['conversa', '4 Conversa'], ['volto', '5 Já volto'], ['fim', '6 Fim']];
