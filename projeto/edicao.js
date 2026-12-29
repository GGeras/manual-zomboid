// TESTE (29/12): "edição dinâmica" do Manual Minecraft (canal/regras-de-video.md de lá) aplicada por cima de um episódio pronto.
// Liga só com ?edi=<variante> na URL (abertura | cortes | guias | chicote | seguir). Sem o parâmetro nada muda em nenhum vídeo.
// O close é da câmera do jogo (setViewOffset na ortográfica): o 3D é redesenhado em resolução cheia, a interface fica parada.
import { THREE, cam, cv, S, scene } from './engine.js';

const Q0 = new URLSearchParams(location.search), VAR = Q0.get('edi'), CANAL = Q0.has('canal');   // &canal = mesmas técnicas com a identidade do canal
if (VAR) {
  const L = 1080, A = 1920;
  const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), suave = v => { v = lim(v); return v * v * (3 - 2 * v); };
  const mola = f => f <= 0 ? 0 : f >= 1 ? 1 : 1 + 2.7 * (f - 1) ** 3 + 1.7 * (f - 1) ** 2;
  const decai = (s, t, v) => s >= t ? Math.exp(-(s - t) * v) : 0;
  const el = (css, html = '') => { const e = document.createElement('div'); e.style.cssText = css; e.innerHTML = html; document.body.append(e); return e; };
  const osso = n => () => S.pz.bones[n].getWorldPosition(new THREE.Vector3());
  const ALVO = { rosto: osso('Bip01_Head'), maos: osso('Bip01_R_Hand'), corpo: osso('Bip01_Pelvis'), chao: () => S.g.position.clone().add(new THREE.Vector3(0, .1, 0)) };
  const tela = p => { const v = p.clone().project(cam); return [(v.x + 1) / 2 * L, (1 - v.y) / 2 * A]; };
  const T = (k, w) => window.__CUTS[k] / 30 + (w == null ? 0 : window.EP.PAL[k][w]);

  // planos: { a, b, z (zoom), alvo, y (altura do alvo na tela), dx }
  const planos = [], tremores = [], claroes = [], impactos = [], palavras = [], setas = [], dicas = [], chicotes = [], seguir = [];
  const plano = (a, b, z, alvo = 'corpo', y = 830, x = 540) => planos.push({ a, b, z, alvo, y, x });
  const BONE = '#efe5cf', RED = '#e0263f', GREEN = '#8fe04a', BLK = '#0d0b0b';
  const arte = n => `./assets/${/^(Mood|Status)_/.test(n) ? 'moodles' : 'items'}/${n}.png`;
  const icone = (n, px) => `<img src="${arte(n)}" style="width:${px}px;height:${px}px;image-rendering:pixelated;vertical-align:middle">`;
  const palavra = (t, dur, texto, o = {}) => palavras.push(CANAL ? { t, dur, gira: 0, e: el(`position:fixed;left:50%;top:${o.y ?? 690}px;z-index:30;display:none;white-space:nowrap;background:rgba(14,12,12,.9);border:3px solid rgba(239,229,207,.4);border-left:18px solid ${o.cor ?? RED};padding:16px 36px 16px 26px;font:900 ${Math.min(110, o.tam ?? 110)}px/1 Inter,sans-serif;color:${BONE};letter-spacing:-1px`, (o.ic ? icone(o.ic, 100) + '<span style="display:inline-block;width:20px"></span>' : '') + `<span style="vertical-align:middle">${texto}</span>`) } : { t, dur, e: el(`position:fixed;left:50%;top:${o.y ?? 1080}px;z-index:30;display:none;white-space:nowrap;font:900 ${o.tam ?? 150}px/1 Inter,sans-serif;color:${o.cor ?? '#ffd23f'};-webkit-text-stroke:14px #0b0806;paint-order:stroke fill;letter-spacing:-2px`, texto), gira: o.gira ?? -4 });
  const dica = (a, b, html, y = 700) => dicas.push(CANAL ? { a, b, e: el(`position:fixed;right:40px;top:560px;z-index:29;display:none;width:300px;background:rgba(14,12,12,.9);border:3px solid ${GREEN};padding:14px 16px 18px;text-align:center;color:${BONE};font:800 36px/1.15 Inter,sans-serif`, `<div style="font:800 26px/1 var(--mono);color:${GREEN};letter-spacing:2px;margin-bottom:10px">DICA DO MANUAL</div>${icone('Item_Radish', 88)}<div style="margin-top:8px">${html}</div>`) } : { a, b, e: el(`position:fixed;right:36px;top:${y}px;z-index:29;display:none;width:330px;background:#14100bf2;border:4px solid #e9a92b;padding:14px 18px 18px;color:#efe5cf;font:800 36px/1.15 Inter,sans-serif`, `<div style="font:800 28px/1 var(--mono);color:#e9a92b;margin-bottom:10px">DICA</div>${html}`) });
  const seta = (a, b, alvo, lado = 'cima', tam = 1) => setas.push({ a, b, alvo, lado, tam, e: el('position:fixed;width:110px;height:110px;z-index:29;display:none;margin:-55px 0 0 -55px', '<svg viewBox="0 0 10 10" width="110" height="110"><path d="M3.3 0.4H6.7V5H9.4L5 9.6L0.6 5H3.3Z" fill="' + (CANAL ? '#8fe04a' : '#ffd23f') + '" stroke="#0b0806" stroke-width=".6"/></svg>') });
  const impacto = (t, alvo = 'maos') => { claroes.push(t); tremores.push(t); impactos.push({ t, alvo }); };

  const monta = () => {
    if (VAR === 'abertura') {   // T0: quadro 0 já em close; impacto antes de 0,5 s; close, aberto e rosto nos 2,5 s; palavra junto da fala
      plano(0, .5, 2.1, 'maos', 930); impacto(.28); plano(.5, 1.25, 1.45, 'corpo', 1000); plano(1.25, 1.75, .8, 'corpo', 800); plano(1.75, 2.9, 2.1, 'rosto', 860);
      palavra(T(0, 4), .75, 'MORRE', { cor: '#ff4a55', tam: 190, ic: 'Item_Potato' }); palavra(T(0, 6), .8, 'EM AGOSTO', { tam: 150, gira: 3, ic: 'Item_Potato' }); tremores.push(T(0, 4));
      plano(2.9, 3.9, 1.5, 'rosto', 800); plano(3.9, 5.4, .72, 'corpo', 820);
    }
    if (VAR === 'cortes') {   // T8: cada corte com motivo (o que a fala cita, reação, lugar); close e amplo alternados; câmera quase parada
      plano(T(8), T(8, 5), .75, 'corpo', 820); plano(T(8, 5), CANAL ? T(8) + 3.1 : T(8, 8), CANAL ? 2.2 : 2.3, CANAL ? 'maos' : 'chao', CANAL ? 1050 : 900); plano(CANAL ? T(8) + 3.1 : T(8, 8), T(8, 11), 2.2, 'rosto', 860);
      plano(T(8, 11), T(8, 12), 1, 'corpo'); plano(T(8, 12), T(9), CANAL ? 2.2 : 2.6, 'maos', CANAL ? 1050 : 980); plano(T(9), T(9) + 1.4, .7, 'corpo', 820); plano(T(9) + 1.4, T(10), 2.2, 'rosto', 860);
    }
    if (VAR === 'guias') {   // T8–T9: sem corte; palavra que estala, seta no que a fala cita e cartão DICA (fato da própria fala seguinte)
      palavra(T(8, 6), .8, 'ARAR', { gira: -5, ic: 'Item_HandShovel' }); seta(T(8, 6), T(8, 8), 'chao');
      palavra(T(8, 9), .7, 'SEMEAR', { gira: 4, ic: 'Item_Seeds_Radish' }); palavra(T(8, 12), .95, 'RABANETE', { cor: '#8fe04a', tam: 170, ic: 'Item_Radish' }); seta(T(8, 12), T(9), 'maos');
      dica(T(9) + .15, T(10), 'JULHO é o <span style="color:#8fe04a">Melhor Mês</span> do rabanete');
    }
    if (VAR === 'chicote') {   // troca de assunto (convite → o que fazer): borrão lateral de 0,3 s em cima do corte
      chicotes.push(T(8), T(9), T(10)); plano(T(8), T(9), 1.25, 'corpo'); plano(T(9), T(10), 2, 'rosto', 780); plano(T(10), T(10) + 2, .8, 'corpo', 820);
    }
    if (VAR === 'ep73') {   // EP73 inteiro: abertura com impacto, closes, etiquetas, marcação no chão, troca com item e "segue o manual"
      const P = (k, i, f, z, alvo, y) => plano(T(k, i), f, z, alvo, y ?? (alvo === 'rosto' ? 860 : alvo === 'maos' ? 1040 : 1000));
      const tag = (k, i, txt, ic, cor, y, dur = 1.2) => palavra(T(k, i), dur, txt, { ic, cor, y });
      const troca = (k, ic) => { PROX.push(ic); chicotes.push(T(k)); };
      plano(0, .5, 2.1, 'maos', 960); impacto(.28); plano(.5, T(0, 3), 1.35, 'corpo', 960); P(0, 3, T(1), 2.1, 'rosto'); tag(0, 3, 'METADE', 'Item_BaseballBat', '#e0263f', 1090);
      P(1, 7, T(2), 2.3, 'rosto');
      troca(2, 'Item_CannedCorn'); P(2, 9, T(2, 12), 2, 'rosto'); tag(2, 12, '4 NÍVEIS', 'Status_Hunger', '#ffb021', 640);
      P(3, 9, T(3, 15), 1.6, 'corpo'); P(3, 15, T(4), 2.3, 'rosto'); tag(3, 15, 'COMA E BEBA', 'Item_WaterBottle', '#8fe04a', 1090, 1.5);
      P(4, 8, T(5), 2, 'corpo'); tag(4, 10, 'MENOS CARGA', 'Status_HeavyLoad', '#e0263f', 1090);
      troca(5, 'Mood_Sleepy'); P(5, 4, T(5, 9), 1.8, 'corpo'); P(5, 11, T(6), 2.2, 'rosto'); tag(5, 15, 'SONOLÊNCIA', 'Mood_Sleepy', '#e0263f', 1090, 1.4);
      P(6, 4, T(6, 12), 1.7, 'corpo'); P(6, 12, T(7), 2.1, 'rosto'); tag(6, 16, '1/4 DO GOLPE', 'Item_BaseballBat', '#e0263f', 1090, 1.5);
      seguir.push({ a: T(7) + .5, b: T(8) - .2 });
      troca(8, 'Item_Pillow'); P(8, 3, T(8, 7), 2.1, 'rosto'); P(8, 8, T(8, 12), 1.5, 'corpo'); seta(T(8, 9), T(9), 'maos'); tag(8, 7, 'DORMINDO', 'Mood_Sleepy', '#8fe04a', 640);
      troca(9, 'Status_DifficultyBreathing'); P(9, 6, T(9, 11), 1.5, 'corpo'); seta(T(9, 11), T(9, 17), 'maos', 'cima', 1.55); P(9, 14, T(9, 17), 2.2, 'rosto'); P(9, 17, T(10), 1.8, 'corpo'); tag(9, 18, '5× MAIS RÁPIDO', 'Status_DifficultyBreathing', '#8fe04a', 640, 1.8);
      troca(10, 'Item_BaseballBat'); plano(T(10) + .2, T(10, 6), 1.7, 'corpo', 1000); P(10, 7, T(10, 10), 2.2, 'rosto'); P(10, 13, T(11), 1.7, 'corpo');
      P(11, 3, window.EP.END + .1, 2.1, 'rosto');
    }
    if (VAR === 'seguir') {   // convite falado (T7) ganha botão SEGUIR clicado; a fala e a cena continuam
      seguir.push({ a: T(7) + .4, b: T(7) + 3.6 });
    }
  };

  // chicote: borrão só de lado
  el('position:absolute', '<svg width="0" height="0"><filter id="chic" x="-20%" y="0" width="140%" height="100%"><feGaussianBlur stdDeviation="0 0"/></filter></svg>');
  const clarao = el('position:fixed;inset:0;z-index:2;background:' + (CANAL ? 'radial-gradient(circle,transparent 30%,#e0263f 100%)' : '#fff2d0') + ';pointer-events:none;display:none');
  const linhas = document.createElement('canvas'); linhas.width = L; linhas.height = A; linhas.style.cssText = 'position:fixed;left:0;top:0;z-index:2;pointer-events:none'; document.body.append(linhas);
  const g = linhas.getContext('2d');
  const cartao = el('position:fixed;left:130px;top:1170px;width:820px;box-sizing:border-box;min-height:380px;z-index:31;display:none;background:#14100bf5;border:5px solid #e9a92b;padding:28px 24px 30px;text-align:center;color:#efe5cf;font:900 52px/1.15 Inter,sans-serif', '<div class="tx">QUER MAIS HORTA<br>TESTADA ASSIM?</div><div class="bt" style="display:inline-block;margin-top:22px;padding:18px 60px;background:#d8283f;border:4px solid #0b0806;font:900 56px/1 Inter,sans-serif">SEGUIR</div>');
  const cursor = el('position:fixed;z-index:32;display:none;width:84px;height:84px', '<svg viewBox="0 0 10 10" width="84" height="84"><path d="M1 0.5L8.5 5.2L5.2 5.9L7 9L5.4 9.7L3.8 6.5L1 8.6Z" fill="#fff" stroke="#0b0806" stroke-width=".55"/></svg>');
  // foco: em close, o entorno desfoca (fica entre o 3D e a interface)
  const foco = document.createElement('canvas'); foco.width = L; foco.height = A; foco.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:1920px;pointer-events:none;display:none'; cv.after(foco); const fc = foco.getContext('2d');
  let onde = null;   // depois do draw(): copia o 3D desfocado em volta do assunto
  window.__edicaoDepois = () => { foco.style.display = onde ? 'block' : 'none'; if (!onde) return; const [x, y] = onde;
    fc.globalCompositeOperation = 'source-over'; fc.clearRect(0, 0, L, A); fc.filter = 'blur(7px) brightness(.82)'; fc.drawImage(cv, -24, -24, L + 48, A + 48); fc.filter = 'none';
    fc.globalCompositeOperation = 'destination-in'; fc.save(); fc.translate(x, y); fc.scale(1, 1.25);
    const m = fc.createRadialGradient(0, 0, 290, 0, 0, 640); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(1, '#000'); fc.fillStyle = m; fc.fillRect(-2 * L, -2 * A, 4 * L, 4 * A); fc.restore(); };
  // passagem: o item do próximo assunto atravessa a lente e a cena troca por trás dele
  const voa = el('position:fixed;left:0;top:0;width:540px;height:540px;z-index:28;display:none;image-rendering:pixelated;background:center/contain no-repeat;filter:blur(3px) drop-shadow(0 30px 40px rgba(0,0,0,.65))');
  const PROX = VAR === 'ep73' ? [] : ['Item_Seeds_Radish', 'Item_Radish', 'Item_Potato'];
  // marcação no chão (no lugar da seta): o quadrado do cursor do jogo, em 3D, no ladrilho em que ele mexe; o personagem passa por cima
  const quad = new THREE.Group(), mat = op => new THREE.MeshBasicMaterial({ color: 0x8fe04a, transparent: true, opacity: op, depthWrite: false });
  const chapa = (w, d, x, z, op) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat(op)); m.rotation.x = -Math.PI / 2; m.position.set(x, 0, z); m.renderOrder = 5; m.userData.base = op; quad.add(m); };
  chapa(.96, .96, 0, 0, .22);   // miolo
  for (const [i, j] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) { chapa(.34, .08, i * .33, j * .46, 1); chapa(.08, .34, i * .46, j * .33, 1); }   // quinas
  quad.visible = false; scene.add(quad);
  const marca = s => { const q = setas.find(q => s >= q.a && s < q.b); quad.visible = !!q; if (!q) return;
    const m = ALVO.maos(), f = mola((s - q.a) / .3); quad.position.set(Math.floor(m.x) + .5, .05, Math.floor(m.z) + .5);
    quad.scale.setScalar((1.7 - .7 * f) * q.tam); quad.children.forEach(c => { c.material.opacity = c.userData.base * Math.min(1, (s - q.a) / .12) * suave((q.b - s) / .15) * (.82 + .18 * Math.sin((s - q.a) * 10)); }); };
  const semente = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  // terra que salta no golpe da pá: tempos medidos na animação (mão no chão nos quadros 1295, 1349 e 1406 do EP70)
  const GOLPES = [.78, 2.57, 4.47];
  const terra = s => { const [x, y] = tela(ALVO.maos()), z = (planos.find(q => s >= q.a && s < q.b)?.z ?? 1) / 2.2;
    GOLPES.forEach((gp, k) => { const d = s - T(8) - gp; if (d < 0 || d > .7) return;
      const po = lim(d / .7); const r0 = (40 + 150 * suave(po)) * z, grad = g.createRadialGradient(x, y + 40 * z, 0, x, y + 40 * z, r0);
      grad.addColorStop(0, `rgba(150,110,70,${.5 * (1 - po)})`); grad.addColorStop(1, 'rgba(150,110,70,0)'); g.fillStyle = grad; g.fillRect(x - r0, y + 40 * z - r0, 2 * r0, 2 * r0);   // poeira
      for (let i = 0; i < 26; i++) { const r = semente(k * 31 + i), r2 = semente(k * 17 + i * 7 + 3), vx = (r - .5) * 520, vy = -(180 + r2 * 520), tam = (5 + semente(i + k * 5) * 11) * z;
        const px = x + vx * d * z, py = y + 40 * z + (vy * d + 1400 * d * d) * z;
        g.fillStyle = ['#5c3a1e', '#7a5130', '#3f2814', '#946b43'][i % 4]; g.globalAlpha = 1 - suave((d - .45) / .25);
        g.beginPath(); for (let v = 0; v < 5; v++) { const a = v / 5 * 6.283 + d * 9 * (r - .5) + i, rr = tam * (.6 + .6 * semente(i * 11 + v)); g.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr); } g.fill(); } });
    g.globalAlpha = 1; };
  const TX = CANAL ? '<img src="./assets/logo/icone-132.png" style="height:110px"><div style="font:800 28px/1 var(--mono);letter-spacing:4px;color:#e0263f;margin-top:8px">MANUAL ZOMBOID</div><div style="margin-top:14px;font-size:72px">SEGUE O MANUAL</div><div style="margin-top:12px;font:800 34px/1.2 var(--mono)"><img src="./assets/items/' + (VAR === 'ep73' ? 'Item_Bandage' : 'Item_Leather') + '.png" style="height:54px;vertical-align:middle;margin-right:12px">' + (VAR === 'ep73' ? 'A SEGUIR: A MORDIDA' : 'A SEGUIR: PELE DE BEZERRO') + '</div>' : 'QUER MAIS HORTA<br>TESTADA ASSIM?';
  const TX2 = CANAL ? TX : 'VOCÊ É<br>DO TIME!';
  if (CANAL) { cartao.style.top = '1110px'; cartao.style.border = '3px solid rgba(239,229,207,.4)'; cartao.style.background = '#0e0c0c'; cartao.style.borderTop = '10px solid #e0263f'; cartao.querySelector('.tx').innerHTML = TX; }
  let pronto = false;

  window.__edicao = s => {
    if (!pronto) { monta(); pronto = true; }
    cv.style.filter = '';
    const p = planos.find(q => s >= q.a - 1e-4 && s < q.b - 1e-4);
    let ch = 0, dir = 1; chicotes.forEach((t, i) => { const d = Math.abs(s - t); if (d < .17) { ch = 1 - d / .17; dir = (s < t ? -1 : 1) * (i % 2 ? -1 : 1); } });
    let treme = 0; tremores.forEach(t => { treme += decai(s, t, 9) * Math.sin((s - t) * 55) * 26; });
    if (p || ch || treme) {
      cam.updateMatrixWorld(true); S.g.updateMatrixWorld(true);
      const z = p ? p.z * (1 + .045 * suave((s - p.a) / Math.max(.6, p.b - p.a))) : 1.02;   // aproximação de no máximo 4,5% dentro do plano
      const w = L / z, h = A / z, [ax, ay] = p ? tela(ALVO[p.alvo]()) : [540, 960];
      const x = p ? ax - p.x / z : (L - w) / 2, y = p ? ay - p.y / z : (A - h) / 2;
      cam.setViewOffset(L, A, x + dir * ch * ch * 260, y + treme / z, w, h); cam.updateProjectionMatrix();
    }
    if (ch > .02) { document.querySelector('#chic feGaussianBlur').setAttribute('stdDeviation', `${((CANAL ? 25 : 70) * ch * ch).toFixed(1)} 0`); cv.style.filter = 'url(#chic)'; }
    if (CANAL) {
      const perto = p && p.z > 1.3 && (VAR === 'cortes' || VAR === 'guias' || VAR === 'ep73');
      onde = perto ? tela(ALVO[p.alvo]()) : null;
      let n = -1, f = 0; chicotes.forEach((t, i) => { const v = (s - t + .19) / .38; if (v > 0 && v < 1) { n = i; f = v; } });
      voa.style.display = n < 0 ? 'none' : 'block';
      if (n >= 0) { const u = f - .5, x = 270 - u * 2300 * (0.35 + 2.2 * u * u), esc = 1.55 - 1.6 * u * u; voa.style.backgroundImage = `url(${arte(PROX[n % PROX.length])})`; voa.style.transform = `translate(${x}px, ${690 + u * 260}px) rotate(${-40 * u}deg) scale(${esc})`; }
      marca(s);
    }
    // em close, a ficha lateral sai da frente
    document.querySelectorAll('[data-tela="ficha"]').forEach(e => { e.style.visibility = p && p.z > 1.3 || CANAL && [...dicas.map(d => [d.a, d.b]), ...(VAR === 'guias' || VAR === 'ep73' ? palavras.map(w => [w.t, w.t + w.dur]) : [])].some(([a, b]) => s >= a && s < b) ? 'hidden' : ''; });
    const c = Math.max(0, ...claroes.map(t => decai(s, t, 9))); clarao.style.display = c > .03 ? 'block' : 'none'; clarao.style.opacity = .75 * c;
    g.clearRect(0, 0, L, A); impactos.forEach(({ t, alvo }) => { const f = (s - t) / .35; if (f < 0 || f > 1) return; const [x, y] = tela(ALVO[alvo]()); g.strokeStyle = CANAL ? '#efe5cf' : '#fff6da'; g.lineCap = 'round';
      for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + .2, r0 = 130 + 300 * f, r1 = r0 + 170 * (1 - f) * (i % 2 ? 1 : .6); g.lineWidth = 16 * (1 - f); g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); g.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); g.stroke(); } });
    palavras.forEach(q => { const d = s - q.t, on = d >= 0 && d < q.dur; q.e.style.display = on ? 'block' : 'none'; if (on) { q.e.style.opacity = suave((q.dur - d) / .12); q.e.style.transform = `translateX(-50%) rotate(${q.gira}deg) scale(${.4 + .6 * mola(d / .22)})`; } });
    if (CANAL && VAR === 'cortes') terra(s);
    if (!CANAL) setas.forEach(q => { const on = s >= q.a && s < q.b; q.e.style.display = on ? 'block' : 'none'; if (on) { const [x, y] = tela(ALVO[q.alvo]()); q.e.style.left = x + 'px'; q.e.style.top = (y - 130 + 16 * Math.sin(s * 9)) + 'px'; q.e.style.transform = `scale(${mola((s - q.a) / .25)})`; } });
    dicas.forEach(q => { const on = s >= q.a && s < q.b; q.e.style.display = on ? 'block' : 'none'; if (on) q.e.style.transform = `translateX(${(1 - mola((s - q.a) / .35)) * 420}px)`; });
    seguir.forEach(q => { const on = s >= q.a && s < q.b, d = s - q.a; cartao.style.display = cursor.style.display = on ? 'block' : 'none'; if (!on) return;
      cartao.style.transform = `translateY(${(1 - mola(d / .4)) * 120}px) scale(${.7 + .3 * mola(d / .4)})`; cartao.style.opacity = Math.min(1, d / .15) * suave((q.b - s) / .25);
      const f = suave((d - .5) / .8), clique = decai(s, q.a + 1.35, 10); cursor.style.left = (900 - 340 * f + 60 * Math.sin(Math.PI * f)) + 'px'; cursor.style.top = (1750 - 360 * f) + 'px';
      const bt = cartao.querySelector('.bt'); bt.style.transform = `scale(${1 - .14 * clique})`; if (d >= 1.45) { bt.style.background = '#3f9b33'; bt.textContent = 'SEGUINDO ✓'; cartao.querySelector('.tx').innerHTML = TX2; cursor.style.display = 'none'; } else { bt.style.background = '#d8283f'; bt.textContent = 'SEGUIR'; cartao.querySelector('.tx').innerHTML = TX; } });
  };
}
