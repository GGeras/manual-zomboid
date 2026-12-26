// Monta no OBS a coleção de cenas inteira. Pode rodar de novo: o que já existe é mantido (câmera e jogo escolhidos ficam), só posição e molduras são refeitas.
window.montaObs = async (obs, { estilo, vertical, base, diz }) => {
  const P = (t, d) => obs.pede(t, d), VAI = async (t, d) => { try { return await P(t, d); } catch (e) { diz(e.message, true); return null; } };
  const W = vertical ? 1080 : 1920, H = vertical ? 1920 : 1080, COL = vertical ? 'Manual Zomboid Vertical' : 'Manual Zomboid';
  const v = await P('GetVersion'), win = v.platform === 'windows' || /windows/i.test(v.platformDescription || '');
  const col = await P('GetSceneCollectionList');
  if (!col.sceneCollections.includes(COL)) await P('CreateSceneCollection', { sceneCollectionName: COL }); else if (col.currentSceneCollectionName !== COL) await P('SetCurrentSceneCollection', { sceneCollectionName: COL });
  for (let i = 0; i < 40; i++) { const c = await P('GetSceneCollectionList').catch(() => ({})); if (c.currentSceneCollectionName === COL && await P('GetSceneList').catch(() => 0)) break; await new Promise(r => setTimeout(r, 250)); }
  await VAI('SetVideoSettings', { baseWidth: W, baseHeight: H, outputWidth: W, outputHeight: H, fpsNumerator: 60, fpsDenominator: 1 });

  const tipos = (await P('GetInputKindList', { unversioned: false })).inputKinds, acha = (...n) => n.map(x => tipos.find(t => t === x || t.replace(/_v\d+$/, '') === x)).find(Boolean);
  const T = { web: acha('browser_source'), jogo: acha(...(win ? ['game_capture', 'monitor_capture'] : ['xcomposite_input', 'xshm_input', 'screen_capture'])), cam: acha(...(win ? ['dshow_input'] : ['v4l2_input', 'av_capture_input'])), musica: acha('ffmpeg_source') };
  if (!T.web) diz('Este OBS não tem a fonte Navegador: as molduras não entram.', true);
  const CENAS = vertical ? [['verticalespera', '1 Em breve'], ['vertical', '2 Jogo']] : window.CENAS;
  const existentes = new Set((await P('GetSceneList')).scenes.map(s => s.sceneName));
  const entradas = new Set((await P('GetInputList')).inputs.map(i => i.inputName));
  const url = c => new URL(`cena.html?cena=${c}&estilo=${estilo}`, base).href;

  async function poe(cena, nome, tipo, cfg, caixa) {
    if (!tipo) return null;
    const itens = (await P('GetSceneItemList', { sceneName: cena })).sceneItems, ja = itens.find(i => i.sourceName === nome);
    let id = ja && ja.sceneItemId;
    if (id == null) id = (entradas.has(nome) ? await VAI('CreateSceneItem', { sceneName: cena, sourceName: nome }) : await VAI('CreateInput', { sceneName: cena, inputName: nome, inputKind: tipo, inputSettings: cfg }))?.sceneItemId;
    else if (tipo === T.web) await VAI('SetInputSettings', { inputName: nome, inputSettings: cfg });
    if (id == null) return null; entradas.add(nome);
    if (caixa) { const [x, y, w, h] = caixa, t = { positionX: x, positionY: y, alignment: 5, boundsType: 'OBS_BOUNDS_SCALE_OUTER', boundsAlignment: 0, boundsWidth: w, boundsHeight: h };
      await P('SetSceneItemTransform', { sceneName: cena, sceneItemId: id, sceneItemTransform: { ...t, cropToBounds: true } }).catch(() => VAI('SetSceneItemTransform', { sceneName: cena, sceneItemId: id, sceneItemTransform: t })); }
    return id;
  }
  for (const [c, nome] of CENAS) {
    if (!existentes.has(nome)) await VAI('CreateScene', { sceneName: nome });
    const g = c === 'vertical' ? window.GEO[estilo].vertical || window.GEO.vertical : window.GEO[estilo][c] || {}, ordem = [];
    // de baixo para cima. No HUD e no misto o jogo ocupa a tela toda, então a câmera vai por cima dele; nos outros, por baixo, e a moldura esconde a sobra
    const cam = async () => g.cam && ordem.push(await poe(nome, 'Câmera', T.cam, {}, g.cam)), jogo = async () => g.jogo && ordem.push(await poe(nome, 'Jogo', T.jogo, win ? { capture_mode: 'any_fullscreen' } : {}, g.jogo));
    if (['hud', 'misto'].includes(estilo) && !vertical) { await jogo(); await cam(); } else { await cam(); await jogo(); }
    if (['embreve', 'volto', 'fim', 'verticalespera'].includes(c)) await poe(nome, 'Música de espera', T.musica, { is_local_file: true, looping: true, local_file: caminho(new URL('../projeto/assets/music/where_is_everyone.ogg', base)) });
    ordem.push(await poe(nome, 'Moldura ' + nome, T.web, { url: url(c), width: W, height: H, shutdown: true, reroute_audio: true, css: '' }, [0, 0, W, H]));
    const ids = ordem.filter(x => x != null); for (const id of ids) await VAI('SetSceneItemIndex', { sceneName: nome, sceneItemId: id, sceneItemIndex: (await P('GetSceneItemList', { sceneName: nome })).sceneItems.length - 1 });
    diz('Cena pronta: ' + nome);
  }
  if (entradas.has('Música de espera')) await VAI('SetInputVolume', { inputName: 'Música de espera', inputVolumeDb: -8 });
  // microfone: sem ruído, sem grito estourado
  const mic = (await P('GetSpecialInputs')).mic1;
  if (mic) { const tem = (await P('GetSourceFilterList', { sourceName: mic })).filters.map(f => f.filterName);
    for (const [filterName, filterKind, filterSettings] of [['MZ Ruído', 'noise_suppress_filter_v2', { method: 'rnnoise' }], ['MZ Compressor', 'compressor_filter', { ratio: 4, threshold: -20, attack_time: 6, release_time: 80, output_gain: 4 }], ['MZ Limitador', 'limiter_filter', { threshold: -3 }]])
      if (!tem.includes(filterName)) await VAI('CreateSourceFilter', { sourceName: mic, filterName, filterKind, filterSettings }); }
  else diz('Sem microfone no OBS: escolha em Configurações › Áudio e monte de novo.', true);
  const tr = (await P('GetSceneTransitionList')).transitions.find(t => t.transitionKind === 'fade_transition');
  if (tr) { await VAI('SetCurrentSceneTransition', { transitionName: tr.transitionName }); await VAI('SetCurrentSceneTransitionDuration', { transitionDuration: 350 }); }
  await VAI('SetCurrentProgramScene', { sceneName: CENAS[0][1] });
  const vazias = (await P('GetSceneList')).scenes.map(s => s.sceneName).filter(n => !CENAS.some(c => c[1] === n));   // só a cena vazia que o OBS cria sozinho
  for (const n of vazias) if (!existentes.has(n) || /^(Scene|Cena)$/.test(n)) if (!(await P('GetSceneItemList', { sceneName: n })).sceneItems.length) await VAI('RemoveScene', { sceneName: n });
  diz('OBS montado. Falta escolher a webcam na fonte Câmera.');
  function caminho(u) { const p = decodeURIComponent(u.pathname); return win ? p.replace(/^\//, '') : p; }
};
