// mistura.mjs — junta ao número de cada quadro o CONTEÚDO das imagens que ele usa (impressao.js só vê o nome). Imagem trocada ou nova
// muda apenas os quadros em que aparece; antes, um resumo de todas as imagens entrava na chave e refazia o vídeo inteiro.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
export function mistura(quadros) { const H = new Map(), de = u => { let h = H.get(u); if (h) return h; const s = crypto.createHash('sha1'); try { const f = decodeURIComponent(new URL(u).pathname).replace(/^\/([A-Za-z]:)/, '$1'); s.update(path.basename(f)); s.update(fs.readFileSync(f)); } catch { s.update(u); } h = s.digest('hex'); H.set(u, h); return h; };
  return quadros.map(([n, imgs]) => imgs.length ? n + '.' + crypto.createHash('sha1').update(imgs.map(de).sort().join()).digest('hex').slice(0, 10) : n); }
