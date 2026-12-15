// teste_zumbis.js — página de teste da frente zumbis-trajes (extra/zumbis.js): até 3 zumbis lado a lado, cada um com um traje do jogo.
// ?trajes=Police,Fireman,Nurse_F  &seed=N (sorteio como o jogo; sem seed = traje padrão)  &ry=rad (giro)  &clip=z_idle (clipe do jogo no quadro 0; sem ele, em pé)  &todas=1 (todas as vagas, ignora a probabilidade)
// window.__trajes = ficha montada de cada um (para conferir peças no console). Contrato do shot.mjs: window.__done.
import { setCam, frame, draw, pose, light, S, Z, PZ, scene, THREE } from './engine.js';
import { zumbiDoTraje, TRAJES } from './extra/zumbis.js';
const q = new URLSearchParams(location.search), nomes = (q.get('trajes') || 'Police').split(','), seed = q.get('seed'), ry = +(q.get('ry') ?? .6), clip = q.get('clip');
const ANTES = [...scene.children];
const CHAO = new THREE.Mesh(new THREE.CircleGeometry(8, 64), new THREE.MeshLambertMaterial({ color: '#68794d' })); CHAO.rotation.x = -Math.PI / 2; CHAO.position.y = -.001; CHAO.receiveShadow = true; scene.add(CHAO);
if (clip && !PZ.CLIPS.includes(clip)) await PZ.addClips(clip);
const HS = []; window.__trajes = []; window.__erros = [];
// ?todos=1[&de=0&ate=140]: monta TODOS os trajes (todas as vagas) e conta os que montam sem erro e sem textura/malha faltando; o resumo sai no console (shot.mjs imprime)
if (q.get('todos')) { const ks = TRAJES.slice(+(q.get('de') || 0), +(q.get('ate') || TRAJES.length)); let ok = 0; const ruins = [];
  for (const k of ks) { try { const h = await zumbiDoTraje(k, scene, { todas: true }); h.g.visible = false;
      const f = h.traje.pecas.filter(p => !PZ.hasTex(p.textura) || (p.malha && !PZ.hasMesh(p.malha)) || p.mascaras.some(m => !PZ.hasTex(m)));
      if (f.length) ruins.push(k + ': sem ' + f.map(p => p.item).join(',')); else ok++; } catch (e) { ruins.push(k + ': ' + e.message); } }
  window.__resultado = { ok, total: ks.length, ruins }; console.warn('TRAJES montados ' + ok + '/' + ks.length + (ruins.length ? ' | ' + ruins.join(' | ') : '')); }
for (const n of q.get('todos') ? [] : nomes) { try { const [nome, sx] = n.split(':'); const h = await zumbiDoTraje(nome, scene, { sexo: sx, seed: seed == null ? undefined : +seed, todas: q.get('todas') === '1' }); HS.push(h); window.__trajes.push(h.traje); }
  catch (e) { window.__erros.push(n + ': ' + e.message); console.error('traje ' + n + ': ' + e.message); } }
function render() { frame(0); light('day'); for (const c of ANTES) if (!c.isLight) c.visible = false; S.g.visible = false; Z.forEach(z => z.g.visible = false);
  const d = .95; HS.forEach((h, i) => pose(h, Object.assign({ x: (i - (HS.length - 1) / 2) * d, z: 0, ry }, clip ? { clip: [clip, 0, true] } : {})));   // sem &clip: em pé, de frente (pose do engine), para ver o traje
  setCam(0, 0, HS.length > 2 ? 4.4 : HS.length > 1 ? 3.6 : 3.2, 1.0, { still: true }); draw(); }
window.__seek = () => render(); window.__duration = 1;
Promise.all(window.__TILES || []).then(() => { render(); window.__done = true; window.__pronto?.(); });
