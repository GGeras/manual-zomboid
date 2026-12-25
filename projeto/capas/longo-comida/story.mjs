// Story 9:16 do vídeo longo "O caminho da comida". A partir de projeto/ (depois do gera.mjs e do render final):
//   node capas/longo-comida/story.mjs [--quadros 1,5,12]   → out/longo/entrega/story.mp4 e story.jpg
// Voz e música são as do próprio vídeo final (sem crédito); os tempos das palavras vêm de longo-comida.voz.json.
import fs from 'fs'; import path from 'path'; import { pathToFileURL } from 'url'; import { createRequire } from 'module'; import { execFileSync, spawnSync } from 'child_process';
const require = createRequire(import.meta.url); let chromium; try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('playwright-core')); }
const VIDEO = 'out/longo/o-caminho-da-comida-final.mp4', CAM = 'out/longo/capa', TMP = 'out/longo/story-tmp', SAI = 'out/longo/entrega', FPS = 30;
const ff = a => execFileSync('ffmpeg', ['-v', 'error', '-y', ...a], { stdio: ['ignore', 'inherit', 'inherit'] });
const medida = (entrada, filtro) => +[...spawnSync('ffmpeg', ['-nostats', ...entrada, '-af', filtro, '-f', 'null', '-'], { encoding: 'utf8' }).stderr.matchAll(/I:\s+(-?[\d.]+) LUFS/g)].pop()[1];
const P = JSON.parse(fs.readFileSync('longo-comida.voz.json', 'utf8')).palavras, ini = (f, i) => P[f][i][1];

// áudio: falas 1 e 2 (gancho) + falas 4 e 5 ("o caminho inteiro: plantar, pescar…" e "tudo se liga num ciclo só")
const A = [0, 9.45], B = [13.42, 24.25], d = B[0] - A[1], fala = (f, i) => ini(f, i) - d;
const verbo = (nome, i, src, cx) => ({ nome, a: fala(3, i), src, cx });   // cx = posição do recorte 4:5 no quadro do vídeo (sem o painel da esquerda nem o selo do topo)
const verbos = [verbo('PLANTAR', 7, 55.8, 750), verbo('PESCAR', 8, 175.6, 768), verbo('ARMAR', 9, 251.8, 968), verbo('COLHER', 10, 371.6, 808), verbo('CRIAR', 11, 394.6, 900), verbo('GUARDAR', 13, 574.6, 720)];
const fim = fala(4, 0) - .05;
verbos.forEach((v, i) => { v.b = i + 1 < verbos.length ? verbos[i + 1].a : fim; });
const fimVoz = P[4][P[4].length - 1][2] - d, DUR = Math.min(B[1] - d + .55, fimVoz + 1.15);
const D = { c1: ini(0, 3) - .04, fimAbertura: ini(1, 0) - .1, fimGancho: A[1], fim, dias: ini(0, 8), anos: ini(1, 11), verbos,
  legendas: [['Um repolho colhido', ini(0, 4)], ['apodrece em 4 dias.', ini(0, 6)], ['O mesmo repolho,', ini(1, 0)], ['dentro do pote certo,', ini(1, 3)], ['só apodrece', ini(1, 7)], ['depois de 4 anos.', ini(1, 9)]]
    .map(([s, a], i, l) => ({ s, a: i ? a : 0, b: i + 1 < l.length ? l[i + 1][1] : A[1] })) };

// trechos do vídeo: o título usa a fazenda vista de cima (quadro inteiro); cada verbo, o recorte 4:5
fs.rmSync(TMP, { recursive: true, force: true });
const trecho = (nome, de, dur, filtro) => { const dir = `${TMP}/${nome}`; fs.mkdirSync(dir, { recursive: true }); ff(['-ss', String(de), '-t', String(dur + .3), '-i', VIDEO, '-vf', `fps=${FPS},${filtro}`, '-q:v', '2', `${dir}/%04d.jpg`]); return fs.readdirSync(dir).sort().map(f => `${dir}/${f}`); };
const tTitulo = verbos[0].a - D.fimGancho, qTitulo = trecho('titulo', .2, tTitulo, 'crop=608:1080:656:0,scale=1080:1920:flags=lanczos');
const qVerbos = verbos.map((v, i) => trecho(`v${i}`, v.src, v.b - v.a, `crop=800:1000:${v.cx + 32}:74,scale=1080:1350:flags=lanczos`));

