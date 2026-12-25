#!/usr/bin/env python3
"""Gera as falas da voz provisória com o Qwen3-TTS. Roda só no venv do Qwen (.venv-qwen, ferramentas/instalar.bat);
quem chama é o tts_rascunho.py. Uso: tts_qwen.py falas.json pasta_saida  ->  pasta_saida/00.wav, 01.wav ...
Voz v2 (Bruno 19/12, teste "ep57_pont_s42", escolhida entre ~20 versões):
- só o TIMBRE do Tygas (x-vector de 24 s do audio/n9.mp3, voz real do ElevenLabs; autorizado pelo Bruno 19/12). O ritmo é do
  próprio modelo: copiar a prosódia da referência deixava a fala com sotaque estrangeiro.
- o texto inteiro numa geração só (fala por fala perde a fluidez), temperatura 1.05, top_p 0.95, semente 42.
- depois corta entre as falas (Whisper small marca as palavras; vem do instalar.bat), uma por arquivo, para o tts_rascunho.py montar os tempos.
Semente fixa: mesmo texto = mesmo áudio no mesmo PC."""
import sys, json, os, re, difflib, unicodedata, subprocess, tempfile, numpy as np, torch, soundfile as sf
from qwen_tts import Qwen3TTSModel
MODELO, SEMENTE = 'Qwen/Qwen3-TTS-12Hz-1.7B-Base', 42
GERAR = dict(language='Portuguese', temperature=1.05, top_p=0.95)
REF_MP3, REF_INI, REF_FIM = 'audio/n9.mp3', '4.31', '28.87'   # falas 2 a 10 do EP09 (n9.mp3.align.json)
falas, saida = json.load(open(sys.argv[1], encoding='utf-8')), sys.argv[2]
ref = os.path.join(tempfile.mkdtemp(prefix='ttsref_'), 'ref.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', REF_INI, '-to', REF_FIM, '-i', REF_MP3, '-ac', '1', '-ar', '24000', ref], check=True)
m = Qwen3TTSModel.from_pretrained(MODELO, device_map='cuda:0' if torch.cuda.is_available() else 'cpu', dtype=torch.bfloat16)
prompt = m.create_voice_clone_prompt(ref_audio=ref, x_vector_only_mode=True)

def gera(texto):
    torch.manual_seed(SEMENTE)
    w, sr = m.generate_voice_clone(text=texto, voice_clone_prompt=prompt, max_new_tokens=int(len(texto) * 1.0) + 200, **GERAR)
    return w[0].astype(np.float32), sr

def apara(w, sr, sobra=0.06):   # tira o silêncio das pontas, deixa 60 ms
    v = np.flatnonzero(np.abs(w) > 0.02 * np.abs(w).max())
    if not len(v): return w
    a, b = max(0, v[0] - int(sobra * sr)), min(len(w), v[-1] + int(sobra * sr))
    return w[a:b]

def _norm(t):
    t = unicodedata.normalize('NFKD', t.lower()); t = ''.join(c for c in t if not unicodedata.combining(c))
    return re.sub(r'[^a-z0-9 ]+', ' ', t).split()

