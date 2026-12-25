// luz.js — FONTES DE LUZ dos elementos (fogueira, fogo, lareira, lanterna, lampião, vela, isqueiro). Revisão 10/12: entram no mapa de luz
// dinâmico (luzmapa.js), que ilumina chão, paredes, sprites e modelos e respeita as paredes; separadas da luz do ambiente.
// Números do jogo (B42; conferidos no projectzomboid.jar e nos scripts com ferramentas/dados_jogo):
// • item aceso (IsoGameCharacter$TorchInfo.set): cor (1; 0,8235; 0,7059); alcance = LightDistance; força = LightStrength;
//   cone = TorchCone, abertura = TorchDot (cosseno do meio-ângulo). Tabela em assets/luzes.js (gerada de scripts/generated/items).
// • fogo e fogueira (IsoFire.update): cor (0,61; 0,175; 0); raio 5 (fogo que se espalha) ou o da fogueira
//   (SCampfireGlobalObject.fireRadius: 2 a 18 conforme o combustível, até 6 h; ao ar livre no máximo 10).
// • lareira e fogão a lenha (IsoFireplace.updateLightSource): cor IsoObject.fireColor (0,51; 0,27; 0,18); raio Lerp(1, 8, combustível/60 min).
// Uso: const L = luz('Base.HandTorch'); a cada quadro: L.set(f, x, z, k, ang) e depois LM.update(f).
//      k = 0..1 (acender/apagar: k 0 tira a luz); ang = para onde a lanterna aponta (radianos no chão, 0 = +z; o ry do personagem).
import { LUZ_ITEM } from './assets/luzes.js';
import { mapaAtivo } from './luzmapa.js';
const COR_ITEM = [1, .8235, .7059], COR_FOGO = [.61, .175, 0], COR_LAREIRA = [.51, .27, .18];
const GANHO = 2.2;   // quanto a força 1 do jogo clareia o ladrilho no centro (aproximação; o jogo calcula em C++)
export const raioFogueira = (minutos = 360, fora = true) => Math.max(2, (fora ? 10 : 18) * Math.min(minutos, 360) / 360);
export const raioLareira = (minutos = 60) => Math.round(1 + 7 * Math.min(minutos, 60) / 60);
// tipo: 'fogueira' | 'fogo' | 'lareira' | id do item ('Base.HandTorch', 'Base.CandleLit', 'Base.Lantern_Propane', 'Base.Lighter'...)
// o: { raio, minutos, fora, forca, mapa (padrão: o mapa de luz ativo) }
export function luz(tipo, o = {}) {
  const s = { tipo, x: 0, z: 0, k: 0, ang: 0, cone: 0, fogo: false, forca: o.forca ?? 1 };
  if (tipo === 'fogueira') Object.assign(s, { cor: COR_FOGO, raio: o.raio ?? raioFogueira(o.minutos, o.fora ?? true), fogo: true });
  else if (tipo === 'fogo') Object.assign(s, { cor: COR_FOGO, raio: o.raio ?? 5, fogo: true });
  else if (tipo === 'lareira') Object.assign(s, { cor: COR_LAREIRA, raio: o.raio ?? raioLareira(o.minutos), fogo: true });
  else { const it = LUZ_ITEM[tipo]; if (!it) throw new Error('luz: item sem luz no jogo: ' + tipo);
    Object.assign(s, { cor: COR_ITEM, raio: o.raio ?? it.dist, cone: it.cone ? it.dot : 0 }); s.forca *= it.forca; }
  s.brilho = Math.min(1, s.forca) * GANHO;
  if (/Lantern|Candle/.test(tipo)) { s.brilho = /Candle/.test(tipo) ? .8 : 1.25; s.curva = /Candle/.test(tipo) ? 1.5 : 2.4; }   // @luz:lampiao,vela (10/12, Jose: forte demais; queda mais redonda)
  // 19/12 (Bruno, EP58 39 s: lanterna "como o lampião"): o episódio pode dar à fonte a cor e a queda de outra (o: cor, brilho, curva, abertura = cosseno do cone, 0 = sem cone)
  if (o.cor) s.cor = o.cor; if (o.brilho) s.brilho = o.brilho; if (o.curva) s.curva = o.curva; if (o.abertura != null) s.cone = o.abertura;
  let M = o.mapa || null;
  s.set = (f, x, z, k = 1, ang = 0) => { M = M || mapaAtivo(); if (M && !M.fontes.has(s)) M.add(s);
    const tr = s.fogo ? .9 + .06 * Math.sin(f * .9) + .04 * Math.sin(f * 2.3 + 1.7) : 1;   // fogo tremula de leve; luz de item não
    Object.assign(s, { x, z, k: k * tr, ang }); return s; };
  s.raioAgora = r => { s.raio = r; return s; };   // fogueira perdendo lenha: L.raioAgora(raioFogueira(min))
  return s;
}