const bin = u => Buffer.from(u.split(',')[1], 'base64'), dado = f => `data:image/${f.endsWith('png') ? 'png' : 'jpeg'};base64,` + fs.readFileSync(f).toString('base64');
const b = await chromium.launch({ ...(process.env.PZ_CHROME ? { executablePath: process.env.PZ_CHROME } : {}), args: ['--allow-file-access-from-files'] });
try {
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }), erros = [];
  p.on('pageerror', e => erros.push(String(e))); await p.goto(pathToFileURL(path.resolve('capas/longo-comida/story.html')).href); await p.waitForFunction(() => window.__pronto === true);
  const urls = { cor: dado(`${CAM}/g1-cor.png`), alfa: dado(`${CAM}/g1-alfa.png`), bg: dado(`${CAM}/g1-fundo.png`), noite: dado(`${CAM}/g1-noite.png`), item: dado(`${CAM}/g1-item.png`), marca: dado('assets/logo/logo-icone-1x1.png'),
    zumbi: dado(`${CAM}/g1-zumbi.png`), zumbialfa: dado(`${CAM}/g1-zumbialfa.png`) };
  for (const k of ['fresco', 'podre', 'z0', 'z2', 'z3', 'z4', 'z5']) { urls[k] = dado(`${CAM}/h-${k}.png`); urls[k + '_a'] = dado(`${CAM}/h-${k}-a.png`); }
  const bote = t => { const n = String(Math.max(0, Math.min(41, Math.round(t / D.c1 * 41)))).padStart(2, '0'); return ['c', 'a', 'o'].map(k => dado(`${CAM}/bote/${n}-${k}.png`)); };
  ['Item_Potato', 'Item_Fish_BassLargemouth', 'Item_TrapCage', 'Item_MushroomGeneric1', 'Item_Egg', 'Item_Jar_Full'].forEach((n, i) => { urls['v' + i] = dado(`assets/items/${n}.png`); });
  await p.evaluate(u => window.__prepara(u), urls);
  const quadro = async t => {
    let q = null; if (t >= D.fimGancho && t < verbos[0].a) q = qTitulo[Math.min(qTitulo.length - 1, Math.round((t - D.fimGancho) * FPS))];
    else if (t >= verbos[0].a && t < D.fim) { const i = verbos.findLastIndex(v => t >= v.a); q = qVerbos[i][Math.min(qVerbos[i].length - 1, Math.round((t - verbos[i].a) * FPS))]; }
    return bin(await p.evaluate(([t, D, u, z]) => window.__quadro(t, D, u, z), [t, D, q && dado(q), t >= 0 && t < D.c1 ? bote(t) : null]));
  };
  const so = process.argv.indexOf('--quadros');
  fs.mkdirSync(`${TMP}/q`, { recursive: true }); fs.mkdirSync(SAI, { recursive: true });
  fs.writeFileSync(`${SAI}/story.jpg`, await quadro(-1));
  if (so > 0) { for (const [i, t] of process.argv[so + 1].split(',').map(Number).entries()) fs.writeFileSync(`${TMP}/q/amostra${String(i).padStart(2, '0')}.jpg`, await quadro(t)); }
  else {
    const n = Math.round(DUR * FPS);
    for (let i = 0; i < n; i++) fs.writeFileSync(`${TMP}/q/${String(i).padStart(4, '0')}.jpg`, await quadro(i / FPS));
    // SOM estável: narração limpa (audio/n900.mp3) comprimida, uma música só do começo ao fim (-33 LUFS, canal/padrao-audio.md),
    // poucos sons do jogo na abertura e a mixagem inteira normalizada em duas passadas (-16 LUFS, pico -1,5)
    const SFX = [['Zumbis/PZ_MaleZombie_01.wav', 0, .42], ['Zumbis/zombiebite.wav', D.c1 - .45, .3], ['Combate/splat1.wav', D.dias, .42], ['Zumbis/zombieImpact.wav', D.dias + .3, .3]];
    const fx = SFX.map(([, t, v], k) => `[${k + 2}:a]aresample=48000,aformat=channel_layouts=stereo,volume=${v},adelay=${Math.round(t * 1000)}:all=1[x${k}]`).join(';');
    const mus = 'assets/music/chase.ogg', ganho = -33 - medida(['-t', DUR.toFixed(2), '-i', mus], 'ebur128');
    const mix = `[0:a]atrim=${A[0]}:${A[1]},asetpts=PTS-STARTPTS,afade=t=out:st=${A[1] - .08}:d=0.08[a];[0:a]atrim=${B[0]}:${B[1]},asetpts=PTS-STARTPTS,afade=t=in:d=0.08[b];`
      + `[a][b]concat=n=2:v=0:a=1,aresample=48000,aformat=channel_layouts=stereo,highpass=f=70,acompressor=threshold=0.09:ratio=3.2:attack=6:release=220:makeup=1.7,apad=whole_dur=${DUR.toFixed(3)}[v];`
      + `[1:a]atrim=0:${DUR.toFixed(3)},aresample=48000,aformat=channel_layouts=stereo,volume=${ganho.toFixed(2)}dB,afade=t=in:d=0.25,afade=t=out:st=${(DUR - .7).toFixed(2)}:d=0.7[m];${fx};`
      + `[v][m]${SFX.map((_, k) => `[x${k}]`).join('')}amix=inputs=${SFX.length + 2}:duration=first:normalize=0,alimiter=limit=0.6:attack=4:release=120:level=false`;
    const entradas = ['-i', 'audio/n900.mp3', '-i', mus, ...SFX.flatMap(([n]) => ['-i', `assets/sfx/${n}`])];
    ff([...entradas, '-filter_complex', `${mix}[s]`, '-map', '[s]', '-t', DUR.toFixed(3), `${TMP}/bruto.wav`]);
    const r = spawnSync('ffmpeg', ['-hide_banner', '-i', `${TMP}/bruto.wav`, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=7:print_format=json', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
    const m = JSON.parse(r.slice(r.lastIndexOf('{'), r.lastIndexOf('}') + 1));
    ff(['-i', `${TMP}/bruto.wav`, '-af', `loudnorm=I=-16:TP=-1.5:LRA=7:linear=true:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}`, '-ar', '48000', `${TMP}/som.wav`]);
    ff(['-framerate', String(FPS), '-i', `${TMP}/q/%04d.jpg`, '-i', `${TMP}/som.wav`, '-map', '0:v', '-map', '1:a', '-t', DUR.toFixed(3), '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-maxrate', '12M', '-bufsize', '24M', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', '-movflags', '+faststart', `${SAI}/story.mp4`]);
  }
  if (erros.length) console.log('ERROS', erros.slice(0, 3));
  console.log(`story: ${DUR.toFixed(2)} s`, JSON.stringify({ dias: D.dias, anos: D.anos, verbos: verbos.map(v => +v.a.toFixed(2)), fim: +fim.toFixed(2) }));
} finally { await b.close(); }
