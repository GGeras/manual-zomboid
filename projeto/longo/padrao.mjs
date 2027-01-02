// RÉGUA DO SAQUE (canal/longo/padrao-saque.md): o vídeo longo novo não pode ter menos que o saque v16.
// `confere(m)` recebe window.__padrao (motor.js) e devolve a lista de faltas. Chamado pelo conferir.mjs.
// Piso ≈ 3/4 do saque (10:49: 40 fichas, 184 linhas, ver a tabela no doc). Subir o piso quando um longo aprovado superar; nunca baixar.
export const PISO = {
  fichasMin: 3,        // fichas por minuto (saque 3,7)
  linhasMin: 12,       // linhas de dado por minuto (saque 17)
  selosMin: 4,         // ícones do jogo em destaque por minuto
  lugares: 8,          // lugares diferentes (saque 10)
  clipes: 40,          // animações diferentes pedidas
  roupas: 3,           // figurinos diferentes
};

export const ANTERIORES = ['comida', 'modelo'];   // entregues antes da régua

export function confere(m, { excecoes = {} } = {}) {
  if (ANTERIORES.includes(m.id)) return [];
  const min = m.duracao / 60, faltas = [];
  const pede = (id, ok, msg) => { if (!ok && !excecoes[id]) faltas.push(`${id}: ${msg}`); };
  pede('modal', m.estilo === 'texto' && m.fichas > 0, 'sem ficha de dados animada (estilo "texto" + fichas)');
  pede('fichas', m.fichas >= PISO.fichasMin * min, `${m.fichas} fichas em ${min.toFixed(1)} min (piso ${PISO.fichasMin}/min)`);
  pede('linhas', m.linhas >= PISO.linhasMin * min, `${m.linhas} linhas de dado (piso ${PISO.linhasMin}/min)`);
  pede('selos', m.selos >= PISO.selosMin * min, `${m.selos} ícones do jogo em destaque (piso ${PISO.selosMin}/min)`);
  pede('acao', m.acao, 'sem a coreografia antes/durante/depois (antes: jornada)');
  pede('lugares', m.lugares >= PISO.lugares, `${m.lugares} lugares (piso ${PISO.lugares})`);
  pede('animacoes', m.clipes >= PISO.clipes, `${m.clipes} animações diferentes (piso ${PISO.clipes})`);
  pede('roupas', m.roupas >= PISO.roupas, `${m.roupas} figurinos (piso ${PISO.roupas})`);
  return faltas;
}
