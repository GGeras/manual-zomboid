// moodle.js — moodle do HUD como o jogo desenha (B42, zombie/ui/MoodlesUI.render; conferido no projectzomboid.jar com ferramentas/dados_jogo/jar.py):
// • fundo = Color.lerpABGR(Color.gray, cor, nível / 4): Color.gray = (0,5; 0,5; 0,5); cor = Core.goodHighlitedColor (0, 1, 0) nos bons e
//   Core.badHighlitedColor (1, 0, 0) nos ruins (padrão das opções). Nível 1 a 4.
// • ao entrar ou mudar de nível o ícone balança na horizontal: OscillatorScalar 15,6 px × nível de oscilação (começa em 1 e cai ×0,96 por quadro),
//   seno com OscillatorRate 0,8 por quadro (≈30 fps). Fica a 10 px da borda direita (DistFromRightEdge) e 10 px entre um e outro (DefaultMoodleDistY).
// Arte: assets/moodles (fundo _Moodles_BGsolid, borda _Moodles_BGoutline, ícones Mood_*/Status_* do jogo).
export function moodleCor(bom, nivel = 1) {
  const t = Math.max(0, Math.min(4, nivel)) / 4, c = bom ? [0, 1, 0] : [1, 0, 0];
  return '#' + c.map(v => Math.round((.5 + (v - .5) * t) * 255).toString(16).padStart(2, '0')).join('');
}
export const moodleBalanco = a => a < 0 ? 0 : Math.sin(a * .8) * 15.6 * Math.pow(.96, a);   // a = quadros desde que entrou/mudou de nível
export function moodleHTML(icone, bom = false, nivel = 1) {
  const m = 'url(./assets/moodles/_Moodles_BGsolid.png) center/100% 100%';
  return `<i style="position:absolute;inset:0;background:${moodleCor(bom, nivel)};-webkit-mask:${m};mask:${m}"></i>`
    + `<img src="./assets/moodles/_Moodles_BGoutline.png" style="position:absolute;inset:0;width:100%;height:100%">`
    + `<img src="./assets/moodles/${icone}.png" style="position:absolute;inset:0;width:100%;height:100%">`;
}
