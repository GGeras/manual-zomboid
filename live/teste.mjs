// node live/teste.mjs — comandos, dicas (todas com fato validado) e leitura dos eventos do chat
import fs from 'node:fs'; import { createHash } from 'node:crypto'; import vm from 'node:vm'; import assert from 'node:assert/strict'; import { fileURLToPath } from 'node:url'; import path from 'node:path';
const D = path.dirname(fileURLToPath(import.meta.url)), w = {}; w.window = w; const ctx = vm.createContext(Object.assign(w, { console, btoa, TextEncoder, WebSocket: class {}, setTimeout }));
for (const f of ['config.js', 'rede.js', 'comandos.js']) vm.runInContext(fs.readFileSync(path.join(D, f), 'utf8'), ctx);
const L = w.LIVE, fatos = JSON.parse(fs.readFileSync(path.join(D, '../projeto/pipeline/fatos.json'), 'utf8')).fatos;
for (const [id] of L.dicas) assert.ok(fatos[id], `dica sem fato validado: ${id}`);
const novo = () => { let t = 1e6; const falas = [], eventos = [], clipes = [], cenas = [], estado = { dia: 5, mortes: 2, objetivo: 'x', inicio: 1e6 - 65 * 6e4, enquete: null, humor: null };
  const m = w.criaMotor({ cfg: L, estado, responde: x => falas.push(x), emite: e => eventos.push(e), muda: n => Object.assign(estado, n), cena: k => cenas.push(k), clipe: q => clipes.push(q), agora: () => t });
  return { m, estado, falas, eventos, clipes, cenas, passa: s => { t += s * 1e3; }, diz: (texto, nome = 'ana', mod = false) => m.chat({ nome, texto, mod }) }; };
const casos = {
  'senha do OBS e do Streamer.bot'() { const h = s => createHash('sha256').update(s).digest('base64'); for (const s of ['', 'abc', 'ação', 'x'.repeat(55), 'y'.repeat(64), 'z'.repeat(200)]) assert.equal(w.provaSenha(s, { salt: 'sal', challenge: 'desafio' }), h(h(s + 'sal') + 'desafio')); },
  'resposta e espera'() { const a = novo(); assert.equal(a.diz('!discord'), 'discord'); assert.match(a.falas[0], /https:\/\/discord\.gg/); assert.equal(a.diz('!discord'), 'espera'); a.passa(21); assert.equal(a.diz('!DISCORD'), 'discord'); },
  'tempo no ar'() { const a = novo(); a.diz('!tempo'); assert.equal(a.falas[0], 'No ar há 1 h 5 min'); },
  'morreu é só de moderador'() { const a = novo(); assert.equal(a.diz('!morreu'), 'negado'); assert.equal(a.estado.mortes, 2); a.diz('!morreu', 'mod', true); assert.equal(a.estado.mortes, 3); assert.equal(a.estado.dia, 1); assert.equal(a.eventos[0].n, 3); assert.equal(a.eventos[0].dia, 5); assert.equal(a.clipes.length, 1); },
  'cena'() { const a = novo(); a.diz('!cena já volto', 'm', true); assert.equal(a.cenas.length, 0); a.diz('!cena volto', 'm', true); assert.deepEqual(a.cenas, ['volto']); },
  'enquete: um voto por pessoa'() { const a = novo(); a.diz('!enquete Onde? | Casa | Posto', 'm', true); a.diz('1', 'ana'); a.diz('2', 'ana'); a.diz('2', 'bia'); a.diz('3', 'caio'); a.diz('1', '__proto__'); assert.deepEqual([...a.m.contagem(a.estado.enquete)], [1, 2]); a.diz('!fimenquete', 'm', true); assert.equal(a.falas.at(-1), 'Venceu: Posto (2 de 3)'); assert.equal(a.estado.enquete, null); },
  'humor sobe de nível e expira'() { const a = novo(); for (const n of ['a', 'b', 'c']) a.diz('!humor medo', n); assert.equal(a.estado.humor.nome, 'Em Alerta'); a.diz('!humor constructor', 'z'); assert.equal(a.estado.humor.nome, 'Em Alerta'); a.passa(301); a.m.tique(); assert.equal(a.estado.humor, null); },
  'aviso só com chat andando'() { const a = novo(); a.passa(800); a.m.tique(); assert.equal(a.falas.length, 0); for (let i = 0; i < 6; i++) a.diz('oi'); a.m.tique(); assert.equal(a.falas.length, 1); a.m.tique(); assert.equal(a.falas.length, 1); },
  'nenhuma resposta sai com {chave} sem trocar'() { for (const c of L.comandos.filter(c => c.resposta)) { const a = novo(); a.diz('!' + c.nomes[0]); assert.ok(a.falas[0] && !/[{}]/.test(a.falas[0]) && a.falas[0].length <= 200, c.nomes[0] + ': ' + a.falas[0]); } },
  'eventos do YouTube e da Twitch'() { const t = w.traduzEvento; const y = t({ fonte: 'YouTube', tipo: 'Message', dados: { user: { name: 'Ana', isOwner: true }, message: 'oi' } }).chat; assert.deepEqual([y.nome, y.texto, y.mod, y.plataforma], ['Ana', 'oi', true, 'youtube']);
    const c = t({ fonte: 'Twitch', tipo: 'ChatMessage', dados: { message: { displayName: 'Bia', message: 'e aí', role: 1 } } }).chat; assert.deepEqual([c.nome, c.texto, c.mod], ['Bia', 'e aí', false]);
    assert.equal(t({ fonte: 'Twitch', tipo: 'Follow', dados: { user_name: 'Caio' } }).alerta.nome, 'Caio'); assert.equal(t({ fonte: 'YouTube', tipo: 'SuperChat', dados: { user: { name: 'Lia' }, amount: 'R$ 5,00', message: 'boa' } }).alerta.frase, 'mandou R$ 5,00');
    assert.equal(t({ fonte: 'Twitch', tipo: 'Raid', dados: { from_broadcaster_user_name: 'Rui', viewers: 30 } }).alerta.frase, 'chegou com uma horda de 30'); assert.equal(t({ fonte: 'Twitch', tipo: 'GiftSub', dados: { displayName: 'Eva', fromSubBomb: true } }), null); assert.equal(t({ fonte: 'Twitch', tipo: 'Cheer', dados: { displayName: 'Eva', bits: 50, message: 'Cheer50' } }).alerta.frase, 'mandou 50 bits'); },
};
let ruim = 0; for (const [n, f] of Object.entries(casos)) try { f(); console.log('ok   ', n); } catch (e) { ruim++; console.log('FALHA', n, '\n     ', e.message); }
process.exit(ruim ? 1 : 0);
