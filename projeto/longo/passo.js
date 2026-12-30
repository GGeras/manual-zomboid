// longo/passo.js (kit) — quanto cada clipe de andar avança por quadro (m), medido no boneco do vídeo. O quadro do clipe é contado pela DISTÂNCIA
// percorrida: o pé para no chão, ninguém anda no lugar e ninguém desliza (29/12, Klistro: "animação de andar e continuar no mesmo lugar").
export const PASSO = { s_walk: .0625, s_walksneak: .068, s_run: .085, s_walkbwdaimbat: .0545, z_walk: .045, s_walk_bag: .06, s_walkaimbat: .053, s_walkslow: .051 };
export const andante = clip => /walk|run/.test(clip || '');
export const quadroDe = (clip, dist) => dist / (PASSO[clip] || .0625);
export const PE_NO_CHAO = 10;   // o pé toca o chão a cada 10 quadros (ciclo de 20)
// arranca e freia em r segundos (sem salto de velocidade): fração do caminho no instante t
export const perfil = (t, dur, r = .25) => { r = Math.min(r, dur / 2.5); if (t <= 0) return 0; if (t >= dur) return 1; const v = 1 / (dur - r);
  return t < r ? v * t * t / (2 * r) : t > dur - r ? 1 - v * (dur - t) ** 2 / (2 * r) : v * (t - r / 2); };
// quadro em que o golpe encosta, por clipe (medido): contato = em + q / (30 × vel)
export const CONTATO_GOLPE = { s_attackbat: [11, 'taco'], s_attackfloorbat: [13, 'chao'], s_attackfloorstamp_bat: [18, 'pisao'], s_shove: [9, 'empurrao'], s_attack2h: [24, 'taco'], s_attack1h: [9, 'taco'], z_bite: [14, 'mordida'] };
