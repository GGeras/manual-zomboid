// ceu.js — CÉU 360° dos vídeos 3D (Bruno, 13/12). O jogo é isométrico e não tem céu (nenhuma textura de céu em media/):
// por isso o céu é pintado em código, sem arquivo baixado, numa textura equirretangular (2:1) que vira o fundo da cena.
// Cores e nuvens são escolha visual do canal (não são dado do jogo). Catálogo: um item ceu.<id> por entrada de CEUS
// (pipeline/catalogo.py); a Central e a Sandbox usam uma CÓPIA deste arquivo (plataforma/app/src/sandbox/ceu.js; o teste
// ceu.test.ts falha se as duas diferirem: mudou aqui, copie lá).
//
// Uso no vídeo (epX.js):   import { aplicarCeu } from './ceu.js';  aplicarCeu(THREE, scene, 'entardecer');
//   opções: { largura: 2048 (final) | 1024 (rascunho), sol: { azim, elev } (graus; segue o sol da cena) }
// Sem THREE (só a imagem):  pintarCeu(canvas, CEUS.entardecer, { largura: 1024 })
//
// Campos de cada céu (cores em hex; ângulos em graus; azim 0 = norte (-z), 90 = leste (+x)):
//   topo / horizonte / chao: gradiente do zênite ao horizonte e abaixo dele · curva: quanto o horizonte sobe (1 = linear)
//   sol: { azim, elev, cor, disco (tamanho em graus), brilho (0..1), halo (0..1) } · lua: idem, sem halo forte
//   nuvens: { cobertura (0..1), cor, sombra, escala, maciez } · estrelas (0..1) · bruma: { cor, altura (graus), forca (0..1) }
export const CEUS = {
  'dia-limpo': { nome: 'Dia limpo', uso: 'manhã/tarde aberta, sol alto',
    topo: '#3f6fae', horizonte: '#b9cfe0', chao: '#6d7a6a', curva: 2.2,
    sol: { azim: 140, elev: 52, cor: '#fff3d6', disco: 1.6, brilho: 1, halo: .35 },
    nuvens: { cobertura: .28, cor: '#f4f4f0', sombra: '#a9b4c2', escala: 2.4, maciez: .22 }, estrelas: 0,
    bruma: { cor: '#d6dfe6', altura: 8, forca: .45 } },
  'dia-nublado': { nome: 'Dia nublado', uso: 'céu fechado, luz chapada',
    topo: '#7d8792', horizonte: '#c3c8cb', chao: '#5f655e', curva: 1.6,
    sol: { azim: 150, elev: 40, cor: '#eef0ee', disco: 0, brilho: .25, halo: .5 },
    nuvens: { cobertura: .78, cor: '#c9ccce', sombra: '#7f868d', escala: 1.8, maciez: .35 }, estrelas: 0,
    bruma: { cor: '#c6cacc', altura: 12, forca: .6 } },
  chuva: { nome: 'Chuva pesada', uso: 'tempestade (curta "Perdido na mata": look chuva-fria)',
    topo: '#3c4248', horizonte: '#7e868b', chao: '#3a3f3a', curva: 1.4,
    sol: { azim: 160, elev: 30, cor: '#d0d6da', disco: 0, brilho: .12, halo: .4 },
    nuvens: { cobertura: .92, cor: '#6d757b', sombra: '#2f353a', escala: 1.5, maciez: .45 }, estrelas: 0,
    bruma: { cor: '#8b9296', altura: 16, forca: .75 } },
  entardecer: { nome: 'Entardecer', uso: 'sol baixo, laranja no horizonte',
    topo: '#2f3f6a', horizonte: '#e59a5c', chao: '#4a3e36', curva: 2.6,
    sol: { azim: 265, elev: 6, cor: '#ffb070', disco: 2.2, brilho: 1, halo: .8 },
    nuvens: { cobertura: .34, cor: '#f2a578', sombra: '#5b4a5e', escala: 2.6, maciez: .2 }, estrelas: 0,
    bruma: { cor: '#e9a978', altura: 7, forca: .55 } },
  amanhecer: { nome: 'Amanhecer', uso: 'primeira luz, frio e rosado',
    topo: '#38507a', horizonte: '#e8b9a4', chao: '#4d4a47', curva: 2.4,
    sol: { azim: 85, elev: 3, cor: '#ffd2b0', disco: 2, brilho: .9, halo: .7 },
    nuvens: { cobertura: .25, cor: '#f0c3b6', sombra: '#6c6a80', escala: 2.8, maciez: .2 }, estrelas: .15,
    bruma: { cor: '#e3c4bb', altura: 10, forca: .6 } },
  'noite-lua': { nome: 'Noite com lua', uso: 'noite clara, lua cheia',
    topo: '#070b18', horizonte: '#1d2840', chao: '#0b0d10', curva: 1.8,
    sol: { azim: 200, elev: 38, cor: '#dfe6ff', disco: 1.4, brilho: .55, halo: .3, lua: true },
    nuvens: { cobertura: .22, cor: '#3a4660', sombra: '#0d1220', escala: 2.4, maciez: .3 }, estrelas: .8,
    bruma: { cor: '#1b2335', altura: 6, forca: .5 } },
  'noite-escura': { nome: 'Noite escura', uso: 'noite fechada, sem lua (terror)',
    topo: '#030407', horizonte: '#0d1118', chao: '#050506', curva: 1.5,
    sol: { azim: 0, elev: -30, cor: '#000000', disco: 0, brilho: 0, halo: 0 },
    nuvens: { cobertura: .55, cor: '#141923', sombra: '#050608', escala: 2, maciez: .4 }, estrelas: .35,
    bruma: { cor: '#0c0f14', altura: 8, forca: .6 } },
};

