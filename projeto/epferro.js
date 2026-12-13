// CURTA "Ferro-velho" (13/12) — só o MUNDO (skill cinema-3d): o mapa da Sandbox (assets/sandbox/ferroVelhoCurta.cena.json, montarSandbox
// = o mesmo do vídeo), o mecânico (PZ.PERSONAGENS.mecanico via EP.visual) e os zumbis do jogo numa linha do tempo contínua.
// Câmeras e tempos: epferro.plano.json. A virada: os vultos parados entre as carcaças acordam com a buzina e fecham o cerco.
// Clipes do jogo: s_makinglow, s_idle, s_wipe, s_hitreact, s_idlebat; z_idle, z_walk, z_walk2.
import { THREE, PZ, pose, S, Z, U, livre, camP, scene, hemi, sun, light } from './engine.js';
import { run } from './ep3d.js';
import { criarCameras, takesDoPlano } from './cinema/cameras.js';
import { fpCamera } from './tiles.js';
import { montarSandbox } from './cena.js';
const { clamp } = U;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const ler = url => fetch(url).then(r => r.json());

// ---------- lugar: o mapa da Sandbox sem as pessoas (ele e os zumbis andam aqui, pelo código) ----------
const PALCO = [...scene.children];
PALCO.forEach(c => { if (!c.isLight) c.visible = false; });   // palco padrão do engine (rua, casas) fora
const catalogo = Object.fromEntries((await ler('./catalogo/catalogo.json')).itens.map(i => [i.id, i]));
const CENA = await ler('./assets/sandbox/ferroVelhoCurta.cena.json');
CENA.objetos = CENA.objetos.filter(o => !/^(personagem|zumbi)\./.test(o.item)); delete CENA.clima;
const X0 = 500, Z0 = 500, MAPA = await montarSandbox(CENA, catalogo, { x: X0, z: Z0 });
const W = (i, j) => ({ x: X0 + .5 + i, z: Z0 + .5 + j });   // ladrilho da Sandbox → mundo (o mesmo do cena.js)
// pisos e sprites do mapa são MeshBasic (sem luz): tingidos com a luz do fim de tarde; o clima 'calor' da Sandbox (filtro claro na tela) fica fora, o look dia-quente faz o calor
MAPA.C.G.traverse(o => { const m = o.material; if (m && m.isMeshBasicMaterial && !m.userData.tarde) { m.color.set('#8c7461'); m.userData.tarde = true; } });
let CARRO = null; MAPA.C.G.traverse(o => { if (o.userData && o.userData.kind === 'carnormalsmash_front' && Math.abs(o.position.z - 12.5) < .2) CARRO = o; });

// ---------- luz: fim de tarde quente (look dia-quente) ----------
// o frame() do engine chama light('day') a cada quadro: a luz do fim de tarde é reaplicada no mundo(f)
const tarde = () => { scene.background.set('#5a3e2e'); scene.fog.color.set('#5a3e2e'); scene.fog.near = 20; scene.fog.far = 64;
  hemi.color.set('#e8c4a2'); hemi.groundColor.set('#3a2c20'); hemi.intensity = .55; sun.color.set('#ffa868'); sun.intensity = 1.25; };

// ---------- quem é quem ----------
const P0 = W(20.2, 12.9);                     // ele: ajoelhado na bateria, ao lado do carro (o carro fica à direita dele)
const RY0 = 0;                                 // de frente para a bateria e, ao fundo, as carcaças (+z)
const PE = PZ.attach(S, 'Bip01_Prop1', PZ.propMesh('w_crowbar', 'w_crowbar')); PE.visible = false;   // pé de cabra do jogo na mão
// zumbis: 3 vultos entre as carcaças queimadas (vão andar até ele) + 2 na estrada, do outro lado da cerca
const ZI = [2, 7, 1, 0, 4];
const ROTAS = [
  { de: [26, 22], por: [[26, 17.6]], ate: [20.6, 14.9], acorda: 20, ry: Math.PI },
  { de: [29, 22], por: [[29, 17.6], [25.5, 17.2]], ate: [19.0, 14.6], acorda: 32, ry: -2.6 },
  { de: [32, 22], por: [[32, 17.6], [26.5, 17.6]], ate: [21.6, 16.2], acorda: 46, ry: 2.8 },
  { de: [25.5, 3.2], por: [], ate: [20.5, 4.4], acorda: -1e9, vel: .3, ry: -1.4 },
  { de: [33.4, 2.6], por: [], ate: [24.5, 4.0], acorda: -1e9, vel: .32, ry: -1.4 },
];
const ZPASSO = .0406, ZVEL = .85 / 30;   // passo medido do z_walk (m por quadro do clipe); 0,85 m/s

