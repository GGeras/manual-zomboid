// luz.js — LUZ QUE SAI DOS ELEMENTOS (fogueira, lareira, lanterna, lampião, vela, isqueiro), separada da luz do ambiente (light()/tileLuz,
// que é de cada vídeo). Revisão 09/12. Números do jogo (B42; conferidos no projectzomboid.jar e nos scripts com ferramentas/dados_jogo):
// • item aceso na mão (IsoGameCharacter$TorchInfo.set): cor (1; 0,8235; 0,7059); alcance = LightDistance do item; força = LightStrength;
//   cone = TorchCone, abertura = TorchDot (cosseno do meio-ângulo). Tabela em assets/luzes.js (gerada de scripts/generated/items).
// • fogo e fogueira (IsoFire.update): cor (0,61; 0,175; 0); raio 5 (fogo que se espalha) ou o da fogueira
//   (SCampfireGlobalObject.fireRadius: 2 a 18 conforme o combustível, até 6 h; ao ar livre no máximo 10).
// • lareira e fogão a lenha (IsoFireplace.updateLightSource): cor IsoObject.fireColor (0,51; 0,27; 0,18); raio Lerp(1, 8, combustível/60 min).
// Como aparece: o chão clareia por multiplicação (3 camadas de destino × (1 + luz)) (o ladrilho fica mais claro na cor da luz, como no jogo), caindo até zero no raio;
// e uma PointLight igual ilumina os modelos 3D (personagem, objetos). Fogo tremula; luz de item não.
import { THREE, scene } from './engine.js';
import { LUZ_ITEM } from './assets/luzes.js';
const COR_ITEM = [1, .8235, .7059], COR_FOGO = [.61, .175, 0], COR_LAREIRA = [.51, .27, .18];
export const raioFogueira = (minutos = 360, fora = true) => Math.max(2, (fora ? 10 : 18) * Math.min(minutos, 360) / 360);
export const raioLareira = (minutos = 60) => Math.round(1 + 7 * Math.min(minutos, 60) / 60);
// tipo: 'fogueira' | 'fogo' | 'lareira' | id do item do jogo ('Base.HandTorch', 'Base.CandleLit', 'Base.Lantern_Propane'...)
// o: { raio, minutos, fora, forca } ; devolve { g, set(f, x, z, k = 1, ang = 0) } (ang = para onde a lanterna aponta, radianos no chão; 0 = +z)
export function luz(tipo, o = {}) {
  let cor, raio, forca = o.forca ?? 1, cone = 0, fogo = false;
  if (tipo === 'fogueira') { cor = COR_FOGO; raio = o.raio ?? raioFogueira(o.minutos, o.fora ?? true); fogo = true; }
  else if (tipo === 'fogo') { cor = COR_FOGO; raio = o.raio ?? 5; fogo = true; }
  else if (tipo === 'lareira') { cor = COR_LAREIRA; raio = o.raio ?? raioLareira(o.minutos); fogo = true; }
  else { const it = LUZ_ITEM[tipo]; if (!it) throw new Error('luz: item sem luz no jogo: ' + tipo); cor = COR_ITEM; raio = o.raio ?? it.dist; forca *= it.forca; cone = it.cone ? it.dot : 0; }
  const n = Math.ceil(raio) * 2 + 2, seg = n * 4, geo = new THREE.PlaneGeometry(n, n, seg, seg).rotateX(-Math.PI / 2), P = geo.attributes.position, col = new Float32Array(P.count * 3);
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.DstColorFactor, blendDst: THREE.OneFactor });   // destino × (1 + luz)
  const chao = new THREE.Group(); for (let c = 0; c < 3; c++) { const q = new THREE.Mesh(geo, m); q.position.y = .06 + c * .002; q.renderOrder = 2 + c; chao.add(q); }   // 3 camadas: até 8× (a noite do jogo vai do quase preto à cor cheia do ladrilho)
  const pl = new THREE.PointLight(new THREE.Color(...cor), 0, raio, 1.2); pl.position.y = 1.2;
  const g = new THREE.Group(); g.add(chao, pl); scene.add(g); let ang0 = null;
  const pinta = (ang, k) => { const dx = Math.sin(ang), dz = Math.cos(ang);
    for (let v = 0; v < P.count; v++) { const x = P.getX(v), z = P.getZ(v), d = Math.hypot(x, z); let a = Math.max(0, 1 - d / raio);
      if (cone && d > .35) { const c = (x * dx + z * dz) / d; a *= Math.min(1, Math.max(0, (c - cone) / .08)); }   // borda do cone suave em ~0,08 de cosseno
      a = a * a * (3 - 2 * a) * Math.min(1, forca) * k; col[v * 3] = cor[0] * a; col[v * 3 + 1] = cor[1] * a; col[v * 3 + 2] = cor[2] * a; }
    geo.attributes.color.needsUpdate = true; };
  return { g, raio, set(f, x, z, k = 1, ang = 0) { g.visible = k > .01; if (!g.visible) return;
      const tr = fogo ? .88 + .07 * Math.sin(f * .9) + .05 * Math.sin(f * 2.3 + 1.7) : 1;   // fogo tremula
      g.position.set(x, 0, z); pinta(ang, k * tr); ang0 = ang; pl.intensity = 3 * forca * k * tr; if (cone) pl.position.set(Math.sin(ang) * 1.2, 1.2, Math.cos(ang) * 1.2); } };
}
