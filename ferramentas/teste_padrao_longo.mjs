// teste do piso do longo: node ferramentas/teste_padrao_longo.mjs
import assert from 'node:assert';
import { confere } from '../projeto/longo/padrao.mjs';
const saque = { duracao: 649, estilo: 'texto', fichas: 40, linhas: 184, selos: 80, acao: true, lugares: 10, clipes: 70, roupas: 5 };
assert.deepEqual(confere(saque), []);
const pobre = { duracao: 600, estilo: undefined, fichas: 0, linhas: 0, selos: 0, acao: false, lugares: 1, clipes: 3, roupas: 1 };
assert.equal(confere(pobre).length, 8);
assert.equal(confere(pobre, { excecoes: { roupas: 'um dia só' } }).length, 7);
console.log('ok');
