// Motor de comandos: sem rede e sem tela, para poder ser testado (teste.mjs). O painel liga as saídas dele ao OBS e ao chat.
window.criaMotor = ({ cfg, estado, responde, emite, muda, cena, clipe, agora = () => Date.now(), sorteia = Math.random }) => {
  const ultimo = {}, votosHumor = new Map(); let mensagens = 0, proximoAviso = 0, avisoEm = agora(), ultimaDica = -1;
  const limpa = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const dica = () => { let i; do i = Math.floor(sorteia() * cfg.dicas.length); while (i === ultimaDica && cfg.dicas.length > 1); ultimaDica = i; return cfg.dicas[i][1]; };
  const tempo = () => { if (!estado.inicio) return 'poucos segundos'; const m = Math.floor((agora() - estado.inicio) / 6e4); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; };
  const lista = () => cfg.comandos.filter(c => c.quem !== 'mod').map(c => '!' + c.nomes[0]).join(' ');
  const V = { dia: () => estado.dia, mortes: () => estado.mortes, objetivo: () => estado.objetivo, tempo, dica, lista };
  const texto = (t, nome) => t.replace(/\{(\w+)\}/g, (x, k) => k === 'nome' ? nome : V[k] ? V[k]() : cfg[k] ?? x);

  const acoes = {
    morreu() { const dia = estado.dia; muda({ mortes: estado.mortes + 1, dia: 1 }); emite({ tipo: 'morte', n: estado.mortes, dia }); clipe('morte ' + estado.mortes); },
    dia(a) { const n = parseInt(a, 10); if (!(n > 0 && n < 100000)) return false; muda({ dia: n }); },
    objetivo(a) { if (!a) return false; muda({ objetivo: a.slice(0, 70) }); },
    cena(a) { const k = limpa(a).replace(/\s/g, ''); if (!window.CENAS.some(c => c[0] === k)) return false; cena(k); },
    cronometro(a) { const n = parseFloat(a.replace(',', '.')); if (!(n >= 0 && n <= 180)) return false; muda({ fim: agora() + n * 6e4 }); },
    enquete(a) { const [pergunta, ...op] = a.split('|').map(s => s.trim()).filter(Boolean); if (op.length < 2 || op.length > 4) return false; muda({ enquete: { pergunta: pergunta.slice(0, 80), opcoes: op.map(o => o.slice(0, 40)), votos: {} } }); },
    fimenquete() { const e = estado.enquete; if (!e) return false; const c = contagem(e), m = Math.max(...c); const v = e.opcoes.filter((_, i) => c[i] === m); responde(!m ? 'Enquete encerrada sem votos.' : v.length > 1 ? `Empate: ${v.join(' e ')} (${m})` : `Venceu: ${v[0]} (${m} de ${c.reduce((x, y) => x + y, 0)})`); muda({ enquete: null }); },
    clipe(a, nome) { clipe(nome); },
    humor(a, nome) {
      const k = limpa(a); if (!Object.hasOwn(cfg.humores, k)) return false;
      votosHumor.set(nome, { k, t: agora() }); atualizaHumor();
    },
  };
  function atualizaHumor() {   // vale o voto dos últimos 5 minutos; 1, 3, 6 e 10 votos = níveis 1 a 4 do moodle
    const c = {}; votosHumor.forEach((v, n) => { if (agora() - v.t > 3e5) votosHumor.delete(n); else c[v.k] = (c[v.k] || 0) + 1; });
    const [k, n] = Object.entries(c).sort((a, b) => b[1] - a[1])[0] || [];
    const novo = k ? { icone: cfg.humores[k][0], nivel: n >= 10 ? 4 : n >= 6 ? 3 : n >= 3 ? 2 : 1 } : null; if (novo) novo.nome = cfg.humores[k][1][novo.nivel - 1];
    if (JSON.stringify(novo) !== JSON.stringify(estado.humor)) muda({ humor: novo });
  }
  const contagem = e => e.opcoes.map((_, i) => Object.values(e.votos).filter(v => v === i).length);

  return {
    acoes, contagem, dica,
    chat({ nome, texto: t, mod }) {
      t = t.trim();
      const e = estado.enquete, voto = /^[1-4]$/.test(t) ? +t - 1 : -1;
      if (e && voto >= 0 && voto < e.opcoes.length) { muda({ enquete: { ...e, votos: { ...e.votos, ['u:' + nome]: voto } } }); return 'voto'; }
      mensagens++;
      const m = t.match(/^!(\S+)\s*(.*)$/s); if (!m) return null;
      const n = limpa(m[1]), c = cfg.comandos.find(x => x.nomes.includes(n)); if (!c) return null;
      if (c.quem === 'mod' && !mod) return 'negado';
      if (!mod && c.espera && agora() - (ultimo[c.nomes[0]] ?? -1e12) < c.espera * 1e3) return 'espera';
      ultimo[c.nomes[0]] = agora();
      if (c.acao && acoes[c.acao](m[2].trim(), nome) === false) { if (c.uso) responde('Use assim: ' + c.uso); return 'uso'; }
      if (c.resposta) responde(texto(c.resposta, nome));
      return c.nomes[0];
    },
    tique() {   // o painel chama a cada segundo
      atualizaHumor(); const a = cfg.avisos;
      if (agora() - avisoEm >= a.cadaMin * 6e4 && mensagens >= a.minMensagens) { responde(texto(a.textos[proximoAviso++ % a.textos.length], '')); avisoEm = agora(); mensagens = 0; }
    },
  };
};
