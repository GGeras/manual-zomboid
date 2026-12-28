// Painel (doca do OBS). É o único que fala com o Streamer.bot e o dono do estado: contadores, cronômetro, enquete e humor.
{
  const CFG = window.LIVE, SEG = window.SEGREDOS || { obs: { url: 'ws://127.0.0.1:4455', senha: '' }, streamerbot: { url: 'ws://127.0.0.1:8080/', senha: '' } };
  const $ = i => document.getElementById(i), SLOT = { realm: 'OBS_WEBSOCKET_DATA_REALM_GLOBAL', slotName: 'manual-zomboid' };
  const estado = { dia: 1, mortes: 0, objetivo: CFG.objetivo, fim: 0, humor: null, enquete: null, nomes: [], inicio: 0, marcas: [] };
  const historico = []; let cenaAtual = '', pronto = false;
  const obs = new window.Obs(SEG.obs.url, SEG.obs.senha), bot = new window.Bot(SEG.streamerbot.url, SEG.streamerbot.senha), ninja = new window.Ninja(localStorage.getItem('mz-ninja'));
  const diz = (t, erro) => { const l = document.createElement('li'); l.textContent = `${new Date().toLocaleTimeString('pt-BR')} ${t}`; if (erro) l.className = 'erro'; $('log').prepend(l); while ($('log').children.length > 80) $('log').lastChild.remove(); };
  const emite = mz => { if (obs.pronto) obs.pede('BroadcastCustomEvent', { eventData: { mz } }).catch(e => diz(e.message, true)); };
  let guarda; function muda(n) { Object.assign(estado, n); desenha(); emite({ tipo: 'estado', estado }); clearTimeout(guarda); guarda = setTimeout(salva, 400); }
  const salva = () => { if (pronto && obs.pronto) obs.pede('SetPersistentData', { ...SLOT, slotValue: estado }).catch(e => { if (e.codigo === 207) guarda = setTimeout(salva, 1500); else diz(e.message, true); }); };   // 207: OBS ocupado trocando de coleção
  let plataforma = CFG.plataforma;
  const responde = t => { diz('Bot: ' + t); if (!bot.pronto) return; if (!bot.autenticado) return diz('O bot só responde no chat com senha ligada no Streamer.bot.', true); bot.fala(plataforma, t.slice(0, 200)).catch(e => diz(e.message, true)); };
  const nomeCena = k => (window.CENAS.find(c => c[0] === k) || [])[1];
  function cena(k) { if (k === 'volto') muda({ fim: Date.now() + CFG.voltaMin * 6e4 }); obs.pede('SetCurrentProgramScene', { sceneName: nomeCena(k) }).catch(e => diz(e.message, true)); }
  async function clipe(quem) {
    const seg = estado.inicio ? Math.floor((Date.now() - estado.inicio) / 1000) : 0, h = [seg / 3600, seg / 60 % 60, seg % 60].map(x => String(Math.floor(x)).padStart(2, '0')).join(':');
    muda({ marcas: [{ t: h, quem }, ...estado.marcas].slice(0, 200) });
    try { await obs.pede('SaveReplayBuffer'); diz('Replay salvo: ' + quem); } catch { diz('Momento anotado. Para salvar o vídeo, ligue o Buffer de replay no OBS.', true); }
  }
  const motor = window.criaMotor({ cfg: CFG, estado, responde, emite, muda, cena, clipe });

  function desenha() {
    $('dia').textContent = estado.dia; $('mortes').textContent = estado.mortes; if (document.activeElement !== $('objetivo')) $('objetivo').value = estado.objetivo;
    $('marcas').replaceChildren(...estado.marcas.slice(0, 30).map(m => { const l = document.createElement('li'); l.textContent = `${m.t} · ${m.quem}`; return l; }));
    [...$('cenas').children].forEach(b => b.classList.toggle('no', b.dataset.n === cenaAtual));
    for (const [id, l, n] of [['lobs', obs, 'OBS'], ['lbot', bot, 'Streamer.bot (alertas e bot)'], ['lninja', ninja, 'Social Stream Ninja (chat)']]) { $(id).classList.toggle('ok', l.pronto); $(id).lastChild.textContent = l.pronto ? n + ' conectado' : `${n}: ${l === ninja && !ninja.sessao ? 'não configurado' : l.erro || 'conectando'}`; }
  }
  const botao = (pai, t, fn, n) => { const b = document.createElement('button'); b.textContent = t; b.onclick = fn; if (n) b.dataset.n = n; $(pai).append(b); };
  window.CENAS.forEach(([k, n]) => botao('cenas', n, () => cena(k), n));
  [['Em breve ' + CFG.esperaMin + ' min', CFG.esperaMin], ['Mais 5 min', '+5'], ['Zerar', 0]].forEach(([t, m]) => botao('crono', t, () => muda({ fim: m === '+5' ? Math.max(estado.fim, Date.now()) + 3e5 : Date.now() + m * 6e4 })));
  const alerta = a => { emite({ ...a, categoria: a.tipo, tipo: 'alerta' }); };
  [['Seguidor', { tipo: 'inscrito', nome: 'Teste', frase: 'está seguindo' }], ['Sub', { tipo: 'membro', nome: 'Teste', frase: 'virou sub' }], ['Bits', { tipo: 'apoio', nome: 'Teste', frase: 'mandou 100 bits', texto: 'boa live!' }], ['Raid', { tipo: 'raid', nome: 'Teste', frase: 'chegou com uma horda de 12' }]].forEach(([t, a]) => botao('testes', t, () => alerta(a)));
  $('dmais').onclick = () => muda({ dia: estado.dia + 1 }); $('dmenos').onclick = () => muda({ dia: Math.max(1, estado.dia - 1) }); $('mmenos').onclick = () => muda({ mortes: Math.max(0, estado.mortes - 1) });
  $('morreu').onclick = () => motor.acoes.morreu(); $('salvaobj').onclick = () => motor.acoes.objetivo($('objetivo').value.trim()); $('clipe').onclick = () => clipe('painel');
  $('abre').onclick = () => { if (motor.acoes.enquete($('enq').value) === false) diz('Enquete: pergunta e de 2 a 4 opções, separadas por |', true); }; $('fecha').onclick = () => motor.acoes.fimenquete();
  const monta = vertical => async () => { if (!obs.pronto) return diz('Conecte o OBS primeiro.', true); diz('Montando…'); try { await window.montaObs(obs, { vertical, base: location.href, diz }); } catch (e) { diz(e.message, true); } };
  $('monta').onclick = monta(false); $('montav').onclick = monta(true);

  obs.on('estado', desenha).on('CurrentProgramSceneChanged', d => { cenaAtual = d.sceneName; desenha(); })
    .on('StreamStateChanged', d => { if (d.outputState === 'OBS_WEBSOCKET_OUTPUT_STARTED') { muda({ inicio: Date.now(), fim: Date.now() + CFG.esperaMin * 6e4, nomes: [], marcas: [] }); obs.pede('StartReplayBuffer').catch(() => diz('Buffer de replay desligado: ligue em Configurações › Saída.', true)); cena('embreve'); } })
    .on('CustomEvent', d => { if (d.mz && d.mz.tipo === 'ola') { emite({ tipo: 'estado', estado }); emite({ tipo: 'historico', lista: historico }); } })
    .on('pronto', async () => { const r = await obs.pede('GetPersistentData', SLOT).catch(() => ({})); if (!pronto && r.slotValue) Object.assign(estado, r.slotValue); pronto = true; const c = await obs.pede('GetCurrentProgramScene').catch(() => ({})); cenaAtual = c.currentProgramSceneName || ''; desenha(); emite({ tipo: 'estado', estado }); });
  let cru = 0;
  bot.on('estado', desenha).on('evento', ev => {
    if (cru++ < 3) diz(`Recebido ${ev.fonte}.${ev.tipo}: ${JSON.stringify(ev.dados).slice(0, 300)}`);
    const r = window.traduzEvento(ev); if (!r) return; if (r.alerta) return alerta(r.alerta);
    if (!ninja.pronto) conversa(r.chat);   // com o Ninja ligado o chat vem só dele, para não repetir
  });
  function conversa(chat) {
    const m = { tipo: 'chat', ...chat }; if (['twitch', 'youtube'].includes(m.plataforma)) plataforma = m.plataforma; historico.push(m); if (historico.length > 25) historico.shift(); emite(m); if (m.bot) return;   // fala do próprio bot aparece, mas não conta como gente
    if (!estado.nomes.includes(m.nome)) muda({ nomes: [...estado.nomes, m.nome].slice(-300) });
    motor.chat(m);
  }
  ninja.on('estado', desenha).on('chat', conversa);
  $('salvaninja').onclick = () => { const s = window.sessaoNinja($('ninja').value); if ($('ninja').value.trim() && !s) return diz('Cole o link da doca do Social Stream Ninja (ou o ID da sessão).', true); localStorage.setItem('mz-ninja', s); $('ninja').value = ''; ninja.troca(s); ninja.liga(); desenha(); diz(s ? 'Chat do Social Stream Ninja salvo.' : 'Social Stream Ninja desligado.'); };
  let trocou = 0;
  setInterval(() => { motor.tique(); if (CFG.trocaAoZerar && cenaAtual === nomeCena('embreve') && estado.fim && Date.now() > estado.fim && trocou !== estado.fim) { trocou = estado.fim; cena('jogo'); } }, 1000);
  desenha(); obs.liga(); bot.liga(); ninja.liga();
}
