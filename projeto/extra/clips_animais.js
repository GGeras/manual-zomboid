// clips_animais.js — clipes de animal do jogo que não moram no assets/animais.js (lotes assets/pz/clips/a_<pasta>.js, gerados por
// pipeline/pz/add_clips_animais.py). Índice: assets/pz/clips/_index_animais.js = {clipe: [lote, quadros, arquivo do jogo, malha]}.
// Uso:
//   import { addClipsAnimais, CLIPS_ANIMAIS } from './extra/clips_animais.js';
//   await addClipsAnimais('cow_runtoidle', 'calf_sit');        // carrega só os lotes desses clipes (sem nome = todos)
//   PZ.animalClip(vaca, 'cow_runtoidle', quadro, false);       // depois é um clipe como os outros
// Enquanto o _index_animais.js não for juntado ao clips/_index.js (aí basta PZ.addClips), este módulo faz o mesmo papel.
import * as PZ from '../pz.js';
import IDX from '../assets/pz/clips/_index_animais.js';
export const CLIPS_ANIMAIS = IDX;
const _lotes = {};
export async function addClipsAnimais(...nomes) { nomes = nomes.flat(); if (!nomes.length) nomes = Object.keys(IDX);
  await Promise.all(nomes.filter(n => !PZ.MODELS.clips[n]).map(n => { const l = IDX[n]; if (!l) throw new Error('pz: animação de animal ausente: ' + n);
    return _lotes[l[0]] || (_lotes[l[0]] = import('../assets/pz/clips/' + l[0] + '.js').then(m => { Object.assign(PZ.MODELS.clips, m.default.clips); for (const k in m.default.clips) if (!PZ.CLIPS.includes(k)) PZ.CLIPS.push(k); })); })); }
