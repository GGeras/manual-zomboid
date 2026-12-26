// Uma cena da live. ?cena=embreve|jogo|semcam|conversa|volto|fim|vertical|verticalespera  &estilo=misto|manual|hud|barricada  &demo=1 (sem OBS nem chat). Também aceita #cena=…
{
  const Q = new URLSearchParams(location.search || location.hash.slice(1)), CFG = window.LIVE, SEG = window.SEGREDOS || {};
  const cena = Q.get('cena') || 'jogo', demo = Q.has('demo'), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let estilo = Q.get('estilo') || CFG.estilo; if (!window.GEO[estilo] || estilo === 'vertical') estilo = 'misto';
  const cheia = ['hud', 'misto'].includes(estilo), papel = ['manual', 'misto'].includes(estilo);   // jogo em tela cheia; peças de papel. O misto herda o CSS do manual
  const vert = cena.startsWith('vertical'), W = vert ? 1080 : 1920, H = vert ? 1920 : 1080;
  const geo = cena === 'vertical' ? window.GEO[estilo].vertical || window.GEO.vertical : window.GEO[estilo][cena] || {};
  const espera = ['embreve', 'volto', 'fim', 'verticalespera'].includes(cena);
  const fundo = { embreve: 'mata', volto: 'leitor', fim: 'mata', verticalespera: 'matav' }[cena];
  const FOGO = { mata: [690, 380, 280, 420], leitor: [980, 300, 400, 780], matav: [350, 980, 270, 540] };
  const palco = document.getElementById('palco');
  const el = (cls, pai = palco, txt, tag = 'div') => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; pai.append(e); return e; };
  const caixa = (e, [x, y, w, h]) => Object.assign(e.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
  const img = (src, cls, pai) => { const i = el(cls, pai, null, 'img'); i.src = src; i.alt = ''; return i; };
  const J = '../projeto/assets/', LOGO = J + 'logo/logo-horizontal-3x1.png';
  palco.className = `${estilo === 'misto' ? 'e-manual ' : ''}e-${estilo} c-${cena}${vert ? ' vertical' : ''}${espera ? ' espera' : ''}`;
  Object.assign(palco.style, { width: W + 'px', height: H + 'px' });

  // ---------- montagem ----------
  const E = {};   // peças que mudam
  if (demo) {     // faz o papel do jogo e da câmera, que no OBS ficam por baixo da moldura
    if (geo.jogo) { const d = el('demo'); caixa(d, geo.jogo); d.style.backgroundImage = 'url(arte/demo-jogo.jpg)'; }
    if (geo.cam) { const d = el('demo'); caixa(d, geo.cam); d.style.backgroundImage = 'url(arte/demo-camera.jpg)'; }
  }
  if (fundo) {
    const f = el('fundo'); f.style.backgroundImage = `url(arte/${fundo}.jpg)`;
    E.fogo = el('fogo', f); caixa(E.fogo, FOGO[fundo]); const [, , w, h] = FOGO[fundo];
    E.fogo.style.backgroundImage = `url(arte/${fundo}-fogo.webp)`; E.fogo.tam = [w, h]; el('veu', f);
  } else if (!cheia || cena === 'conversa' || vert) {   // moldura opaca com buracos onde o jogo e a câmera aparecem
    const m = el('moldura'); const furo = ([x, y, w, h]) => `M${x} ${y}V${y + h}H${x + w}V${y}Z`;
    m.style.clipPath = `path(evenodd,'M0 0H${W}V${H}H0Z${Object.values(geo).map(furo).join('')}')`;
    if (estilo === 'barricada' && !vert && cena !== 'conversa') el('rua', m);
  }
  if (geo.jogo && (!cheia || vert)) caixa(el('borda-jogo'), geo.jogo);
  if (geo.cam) {
    const c = E.cam = el('cam'); caixa(c, geo.cam);
    if (estilo === 'hud') barra(c, 'Sobrevivente');
    if (papel) el('clipe', c);
    if (estilo === 'misto' && !vert) { E.legenda = el('legenda', c); E.legenda.i = img('', '', E.legenda); E.legenda.v = el('', E.legenda, '', 'span'); }
    if (estilo === 'barricada') { E.tabuas = el('tabuas', c); for (let i = 0; i < 6; i++) el('tabua t' + i, E.tabuas); }
  }
  function barra(pai, t) { const b = el('barra', pai); el('', b, t, 'b'); return b; }
  function painel(cls, titulo) { const p = el('j ' + cls); barra(p, titulo); return el('corpo', p); }

  if (!espera && cena !== 'vertical') E.chat = el('lista', painel('chat', 'Chat ao vivo'), null, 'ul');
  if (!espera) {
    const s = el('status'); const n = (cls, rot, icone) => { const c = el('num ' + cls, s); if (icone) img(J + icone, '', c); const v = el('v', c); el('r', c, rot); return v; };
    E.dia = n('dia', 'dia', 'moodles/Status_TemperatureHot.png'); E.mortes = n('mortes', 'mortes', 'moodles/Mood_Dead.png');
    E.humor = el('num humor', s); E.humor.i = img('', '', E.humor); E.humor.v = el('v', E.humor); el('r', E.humor, 'humor do chat');
    const o = el('objetivo'); el('r', o, 'Objetivo'); E.objetivo = el('v', o);
    const d = el('j dica'); barra(d, 'Dica do manual'); E.dica = el('corpo', d);
    if (estilo !== 'hud' || vert || cena === 'conversa') img(LOGO, 'logo');
    if (E.legenda) E.humor.style.display = 'none';
  }
  if (cena === 'embreve' || cena === 'verticalespera') {
    img(LOGO, 'logo'); const t = el('titulo j'); el('sobre', t, 'A live começa em'); E.relogio = el('relogio', t); const o = el('linha', t); el('r', o, 'Hoje: ', 'span'); E.objetivo = el('v', o, null, 'span'); el('chamada', t, 'Fale no chat e entre na horda');
  }
  if (cena === 'volto') {
    img(LOGO, 'logo'); const t = el('titulo j'); el('grande', t, 'Já volto'); E.relogio = el('relogio', t); el('sobre', t, 'Enquanto isso, uma dica do manual'); E.dica = el('dicona', t);
  }
  if (cena === 'fim') {
    img(LOGO, 'logo'); const t = el('titulo j'); el('grande', t, 'Fim da live'); el('sobre', t, 'Obrigado por ficar até aqui. A conversa segue em:');
    const l = el('links', t, null, 'ul'); [['Site', CFG.site], ['Discord', CFG.discord], ['Instagram e TikTok', CFG.instagram]].forEach(([a, b]) => { const i = el('', l, null, 'li'); el('r', i, a, 'span'); el('v', i, b, 'b'); });
    const p = painel('creditos', 'Quem esteve na horda'); E.creditos = el('rolo', p);
  }
  if (['embreve', 'verticalespera'].includes(cena) || (estilo === 'barricada' && ['jogo', 'semcam'].includes(cena))) E.horda = el('horda');
  { const q = el('j enquete'); E.enq = { q, t: barra(q, '').firstChild, c: el('corpo', q) }; q.hidden = true; }
  E.alerta = el('j alerta'); E.alerta.hidden = true; E.morte = el('morte'); E.morte.hidden = true;

  // ---------- estado ----------
  let S = { dia: 1, mortes: 0, objetivo: CFG.objetivo, fim: 0, humor: null, enquete: null, tabuas: 2, nomes: [], estilo };
  function aplica(n) {
    S = { ...S, ...n };
    if (!demo && !Q.get('estilo') && n.estilo && n.estilo !== estilo) return location.reload();
    if (E.dia) E.dia.textContent = S.dia;
    if (E.mortes) { E.mortes.replaceChildren(); if (papel && S.mortes > 0 && S.mortes <= 15) for (let i = 0; i < S.mortes; i += 5) { const g = el('riscos', E.mortes); for (let k = 0; k < Math.min(5, S.mortes - i); k++) el('', g, null, 'i'); } else E.mortes.textContent = S.mortes; }
    if (E.objetivo) E.objetivo.textContent = S.objetivo;
    if (E.humor) { E.humor.hidden = !S.humor; if (S.humor) { E.humor.i.src = `${J}moodles/${S.humor.icone}.png`; E.humor.v.textContent = S.humor.nome; E.humor.dataset.n = S.humor.nivel; } }
    if (E.legenda) { E.legenda.i.hidden = !S.humor; if (S.humor) E.legenda.i.src = `${J}moodles/${S.humor.icone}.png`; E.legenda.v.textContent = S.humor ? 'Chat: ' + S.humor.nome : 'Sobrevivente'; }
    if (E.tabuas) [...E.tabuas.children].forEach((t, i) => { t.hidden = i >= S.tabuas; });
    if (E.creditos) { E.creditos.replaceChildren(); const n2 = S.nomes.length ? S.nomes : ['Chat quietinho hoje']; for (let v = 0; v < (n2.length > 9 ? 2 : 1); v++) n2.forEach(x => el('', E.creditos, x)); E.creditos.classList.toggle('anda', n2.length > 9); E.creditos.style.animationDuration = n2.length * 1.6 + 's'; }
    const e = S.enquete; E.enq.q.hidden = !e;
    if (e) { E.enq.t.textContent = e.pergunta; const c = e.opcoes.map((_, i) => Object.values(e.votos).filter(v => v === i).length), tot = c.reduce((a, b) => a + b, 0);
      E.enq.c.replaceChildren(); e.opcoes.forEach((o, i) => { const l = el('op', E.enq.c); el('k', l, i + 1); el('o', l, o); el('p', l, tot ? Math.round(c[i] / tot * 100) + '%' : '0%'); const b = el('b', l); b.style.width = (tot ? c[i] / tot * 100 : 0) + '%'; }); el('rodape', E.enq.c, `Vote digitando o número · ${tot} voto${tot === 1 ? '' : 's'}`); }
    relogio();
  }
  function relogio() { if (!E.relogio) return; const s = Math.max(0, Math.ceil((S.fim - Date.now()) / 1000)); E.relogio.textContent = s ? `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : cena === 'volto' ? 'Quase lá' : 'Já vai!'; E.relogio.classList.toggle('texto', !s); }

  // ---------- chat e horda ----------
  function chat(m) {
    if (E.chat) { const l = el(m.mod ? 'mod' : '', E.chat, null, 'li'); el('', l, m.nome, 'b'); el('', l, m.texto, 'span'); const alt = () => l.offsetTop + l.offsetHeight - E.chat.firstChild.offsetTop; while (alt() > E.chat.clientHeight - 8 && E.chat.children.length > 1) E.chat.firstChild.remove(); }
    if (E.horda) { fila.push(m); if (fila.length > 6) fila.shift(); }
  }
  const fila = [], horda = []; let ultimoTipo = 0;
  const esc = espera ? (vert ? 1.35 : 1.5) : .8;
  function nasce(m, x) { const d = el('zumbi', E.horda), c = el('corpo-z', d); ultimoTipo = (ultimoTipo + 3) % 8; c.style.backgroundPositionY = -ultimoTipo * 224 + 'px'; c.style.transform = `scale(${esc})`;
    if (m) { const b = el('fala', d); el('', b, m.nome, 'b'); if (!espera) el('', b, m.texto, 'span'); else if (m.texto) el('', b, m.texto.slice(0, 46), 'span'); }
    const z = { d, c, x: x ?? -170 * esc, v: (espera ? 62 : 74) * (.9 + Math.random() * .2), q: Math.floor(Math.random() * 12), larg: m ? 430 : 190 }; z.d.style.transform = `translateX(${z.x}px)`; horda.push(z); return z; }
  let t0 = performance.now(), acc = 0, qf = 0;
  function passo(t) {
    const dt = Math.min(.1, (t - t0) / 1000); t0 = t; acc += dt;
    if (E.horda) {
      const ult = horda[horda.length - 1]; if (fila.length && (!ult || ult.x > ult.larg)) nasce(fila.shift());
      for (let i = horda.length - 1; i >= 0; i--) { const z = horda[i]; z.x += z.v * dt; z.d.style.transform = `translateX(${z.x}px)`; if (z.x > W + 460) { z.d.remove(); horda.splice(i, 1); } }
    }
    if (acc > .095) { acc = 0; qf++; pinta(); }
    requestAnimationFrame(passo);
  }
  function pinta() { if (E.fogo) { const k = qf % 21, [w, h] = E.fogo.tam; E.fogo.style.backgroundPosition = `${-(k % 7) * w}px ${-Math.floor(k / 7) * h}px`; } horda.forEach(z => { z.c.style.backgroundPositionX = -((z.q + qf) % 12) * 160 + 'px'; }); }

  // ---------- acontecimentos ----------
  const som = n => { if (demo) return; const a = new Audio(J + 'sfx/' + n); a.volume = .5; a.play().catch(() => {}); };
  const ICONE = { inscrito: 'items/Item_Hammer.png', membro: 'moodles/Mood_Happy.png', apoio: 'moodles/Status_Hunger.png', raid: 'moodles/Mood_Zombified.png' };
  const alertas = []; let ocupado = false;
  function alerta(a) { alertas.push(a); if (!ocupado) proximo(); }
  function proximo() { const a = alertas.shift(); if (!a) { ocupado = false; return; } ocupado = true; const q = E.alerta; q.replaceChildren(); img(J + (ICONE[a.categoria] || ICONE.inscrito), '', q); const t = el('t', q); el('', t, a.nome, 'b'); el('', t, a.frase, 'span'); if (a.texto) el('', t, a.texto.slice(0, 90), 'em');
    q.hidden = false; reinicia(q); som(a.categoria === 'raid' ? 'Jogo B42/zombie_vocal_B_aggro_V2_01.ogg' : 'Jogo B42/object_barricade_plank_place_begin_01.ogg'); setTimeout(() => { q.hidden = true; setTimeout(proximo, 400); }, 6000); }
  let fimMorte;
  function morte(m) { const q = E.morte; q.replaceChildren(); img(J + 'moodles/Mood_Dead.png', '', q); el('grande', q, 'Morte nº ' + m.n); el('sobre', q, m.dia === 1 ? 'Durou 1 dia. Erro anotado no manual.' : `Durou ${m.dia} dias. Erro anotado no manual.`); q.hidden = false; reinicia(q); som('Zumbis/zombiebite.wav'); clearTimeout(fimMorte); fimMorte = setTimeout(() => { q.hidden = true; }, 5500); }
  const reinicia = e => { e.classList.remove('entra'); void e.offsetWidth; e.classList.add('entra'); };
  let nd = Math.floor(Math.random() * CFG.dicas.length); let vez = 0; const some = estilo === 'misto' && ['jogo', 'semcam'].includes(cena);   // no misto a dica aparece 20 s por minuto, para não tapar o jogo
  const trocaDica = () => { if (E.dica) { if (some) E.dica.parentNode.hidden = vez++ % 3 > 0; if (some && E.dica.parentNode.hidden) return; nd = (nd + 1) % CFG.dicas.length; E.dica.textContent = CFG.dicas[nd][1]; } };
  function recebe(m) { if (m.tipo === 'estado') aplica(m.estado); else if (m.tipo === 'chat') chat(m); else if (m.tipo === 'historico') { if (E.chat) E.chat.replaceChildren(); m.lista.forEach(x => E.chat && chat(x)); } else if (m.tipo === 'alerta') alerta(m); else if (m.tipo === 'morte') morte(m); }

  aplica({}); trocaDica(); setInterval(trocaDica, 20000); setInterval(relogio, 250); pinta();
  if (demo) {
    const FALAS = [['ana_rosewood', 'cheguei! qual o objetivo hoje?'], ['Tonho', 'fecha essa cortina homem'], ['marcelo.k', '!humor medo'], ['Bia', 'tem zumbi atrás da casa azul'], ['duda_craft', 'leva a corda de lençol'], ['Caio', 'primeira live, tô gostando'], ['Lia', 'esse taco já era'], ['rafa42', '!clipe'], ['Moderação', 'objetivo atualizado, pessoal', 1], ['Nanda', 'confia que dá pra passar correndo']];
    const agora = Date.now(); aplica({ dia: 12, mortes: 3, objetivo: 'Limpar a rua e fechar a casa azul', fim: agora + (cena === 'volto' ? 252e3 : 468e3), humor: { icone: 'Mood_Panicked', nivel: 3, nome: 'Medo' }, tabuas: 2, nomes: ['ana_rosewood', 'Tonho', 'marcelo.k', 'Bia', 'duda_craft', 'Caio', 'Lia', 'rafa42', 'Nanda', 'Pedro H.', 'Jü', 'velho_do_rio'] });
    let i = 0; const fala = () => { const [nome, texto, mod] = FALAS[i++ % FALAS.length]; return { nome, texto, mod: !!mod }; };
    if (E.chat) for (let k = 0; k < 7; k++) chat(fala()); fila.length = 0;
    if (E.horda) { let x = W - (vert ? 330 : 480); while (x > -100) { nasce(fala(), x); x -= vert ? 440 : 480; } }
    if (!calmo) setInterval(() => chat(fala()), 3600);
    addEventListener('message', e => { if (e.data && e.data.mz) recebe(e.data.mz); });
  } else {
    const c = SEG.obs || { url: 'ws://127.0.0.1:4455' }, obs = new window.Obs(c.url, c.senha);
    obs.on('CustomEvent', d => { if (d.mz) recebe(d.mz); });
    obs.on('pronto', async () => { const r = await obs.pede('GetPersistentData', { realm: 'OBS_WEBSOCKET_DATA_REALM_GLOBAL', slotName: 'manual-zomboid' }).catch(() => ({})); if (r.slotValue) aplica(r.slotValue); obs.pede('BroadcastCustomEvent', { eventData: { mz: { tipo: 'ola' } } }).catch(() => {}); });
    obs.liga();
  }
  if (!calmo) requestAnimationFrame(passo);
}
