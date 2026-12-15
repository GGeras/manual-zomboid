// teste_marcas.js — página de teste da frente corpo-marcas (extra/marcas.js): personagens lado a lado com as marcas do jogo aplicadas.
// ?quem=s,sn,sp,z0,zp3,f  &marcas=id[:numero][:sobre],...  &ry=rad  &dist=m  &alt=m  &tirar=id (aplica tudo e tira esse)  &limpar=1 (aplica e limpa tudo: tem de sair igual ao sem marcas)  &clip=s_idle (mesma pose para todos)  &tom=0..1
// numero = nivel (sangue/sujeira) ou variante (zeddmg). window.__marcas = ids aplicados em cada um. Contrato do shot.mjs: window.__done.
import { setCam, frame, draw, pose, light, S, Z, PZ, scene, THREE } from './engine.js';
import { aplicarMarca, tirarMarca, limparMarcas, marcasDe, indiceMarcas } from './extra/marcas.js';
const q = new URLSearchParams(location.search), quem = (q.get('quem') || 'sn,z0').split(','), marcas = (q.get('marcas') || '').split(',').filter(Boolean), ry = +(q.get('ry') ?? .35);
const ANTES = [...scene.children];
const CHAO = new THREE.Mesh(new THREE.CircleGeometry(8, 64), new THREE.MeshLambertMaterial({ color: '#68794d' })); CHAO.rotation.x = -Math.PI / 2; CHAO.position.y = -.001; CHAO.receiveShadow = true; scene.add(CHAO);
for (const c of ['z_idle', 's_idle']) if (!PZ.CLIPS.includes(c)) await PZ.addClips(c).catch(() => {});
const SV = PZ.SOBREVIVENTE, NU = { layers: [], masks: [], wear: [], blood: 0 };
const novo = k => { const n = +(k.match(/\d+/) || [0])[0];
  if (k === 's') return PZ.humanPZ({ ...SV, bat: false }, scene);
  if (k === 'sn') return PZ.humanPZ({ ...SV, bat: false, wear: [], masks: [] }, scene);
  if (k === 'sp') return PZ.humanPZ({ ...SV, bat: false, ...NU }, scene);
  if (k === 'f') return PZ.humanPZ({ sex: 'F', skin: 'femalebody01', hair: 'long', hairColor: '#4a2e1a', hd: true }, scene);
  if (k.startsWith('zp')) return PZ.zumbiPZ(n, scene, NU);
  return PZ.zumbiPZ(n, scene); };
const HS = quem.map(novo); window.__marcas = []; window.__erros = []; window.__indice = await indiceMarcas();
for (const h of HS) { for (const m of marcas) { const [id, a, b] = m.split(':'), num = a != null && a !== 'sobre' ? +a : undefined, opt = { sobre: a === 'sobre' || b === 'sobre' ? true : undefined };
    if (num != null) { opt.nivel = num; opt.variante = num; } if (q.get('tom')) opt.tom = +q.get('tom');
    try { await aplicarMarca(h, id, opt); } catch (e) { window.__erros.push(id + ': ' + e.message); console.error(e.message); } }
  if (q.get('tirar')) tirarMarca(h, q.get('tirar')); if (q.get('limpar')) limparMarcas(h); window.__marcas.push(marcasDe(h)); }
function render() { frame(0); light('day'); for (const c of ANTES) if (!c.isLight) c.visible = false; S.g.visible = false; Z.forEach(z => z.g.visible = false);
  const d = +(q.get('sep') ?? .95); HS.forEach((h, i) => pose(h, { x: (i - (HS.length - 1) / 2) * d, z: 0, ry, clip: [q.get('clip') || (h.o.zombie ? 'z_idle' : 's_idle'), 0, true] }));
  setCam(0, 0, +(q.get('dist') ?? (HS.length > 1 ? 2.4 * 1.9 * (HS.length > 2 ? 1.25 : 1.05) : 2.4 * 1.75)), +(q.get('alt') ?? 1.0), { still: true }); draw(); }
window.__seek = () => render(); window.__duration = 1;
Promise.all(window.__TILES || []).then(() => { render(); window.__done = true; window.__pronto?.(); });