def cortes(w, sr, n):
    """n-1 cortes: o Whisper (small, CPU) marca o tempo de cada palavra; o corte cai no maior silêncio entre a última
    palavra reconhecida de uma fala e a primeira da seguinte. Pausas de pontuação dentro da fala não viram corte."""
    from faster_whisper import WhisperModel
    w16 = np.interp(np.linspace(0, len(w) - 1, int(len(w) * 16000 / sr)), np.arange(len(w)), w).astype(np.float32)
    segs, _ = WhisperModel('small', device='cpu', compute_type='int8').transcribe(w16, language='pt', word_timestamps=True)
    hyp = [(t, x.start, x.end) for s in segs for x in s.words for t in _norm(x.word)]
    ref = [(t, i) for i, f in enumerate(falas) for t in _norm(f)]
    par = {}
    for bl in difflib.SequenceMatcher(None, [r[0] for r in ref], [h[0] for h in hyp], autojunk=False).get_matching_blocks():
        for k in range(bl.size): par[bl.a + k] = bl.b + k
    q = int(0.01 * sr); rms = np.sqrt(np.mean(w[:len(w) // q * q].reshape(-1, q) ** 2, axis=1)); res = []
    for i in range(n - 1):
        fim = [hyp[par[k]][2] for k, r in enumerate(ref) if r[1] == i and k in par]
        # 23/12 (EP62: Whisper não casou "Abra a aba Saúde e clique" e o corte caiu no meio da fala): se a 1ª palavra casada da fala seguinte
        # não é a 1ª dela, volta no áudio o mesmo número de palavras que ficaram sem casar
        k0 = next((k for k, r in enumerate(ref) if r[1] == i + 1 and k in par), None)
        ini = []
        if k0 is not None and fim:
            j = par[k0] - (k0 - next(k for k, r in enumerate(ref) if r[1] == i + 1))
            j = max(j, max(par[k] for k, r in enumerate(ref) if r[1] == i and k in par) + 1)
            falta = k0 - next(k for k, r in enumerate(ref) if r[1] == i + 1)
            ini = [hyp[min(j, par[k0])][1]]
            if par[k0] - j < falta:   # o Whisper pulou o trecho (nem palavra trocada há): estima 0,3 s por palavra que falta
                est = hyp[par[k0]][1] - .3 * falta
                ini = [est + .4]; fim = [est - .4]   # procura o silêncio em volta da estimativa; o fim da palavra anterior vem esticado
                print(f'  corte {i}: "{ref[k0][0]}" casada em {hyp[par[k0]][1]:.2f} s, fim anterior {fim[-1]:.2f}', file=sys.stderr)
            if falta: print(f'  corte {i}: {falta} palavra(s) sem casar no começo da fala {i + 1}; início em {ini[0]:.2f} s', file=sys.stderr)
        # 24/12 (EP65: "...mais triste. Por quê?" ouvido como "Porque" não casou e o corte caiu antes dele, com a pausa no meio da fala): fim da fala i
        # sem casar e fala seguinte casada desde a 1ª palavra → o que o Whisper ouviu entre as duas é da fala i, e ela só acaba ali
        if fim and k0 is not None and not falta and max(k for k, r in enumerate(ref) if r[1] == i) not in par:
            u = max(par[k] for k, r in enumerate(ref) if r[1] == i and k in par)
            if par[k0] - 1 > u: fim = [hyp[par[k0] - 1][2]]; print(f'  corte {i}: fim da fala {i} sem casar; vale "{hyp[par[k0] - 1][0]}" até {fim[-1]:.2f} s', file=sys.stderr)
        if not fim or not ini: return None
        a, b = int(fim[-1] * 100), max(int(ini[0] * 100), int(fim[-1] * 100) + 1)
        # 20/12 (EP60: "pesa | um quilo e quatrocentos"): número dito por extenso e escrito em algarismo pelo Whisper não casa, a última palavra
        # "achada" da fala fica antes do fim real e o maior silêncio da janela caía no meio da frase → o corte procura só no último 0,6 s antes
        # da 1ª palavra da fala seguinte (o fim real da fala está sempre ali)
        a = max(a, b - 80, res[-1] // q + 1 if res else 0); b = min(max(b, a + 1), len(rms))
        res.append((a + int(np.argmin(np.convolve(rms[a:b], np.ones(5) / 5, 'same')))) * q if b - a > 1 else a * q)
    return res

w, sr = gera(' '.join(falas)); cs = cortes(w, sr, len(falas)) if len(falas) > 1 else []
if cs is None:   # voz sem pausas suficientes: fala por fala (menos fluido, mas não erra o tempo)
    print('  AVISO: pausas insuficientes; gerando fala por fala', file=sys.stderr)
    pedacos = [gera(s)[0] for s in falas]
else:
    lim = [0] + cs + [len(w)]; pedacos = [w[lim[i]:lim[i + 1]] for i in range(len(falas))]
for i, p in enumerate(pedacos):
    sf.write(f'{saida}/{i:02d}.wav', apara(p, sr), sr, subtype='PCM_16')
print(f'  {len(falas)} falas', file=sys.stderr, flush=True)