// ---------- linha do tempo (quadros a 30 fps; cortes de window.__CUTS) ----------
let TL = null;
const linha = () => { if (TL) return TL; const c = window.__CUTS;
  TL = { up: c[3] + 6, wipe: c[3] + 30, buzina: c[4] + 24, bat: c[6] - 8 }; TL.hit = TL.buzina + 3; TL.vira = TL.buzina + 12; return TL; };
const TRECHOS = () => { const t = linha(); return [
  [0, 0, f => ['s_makinglow', f, true]],
  [t.up, 16, f => ['s_idle', f - t.up, true]],
  [t.wipe, 10, f => ['s_wipe', f - t.wipe, false]],
  [t.wipe + 70, 12, f => ['s_idle', f - t.wipe, true]],
  [t.hit, 5, f => ['s_hitreact', f - t.hit, false]],
  [t.hit + 30, 12, f => ['s_idle', f - t.hit, true, null, ['s_breath', (f - t.hit) * .8, true, .5]]],
  [t.bat, 10, f => ['s_idlebat', f - t.bat, true]]]; };
const clipS = f => { const L = TRECHOS(); let k = 0; L.forEach((s, i) => { if (f >= s[0]) k = i; });
  const c = L[k][2](f), b = L[k][1]; if (k > 0 && f - L[k][0] < b) { const p = L[k - 1][2](f); c[4] = [p[0], p[1], p[2], 1 - sm((f - L[k][0]) / b)]; } return c; };
// depois da buzina ele gira para as carcaças (de onde vem o barulho dos zumbis)
const ryS = f => { const t = linha(); return RY0 + (.62 - RY0) * sm((f - t.vira) / 34); };

// trajetória de cada zumbi: parado (z_idle) até acordar; depois anda pela rota até o ponto final (pé plantado: passo = distância ÷ passo do clipe)
let ZTRAJ = null;
const trajetos = () => { if (ZTRAJ) return ZTRAJ; const N = Math.round(window.__DUR * 30) + 2, t = linha();
  ZTRAJ = ROTAS.map((r, k) => { const pts = [r.de, ...r.por, r.ate].map(([i, j]) => W(i, j)); const v = (r.vel ? r.vel / 30 : ZVEL);
    const out = []; let seg = 0, x = pts[0].x, z = pts[0].z, ry = r.ry, dist = 0; const t0 = t.buzina + r.acorda;
    for (let f = 0; f < N; f++) { let anda = f >= t0 && seg < pts.length - 1;
      if (anda) { let passo = v * sm((f - t0) / 12) + 1e-6;
        while (passo > 0 && seg < pts.length - 1) { const a = pts[seg + 1], dx = a.x - x, dz = a.z - z, d = Math.hypot(dx, dz);
          if (d <= passo) { x = a.x; z = a.z; passo -= d; dist += d; seg++; } else { x += dx / d * passo; z += dz / d * passo; dist += passo; passo = 0;
            const alvo = Math.atan2(dx, dz), dr = ((alvo - ry + Math.PI * 3) % (Math.PI * 2)) - Math.PI; ry += dr * .12; } } }
      else if (seg >= pts.length - 1 && f > t0) { const p = P0, alvo = Math.atan2(p.x - x, p.z - z), dr = ((alvo - ry + Math.PI * 3) % (Math.PI * 2)) - Math.PI; ry += dr * .08; }
      out.push({ x, z, ry, anda: f >= t0 && seg < pts.length - 1, fase: dist / ZPASSO + k * 7, idle: f - Math.max(0, t0) }); }
    return out; });
  return ZTRAJ; };
