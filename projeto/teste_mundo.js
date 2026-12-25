// teste_mundo.js — página de TESTE do lugar vivo (mundo.js): abre um mapa da Sandbox sem personagem e mede quanto do quadro se mexe.
// ?mapa=casaDentro&x=6&z=5&w=9&luz=day|night&tv=1 &bicho=raccoon ; __seek(t s) desenha com o mundo vivo; __mede(f) = % do quadro que muda em 10 quadros
if (new URLSearchParams(location.search).get('jogo')) window.__JOGO = true;   // &jogo=1: regras do kit (porteira inteira)
window.EP = { ...(window.EP || {}), mundo: { janela: +(new URLSearchParams(location.search).get('janela') ?? .8) } };   // &janela=0..1 (luz da janela), &clima=chuva, &hora=23
const { setCam, frame, draw, light, S, Z, THREE, scene } = await import('./engine.js'); const { montarSandbox } = await import('./cena.js'); const M = await import('./mundo.js');
const q = new URLSearchParams(location.search), nome = q.get('mapa') || 'casaDentro', le = u => fetch(u).then(r => r.json()), X0 = 500, Z0 = 500;
const antes = [...scene.children], CAT = Object.fromEntries((await le('catalogo/catalogo.json')).itens.map(i => [i.id, i])), SB = await montarSandbox({ ...await le(`assets/sandbox/${nome}.cena.json`), ...(q.get('clima') && { clima: q.get('clima') }), ...(q.get('hora') && { hora: +q.get('hora') }) }, CAT, { x: X0, z: Z0 });
if (q.get('tv')) SB.C.G.traverse(o => { if (/television/.test(o.userData.tile || '') && !window.__tv) { window.__tv = o; M.tvLigada(o); } });
const K = await import('./tomada.js'), PS = await import('./passante.js'), GUAX = q.get('bicho') ? K.bichoDoJogo('A_' + q.get('bicho')) : null;   // &bicho=raccoon&clip=raccoon_walk: atravessa atrás de (x, z)
const L = q.get('luz') || 'day', x = +(q.get('x') || 6), z = +(q.get('z') || 6), w = +(q.get('w') || 9); window.__SB = SB; const BX = SB.C.G.position;   // x, z = ladrilho do mapa
window.__seek = t => { const f = Math.round(t * 30); frame(f); light(L); [S, ...Z].forEach(h => { h.g.visible = false; }); SB.atualizar(f); M.mundoVivo(f); if (GUAX) window.__passa = PS.passa(GUAX, f, q.get('clip') || q.get('bicho') + '_walk', { ref: { x: BX.x + x, z: BX.z + z }, tras: [1, 7], meia: +(q.get('meia') || 5) }); setCam(BX.x + x, BX.z + z, w, .5, { still: true }); draw(); };
window.__mede = f => { const cv = [...document.querySelectorAll('canvas')].sort((a, b) => b.width * b.height - a.width * a.height)[0], c = document.createElement('canvas'); c.width = 120; c.height = 200; const g = c.getContext('2d', { willReadFrequently: true });
  const px = f => { window.__seek(f / 30); g.drawImage(cv, 0, 0, 120, 200); return g.getImageData(0, 0, 120, 200).data; }, a = px(f).slice(), b = px(f + 10), n = new Array(240).fill(0);
  for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 18) n[Math.floor((i / 4 % 120) / 10) + 12 * Math.floor((i / 480) / 10)]++; return +(n.filter(v => v >= 3).length / 2.4).toFixed(1); };
window.__done = true;