const hex = (s) => { const n = parseInt(s.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const suave = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const RAD = Math.PI / 180;

// ruído de valor 3D com semente fixa: a imagem é sempre a mesma (render repetível) e não tem emenda (é sobre a esfera)
function hash3(x, y, z) { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
function ruido(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), xf = x - xi, yf = y - yi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
  const l = (a, b, t) => a + (b - a) * t;
  const c = (dx, dy, dz) => hash3(xi + dx, yi + dy, zi + dz);
  return l(l(l(c(0, 0, 0), c(1, 0, 0), u), l(c(0, 1, 0), c(1, 1, 0), u), v), l(l(c(0, 0, 1), c(1, 0, 1), u), l(c(0, 1, 1), c(1, 1, 1), u), v), w);
}
const fbm = (x, y, z) => { let s = 0, a = .5, f = 1; for (let i = 0; i < 5; i++) { s += a * ruido(x * f, y * f, z * f); f *= 2.03; a *= .5; } return s / .97; };

/** Direção do sol/lua (x leste, y cima, z sul) a partir de azim/elev em graus. */
export function direcao(azim, elev) { const a = azim * RAD, e = elev * RAD; return [Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e)]; }

/**
 * Pinta o céu numa tela 2D (equirretangular, largura = 2 × altura). `c` é uma entrada de CEUS.
 * op.sol = { azim, elev } troca a posição do sol (a Sandbox passa o sol da hora da cena). Devolve a própria tela.
 */
export function pintarCeu(tela, c, op = {}) {
  const W = op.largura || 1024, H = W / 2;
  tela.width = W; tela.height = H;
  const ctx = tela.getContext('2d'), img = ctx.createImageData(W, H), px = img.data;
  const topo = hex(c.topo), hor = hex(c.horizonte), chao = hex(c.chao);
  const s = { ...c.sol, ...(op.sol || {}) }, S = direcao(s.azim, s.elev), solCor = hex(s.cor);
  const N = c.nuvens || { cobertura: 0 }, nCor = hex(N.cor || '#ffffff'), nSom = hex(N.sombra || '#888888');
  const B = c.bruma || { forca: 0, altura: 1, cor: c.horizonte }, bCor = hex(B.cor);
  const cosDisco = Math.cos((s.disco || 0) * RAD / 2), luzSol = clamp(s.brilho ?? 1) * clamp(0.25 + S[1] * 3);
  for (let j = 0; j < H; j++) {
    const elev = (0.5 - (j + .5) / H) * Math.PI, ce = Math.cos(elev), y = Math.sin(elev);
    for (let i = 0; i < W; i++) {
      const az = ((i + .5) / W) * 2 * Math.PI, x = Math.sin(az) * ce, z = -Math.cos(az) * ce;
      let cor;
      if (y >= 0) cor = mix(hor, topo, Math.pow(y, 1 / (c.curva || 2)));
      else cor = mix(hor, chao, clamp(Math.pow(-y * 4, .6)));
      // sol: halo largo (atmosfera) + disco
      const d = x * S[0] + y * S[1] + z * S[2];
      if (luzSol > 0) {
        const halo = (s.halo || 0) * luzSol * (Math.pow(clamp(d), 8) * .55 + Math.pow(clamp(d), 64) * .45);
        cor = mix(cor, solCor, clamp(halo));
      }
      // nuvens: só acima do horizonte, achatadas como uma camada (projeção pelo y)
      if (N.cobertura > 0 && y > -0.02) {
        const k = 1 / (y + .3), e = N.escala || 2;   // camada achatada; perto do horizonte a escala não explode (nuvem picotada)
        const n = fbm(x * k * e + 11.3, y * 2.1 * e, z * k * e - 7.7);
        const lim = 1 - N.cobertura, mz = N.maciez || .25;
        const dens = suave(lim - mz * .5, lim + mz * .5, n) * suave(0, .16, y);
        if (dens > 0) {
          const ilum = clamp(.55 + .45 * d) * (luzSol > 0 ? 1 : .6);
          const nc = mix(nSom, nCor, ilum);
          cor = mix(cor, nc, clamp(dens * .92));
          // borda acesa pelo sol (contraluz)
          if (luzSol > 0) cor = mix(cor, solCor, clamp(dens * (1 - dens) * 1.6 * Math.pow(clamp(d), 12) * luzSol));
        }
        // disco do sol atrás da nuvem
        if (s.disco > 0 && d > cosDisco) cor = mix(cor, s.lua ? [236, 240, 255] : [255, 252, 240], clamp(luzSol * (1 - dens * .9)));
      } else if (s.disco > 0 && d > cosDisco) cor = mix(cor, s.lua ? [236, 240, 255] : [255, 252, 240], luzSol);
      // estrelas: pontos fixos, somem perto do horizonte e atrás das nuvens
      if (c.estrelas > 0 && y > .05) {
        const h = hash3(Math.floor(az * 260), Math.floor(elev * 260), 3);
        if (h > 1 - .004 * c.estrelas) cor = mix(cor, [235, 238, 255], clamp((y - .05) * 3) * (.4 + .6 * hash3(i, j, 9)));
      }
      // bruma no horizonte
      if (B.forca > 0) cor = mix(cor, bCor, B.forca * Math.exp(-Math.abs(y) / Math.max(.01, Math.sin(B.altura * RAD))));
      const p = (j * W + i) * 4;
      px[p] = cor[0]; px[p + 1] = cor[1]; px[p + 2] = cor[2]; px[p + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return tela;
}

/** Textura do céu para o THREE do chamador (o vídeo e a Central usam builds diferentes do three). */
export function texturaCeu(THREE, id, op = {}) {
  const c = typeof id === 'string' ? CEUS[id] : id;
  if (!c) throw new Error('céu desconhecido: ' + id);
  const tela = pintarCeu(op.tela || document.createElement('canvas'), c, op);
  const t = new THREE.CanvasTexture(tela);
  t.mapping = THREE.EquirectangularReflectionMapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Põe o céu como fundo da cena (a neblina da cena continua por cima dos objetos). Devolve a textura. */
export function aplicarCeu(THREE, scene, id, op = {}) {
  const t = texturaCeu(THREE, id, op);
  if (scene.background && scene.background.isTexture) scene.background.dispose();
  scene.background = t;
  return t;
}
