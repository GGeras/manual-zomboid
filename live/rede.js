// Conexões: OBS (obs-websocket 5) e Streamer.bot (WebSocket). Reconectam sozinhas.
{
  // SHA-256 próprio: crypto.subtle não existe em toda página aberta pelo OBS
  const sha256 = m => {
    const rot = (x, n) => (x >>> n) | (x << (32 - n)), primos = []; for (let n = 2; primos.length < 64; n++) if (primos.every(p => n % p)) primos.push(n);
    const frac = x => ((x - Math.floor(x)) * 2 ** 32) >>> 0, K = primos.map(p => frac(Math.cbrt(p))), H = primos.slice(0, 8).map(p => frac(Math.sqrt(p)));
    const b = new Uint8Array(((m.length + 8 >> 6) + 1) * 64), v = new DataView(b.buffer), w = new Uint32Array(64); b.set(m); b[m.length] = 128; v.setUint32(b.length - 4, m.length * 8);
    for (let o = 0; o < b.length; o += 64) {
      for (let i = 0; i < 64; i++) w[i] = i < 16 ? v.getUint32(o + i * 4) : w[i - 16] + w[i - 7] + (rot(w[i - 15], 7) ^ rot(w[i - 15], 18) ^ w[i - 15] >>> 3) + (rot(w[i - 2], 17) ^ rot(w[i - 2], 19) ^ w[i - 2] >>> 10);
      let [a, c, d, e, f, g, h, j] = H;
      for (let i = 0; i < 64; i++) { const t = (j + (rot(f, 6) ^ rot(f, 11) ^ rot(f, 25)) + (f & g ^ ~f & h) + K[i] + w[i]) | 0, u = ((rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + (a & c ^ a & d ^ c & d)) | 0; j = h; h = g; g = f; f = (e + t) | 0; e = d; d = c; c = a; a = (t + u) | 0; }
      [a, c, d, e, f, g, h, j].forEach((x, i) => { H[i] = (H[i] + x) >>> 0; });
    }
    const r = new DataView(new ArrayBuffer(32)); H.forEach((x, i) => r.setUint32(i * 4, x)); return new Uint8Array(r.buffer);
  };
  const b64 = s => btoa(String.fromCharCode(...sha256(new TextEncoder().encode(s))));
  const prova = window.provaSenha = (senha, a) => b64(b64(senha + a.salt) + a.challenge);

  class Ligacao {
    constructor(url, senha) { this.url = url; this.senha = senha || ''; this.pronto = false; this.n = 0; this.espera = new Map(); this.ouvintes = {}; this.erro = ''; }
    on(ev, fn) { (this.ouvintes[ev] ||= []).push(fn); return this; }
    emite(ev, d) { (this.ouvintes[ev] || []).forEach(f => f(d)); }
    liga() {
      let w; try { w = this.ws = new WebSocket(this.url); } catch (e) { this.erro = String(e); return; }
      w.onmessage = e => this.recebe(JSON.parse(e.data)).catch(x => { this.erro = String(x); this.emite('estado'); });
      w.onclose = e => {
        this.pronto = false; this.erro = e.code === 4009 ? 'senha errada' : this.erro || 'sem conexão';
        this.espera.forEach(p => p.nao(new Error('conexão caiu'))); this.espera.clear();
        this.emite('estado'); setTimeout(() => this.liga(), 3000);
      };
    }
    entrou() { this.pronto = true; this.erro = ''; this.emite('estado'); this.emite('pronto'); }
    manda(o) { this.ws.send(JSON.stringify(o)); }
    promessa(id, envia) {
      return new Promise((sim, nao) => { if (!this.pronto) return nao(new Error('sem conexão')); this.espera.set(id, { sim, nao }); envia(); });
    }
    resolve(id, ok, valor, erro) { const p = this.espera.get(id); if (!p) return; this.espera.delete(id); ok ? p.sim(valor) : p.nao(Object.assign(new Error(erro.texto), erro)); }
  }

  window.Obs = class extends Ligacao {
    async recebe({ op, d }) {
      if (op === 0) this.manda({ op: 1, d: { rpcVersion: 1, ...(d.authentication ? { authentication: prova(this.senha, d.authentication) } : {}) } });
      else if (op === 2) this.entrou();
      else if (op === 5) this.emite(d.eventType, d.eventData || {});
      else if (op === 7) this.resolve(d.requestId, d.requestStatus.result, d.responseData || {}, { texto: `${d.requestType}: ${d.requestStatus.comment || d.requestStatus.code}`, codigo: d.requestStatus.code });
    }
    pede(requestType, requestData = {}) { const requestId = 'r' + ++this.n; return this.promessa(requestId, () => this.manda({ op: 6, d: { requestType, requestId, requestData } })); }
  };

  window.Bot = class extends Ligacao {
    async recebe(m) {
      if (m.request === 'Hello') {
        if (m.authentication) this.manda({ request: 'Authenticate', id: 'auth', authentication: prova(this.senha, m.authentication) }); else this.assina();
      } else if (m.id === 'auth') { if (m.status === 'ok') { this.autenticado = true; this.assina(); } else { this.erro = 'senha errada'; this.emite('estado'); } }
      else if (m.event && m.event.source) this.emite('evento', { fonte: m.event.source, tipo: m.event.type, dados: m.data || {} });
      else if (m.id) this.resolve(m.id, m.status === 'ok', m, { texto: m.error || 'erro no Streamer.bot' });
    }
    assina() {
      this.entrou();
      this.pede('Subscribe', { events: {
        YouTube: ['Message', 'SuperChat', 'SuperSticker', 'NewSponsor', 'MemberMileStone', 'MembershipGift', 'NewSubscriber'],
        Twitch: ['ChatMessage', 'Follow', 'Sub', 'ReSub', 'GiftSub', 'GiftBomb', 'Cheer', 'Raid'],
      } }).catch(e => { this.erro = e.message; this.emite('estado'); });
    }
    pede(request, dados = {}) { const id = 'b' + ++this.n; return this.promessa(id, () => this.manda({ request, id, ...dados })); }
    fala(plataforma, message) { return this.pede('SendMessage', { platform: plataforma, message, bot: true, internal: true }); }
  };

  // Social Stream Ninja: chat de todas as redes num canal só (no app: "remote API control" e "Send chat messages to API server").
  const sessaoNinja = window.sessaoNinja = t => { const s = String(t || '').trim(), m = s.match(/[?&]session=([\w-]+)/); return m ? m[1] : /^[\w-]+$/.test(s) ? s : ''; };
  window.Ninja = class extends Ligacao {
    constructor(sessao) { super(''); this.troca(sessao); }
    troca(sessao) { this.sessao = sessaoNinja(sessao); this.url = `wss://io.socialstream.ninja/join/${this.sessao}/4`; this.pronto = false; this.erro = ''; if (this.ws) { this.ws.onclose = this.ws.onmessage = this.ws.onopen = null; this.ws.close(); this.ws = null; } }
    liga() { if (!this.sessao) return; super.liga(); if (this.ws) this.ws.onopen = () => this.entrou(); }
    async recebe(m) { const chat = window.traduzNinja(m); if (chat) this.emite('chat', chat); }
  };
  const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
  // a mensagem pode vir em HTML (emotes): vira texto puro, com o nome do emote no lugar da imagem
  const puro = h => String(h).replace(/<img\b[^>]*?\balt="([^"]*)"[^>]*>/gi, ' $1 ').replace(/<[^>]*>/g, '').replace(/&(#x?[\da-f]+|\w+);/gi, (t, e) => e[0] !== '#' ? ENT[e] ?? t : String.fromCodePoint(Math.min(0x10ffff, parseInt(e.slice(e[1] === 'x' ? 2 : 1), e[1] === 'x' ? 16 : 10) || 32))).replace(/\s+/g, ' ').trim();
  window.traduzNinja = m => {
    if (!m || !m.chatname || !m.chatmessage || m.event || m.private) return null;
    const texto = m.textonly ? String(m.chatmessage) : puro(m.chatmessage);
    return texto ? { plataforma: String(m.type || '').toLowerCase(), nome: String(m.chatname), texto, bot: !!m.bot, mod: !!(m.moderator || m.admin) } : null;
  };

  // Evento do Streamer.bot → { chat } ou { alerta }. Leitura tolerante: cada plataforma dá nomes diferentes aos campos.
  window.traduzEvento = ({ fonte, tipo, dados: d }) => {
    const m = d.message && typeof d.message === 'object' ? d.message : {}, u = d.user && typeof d.user === 'object' ? d.user : {};
    const nome = d.isAnonymous || m.isAnonymous ? 'Anônimo' : u.name || u.displayName || u.login || m.displayName || d.displayName || d.userName || d.user_name || d.from_broadcaster_user_name || 'Alguém';
    const texto = typeof d.message === 'string' ? d.message : m.message || m.text || d.text || '';
    const plataforma = fonte.toLowerCase();
    if (tipo === 'Message' || tipo === 'ChatMessage') return { chat: { plataforma, nome, texto, bot: !!(m.internal || d.internal), mod: !!(u.isModerator || u.isOwner || u.isBroadcaster || (m.role || u.role || d.role || 0) >= 3) } };
    const qtd = d.amount || d.formattedAmount || d.bits || m.bits || '';
    const A = { NewSubscriber: ['inscrito', 'se inscreveu'], Follow: ['inscrito', 'está seguindo'], NewSponsor: ['membro', 'virou membro'], Sub: ['membro', 'virou sub'], ReSub: ['membro', d.cumulativeMonths ? `é sub há ${d.cumulativeMonths} meses` : 'renovou o sub'],
      MemberMileStone: ['membro', 'segue como membro'], MembershipGift: ['membro', 'deu assinaturas'], GiftSub: ['membro', 'deu um sub' + (d.recipientDisplayName ? ' para ' + d.recipientDisplayName : '')], GiftBomb: ['membro', `deu ${d.gifts || d.total || 'vários'} subs`],
      SuperChat: ['apoio', 'mandou ' + (qtd || 'um Super Chat')], SuperSticker: ['apoio', 'mandou ' + (qtd || 'um Super Sticker')], Cheer: ['apoio', `mandou ${qtd} bits`], Raid: ['raid', d.viewers ? `chegou com uma horda de ${d.viewers}` : 'chegou com a horda'] }[tipo];
    if (tipo === 'GiftSub' && d.fromSubBomb) return null;   // o pacote já vira um alerta só (GiftBomb)
    return A ? { alerta: { tipo: A[0], nome, frase: A[1], texto } } : null;
  };
}