const naTraj = (tr, f) => { const i = clamp(f, 0, tr.length - 1), a = tr[Math.floor(i)], b = tr[Math.ceil(i)], u = i - Math.floor(i); if (!u) return a;
  const dr = ((b.ry - a.ry + Math.PI * 3) % (Math.PI * 2)) - Math.PI; return { ...a, x: a.x + (b.x - a.x) * u, z: a.z + (b.z - a.z) * u, ry: a.ry + dr * u, fase: a.fase + (b.fase - a.fase) * u }; };
window.__distZ = () => trajetos().map(tr => { const q = tr[tr.length - 1]; return Math.hypot(q.x - P0.x, q.z - P0.z).toFixed(2); });   // conferência

// buzina presa: os faróis piscam junto (luzes do jogo no veículo, userData.lm)
const farol = f => { const t = linha(), l = f - t.buzina; if (!CARRO) return; CARRO.userData.lm.emissiveIntensity = l >= 0 && l < 330 ? (Math.floor(l / 7) % 2 ? .25 : 1) : 0; };

// ---------- o mundo no quadro f (igual em todos os planos) ----------
let RY = RY0;
const semCabeca = v => { S.pz.bones.Bip01_Head.scale.setScalar(v ? .001 : 1); PZ.sync(S); };
const mundo = f => { const t = linha(); MAPA.atualizar(f); tarde();
  RY = ryS(f); S.g.visible = true; pose(S, { x: P0.x, z: P0.z, ry: RY, clip: clipS(f) }); 
  if (S.bat) S.bat.visible = false; if (S.hammer) S.hammer.visible = false; PE.visible = f >= t.bat; PZ.apoiar(S, 0); semCabeca(false);
  trajetos().forEach((tr, k) => { const q = naTraj(tr, f), z = Z[ZI[k]]; z.g.visible = true;
    pose(z, { x: q.x, z: q.z, ry: q.ry, clip: q.anda ? [k % 2 ? 'z_walk2' : 'z_walk', q.fase, true] : ['z_idle', f * .7 + k * 23, true] }); PZ.apoiar(z, 0); });
  Z.forEach((z, i) => { if (!ZI.includes(i)) z.g.visible = false; });
  farol(f);
  sun.position.set(P0.x - 14, 9, P0.z - 9); sun.target.position.set(P0.x, 0, P0.z); sun.target.updateMatrixWorld();
  return P0; };

// ---------- câmera ----------
const mao = (f, a) => V(Math.sin(f * .13) * a, Math.sin(f * .21 + 1) * a, Math.cos(f * .17) * a);
let TREME = 0; const tremor = f => TREME ? V(Math.sin(f * 7.1), Math.sin(f * 9.3), Math.cos(f * 8.2)).multiplyScalar(TREME) : V(0, 0, 0);
const olhar = (olho, alvo, f, fov = 50, a = 0) => { const o = olho.clone().add(mao(f, a)).add(tremor(f)); livre(o, alvo, fov); fpCamera(camP); };
const cabeca = () => S.pz.bones.Bip01_Head.getWorldPosition(new THREE.Vector3());
const PRETO = document.getElementById('preto');
const GRAO = document.getElementById('grao'), GX = GRAO.getContext('2d'), GI = GX.createImageData(GRAO.width, GRAO.height);
const grao = f => { let r = (Math.floor(f) * 2654435761) >>> 0; const d = GI.data;
  for (let i = 0; i < d.length; i += 4) { r ^= r << 13; r ^= r >>> 17; r ^= r << 5; const v = (r >>> 0) & 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; } GX.putImageData(GI, 0, 0); };
const CAM = criarCameras({ mundo, olhar, cabeca, semCabeca, get ry() { return RY; }, treme: a => { TREME = a; }, zumbi: (f, i) => naTraj(trajetos()[i], f) });
const TAKES = takesDoPlano(window.PLANO, CAM, { preto: v => { PRETO.style.opacity = v; } });
run(TAKES.map((fn, i) => (lf, f, len, c) => { if (i < TAKES.length - 1) PRETO.style.opacity = 0; fn(lf, f, len, c); grao(f); }));
