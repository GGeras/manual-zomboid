// longo/contato.js (kit) — SOMBRA DE CONTATO (29/12, Klistro: "vários elementos sem gerar sombra e receber iluminação, parecendo soltos do cenário").
// A sombra do sol não basta: dentro do cômodo, no nublado e embaixo de carro a coisa "boia". Aqui entra a mancha macia onde cada coisa encosta:
// carro, móvel, objeto e entulho do mapa (assenta, uma vez), e item, pé, corpo e bicho (quadro, a cada quadro). Nada acumula entre quadros.
import { THREE } from '../engine.js';

const GEO = new THREE.PlaneGeometry(1, 1); GEO.rotateX(-Math.PI / 2);
const CHAO = .027;   // acima do piso (.012), do piso fino (.019) e da faixa (.02)
const TEX = {};
function textura(tipo) {
  if (TEX[tipo]) return TEX[tipo];
  const c = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d');
  if (tipo === 'redonda') { const g = q.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.4, 'rgba(0,0,0,.78)'); g.addColorStop(.72, 'rgba(0,0,0,.3)'); g.addColorStop(1, 'rgba(0,0,0,0)'); q.fillStyle = g; q.fillRect(0, 0, 128, 128); }
  else { q.filter = 'blur(11px)'; q.fillStyle = '#000'; q.fillRect(22, 22, 84, 84); }   // caixa de borda macia: o miolo (84/128) é a pegada
  return TEX[tipo] = new THREE.CanvasTexture(c);
}
function mancha(tipo, op) {
  const m = new THREE.Mesh(GEO, new THREE.MeshBasicMaterial({ map: textura(tipo), transparent: true, depthWrite: false, opacity: op, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  m.userData.semLuz = true; m.renderOrder = -1; return m;
}

// pegada de um objeto no chão, sem o giro dele: centro (relativo à posição), largura, fundo, base e altura
const CX = new THREE.Box3(), VA = new THREE.Vector3(), VB = new THREE.Vector3();
function pegada(o) {
  const ry = o.rotation.y; o.rotation.y = 0; o.updateMatrixWorld(true); CX.setFromObject(o); o.rotation.y = ry; o.updateMatrixWorld(true);
  if (CX.isEmpty()) return null;
  o.getWorldPosition(VA); CX.getSize(VB); const c = CX.getCenter(new THREE.Vector3());
  return { dx: c.x - VA.x, dz: c.z - VA.z, w: VB.x, d: VB.z, base: CX.min.y, alt: VB.y, ry };
}

// tudo que está parado no chão de um mapa: a mancha vira filha da raiz do mapa (some junto com ele)
export function assenta(raiz) {
  const lista = [], grupo = new THREE.Group(); grupo.userData.semLuz = true; grupo.userData.uid = 'contato';
  for (const f of raiz.children) { const u = f.userData.uid || '';
    if (/^(comodo_|patio|ruina)/.test(u)) lista.push(...f.children); else if (/^(veiculo|movel|objeto|pedra)/.test(u)) lista.push(f); }
  raiz.updateMatrixWorld(true); const inv = raiz.matrixWorld.clone().invert(), pegadas = raiz.userData.pegadas = [];   // o que ocupa o chão (os bichos desviam)
  for (const o of lista) {
    if (o.isInstancedMesh || o.isPoints || o.isLight || o.userData.semLuz || !o.visible || /rugs|walls_/.test(o.userData.uid || '')) continue;
    const e = pegada(o); if (!e || e.base > .16 || e.alt < .07 || e.w > 9 || e.d > 9 || Math.max(e.w, e.d) < .07) continue;
    const carro = /^veiculo/.test(o.userData.uid || '') || Math.max(e.w, e.d) > 3 && Math.min(e.w, e.d) > 1.3 && e.alt > 1;
    const redonda = !carro && Math.max(e.w, e.d) < .55;
    const m = mancha(redonda ? 'redonda' : 'caixa', carro ? .66 : redonda ? .5 : .46);
    const k = redonda ? 1.55 : 1.45; m.scale.set(e.w * k + .06, 1, e.d * k + .06);
    o.getWorldPosition(VA); VA.applyMatrix4(inv); const s = Math.sin(e.ry), c = Math.cos(e.ry);
    m.position.set(VA.x + e.dx * c + e.dz * s, CHAO + grupo.children.length % 7 * .0003, VA.z - e.dx * s + e.dz * c); m.rotation.y = e.ry; grupo.add(m);
    pegadas.push({ x: m.position.x, z: m.position.z, r: (e.w + e.d) / 4 });
  }
  raiz.add(grupo); return grupo.children.length;
}

// o que se mexe: itens soltos (PROPS), gente e bicho
export function criaContato(scene) {
  const g = new THREE.Group(); g.userData.semLuz = true; scene.add(g);
  const pool = { redonda: [], caixa: [] }, n = { redonda: 0, caixa: 0 }, PE = new Map();
  function poe(tipo, x, y, z, w, d, ry, op) {
    if (op < .02) return;
    const l = pool[tipo]; if (n[tipo] >= l.length) { const m = mancha(tipo, op); g.add(m); l.push(m); }
    const m = l[n[tipo]++]; m.visible = true; m.position.set(x, y, z); m.scale.set(w, 1, d); m.rotation.y = ry; m.material.opacity = op;
  }
  const corta = v => Math.max(0, Math.min(1, v));
  const P = { a: new THREE.Vector3(), b: new THREE.Vector3(), c: new THREE.Vector3(), d: new THREE.Vector3() };
  function gente(B) {
    const fe = B.Bip01_L_Foot.getWorldPosition(P.a), fd = B.Bip01_R_Foot.getWorldPosition(P.b), cab = B.Bip01_Head.getWorldPosition(P.c), qua = B.Bip01_Pelvis.getWorldPosition(P.d);
    for (const f of [fe, fd]) poe('redonda', f.x, CHAO + .002, f.z, .36, .36, 0, .5 * corta(1 - (f.y - .1) / .3));
    // corpo: elipse da cabeça ao meio dos pés (em pé é um disco; deitado é o corpo inteiro no chão)
    const px = (fe.x + fd.x) / 2, pz = (fe.z + fd.z) / 2, dx = cab.x - px, dz = cab.z - pz, comp = Math.hypot(dx, dz), baixo = corta(1 - (qua.y - .15) / 1.1);
    poe('redonda', (cab.x + px) / 2 * .6 + qua.x * .4, CHAO + .001, (cab.z + pz) / 2 * .6 + qua.z * .4, .8, comp + .8, comp > .08 ? Math.atan2(dx, dz) : 0, .3 + .25 * baixo);
  }
  function bicho(B) {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, y0 = 1e9;
    for (const b of Object.values(B)) { b.getWorldPosition(P.a); x0 = Math.min(x0, P.a.x); x1 = Math.max(x1, P.a.x); z0 = Math.min(z0, P.a.z); z1 = Math.max(z1, P.a.z); y0 = Math.min(y0, P.a.y); }
    poe('redonda', (x0 + x1) / 2, CHAO, (z0 + z1) / 2, (x1 - x0) * 1.25 + .28, (z1 - z0) * 1.25 + .28, 0, .55 * corta(1 - y0 / .5));
  }
  return {
    // itens: [objeto, base] — base = altura em que ele assenta (chão ou tampo)
    quadro(itens) {
      n.redonda = n.caixa = 0;
      for (const [o, base] of itens) {
        if (!o.visible) continue; let e = PE.get(o); if (e === undefined) { const s = o.scale.x || 1; e = pegada(o); if (e) e.s = s; PE.set(o, e); }
        if (!e) continue; const k = o.scale.x / e.s, sobe = o.position.y - base, s = Math.sin(o.rotation.y), c = Math.cos(o.rotation.y);
        poe('redonda', o.position.x + (e.dx * c + e.dz * s) * k, base + .006, o.position.z + (e.dz * c - e.dx * s) * k, e.w * k * 1.5 + .07, e.d * k * 1.5 + .07, o.rotation.y, .55 * corta(1 - sobe / .5));
      }
      const feitos = new Set();
      scene.traverseVisible(o => { if (!o.isSkinnedMesh) return; const B = {}; for (const b of o.skeleton.bones) B[b.name] = b; const chave = B.Bip01_Pelvis || o.skeleton.bones[0]; if (feitos.has(chave)) return; feitos.add(chave);
        let q = o, animal = false; while (q) { if (q.userData.anim) animal = true; q = q.parent; }
        if (!animal && B.Bip01_L_Foot && B.Bip01_R_Foot && B.Bip01_Head && B.Bip01_Pelvis) gente(B); else if (animal) bicho(B); });
      for (const t of ['redonda', 'caixa']) for (let i = n[t]; i < pool[t].length; i++) pool[t][i].visible = false;
    },
  };
}
