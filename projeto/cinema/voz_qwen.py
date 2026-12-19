#!/usr/bin/env python3
"""Vozes provisórias dos personagens de um curta com o Qwen3-TTS (mesmo motor da voz v2, PR #364). Roda só no venv .venv-qwen;
quem chama é o cinema/voz.py quando a voz do plano tem "qwen". Uso: voz_qwen.py pedidos.json
pedidos.json = {"vozes": {v: {"qwen": "tygas" | "<descrição da voz>", "ref": "<frase do ensaio>"}}, "falas": [[voz, texto, saida.wav], ...]}
- "tygas": timbre do Tygas (x-vector de audio/n9.mp3), como o tts_qwen.py.
- descrição: o VoiceDesign cria o timbre numa frase de ensaio (cache em out/voz-qwen/<hash>.wav); depois o Base clona só o timbre
  (x-vector), igual ao Tygas. Mesmo timbre em todas as falas do personagem; ritmo do próprio modelo.
Semente fixa por fala: mesmo texto = mesmo áudio no mesmo PC."""
import sys, json, os, hashlib, subprocess, tempfile, numpy as np, torch, soundfile as sf
from qwen_tts import Qwen3TTSModel
P = json.load(open(sys.argv[1], encoding='utf-8'))
DEV, DT = ('cuda:0' if torch.cuda.is_available() else 'cpu'), torch.bfloat16
GERAR = dict(language='Portuguese', temperature=1.05, top_p=0.95)
os.makedirs('out/voz-qwen', exist_ok=True)
refs = {}
falta = [v for v, c in P['vozes'].items() if c['qwen'] != 'tygas']
cache = {v: f"out/voz-qwen/{hashlib.md5((P['vozes'][v]['qwen'] + P['vozes'][v]['ref'] + str(P['vozes'][v].get('semente', 7))).encode()).hexdigest()[:10]}.wav" for v in falta}
if any(not os.path.exists(cache[v]) for v in falta):
    d = Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign', device_map=DEV, dtype=DT)
    for v in falta:
        if os.path.exists(cache[v]): continue
        torch.manual_seed(P['vozes'][v].get('semente', 7))   # semente do timbre escolhido entre candidatos
        w, sr = d.generate_voice_design(text=P['vozes'][v]['ref'], instruct=P['vozes'][v]['qwen'], language='Portuguese')
        sf.write(cache[v], w[0].astype(np.float32), sr); print('  timbre', v, cache[v], file=sys.stderr)
    del d; torch.cuda.empty_cache()
for v, c in P['vozes'].items():
    if c['qwen'] == 'tygas':
        refs[v] = os.path.join(tempfile.mkdtemp(prefix='ttsref_'), 'ref.wav')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', '4.31', '-to', '28.87', '-i', 'audio/n9.mp3', '-ac', '1', '-ar', '24000', refs[v]], check=True)
    else: refs[v] = cache[v]
m = Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-Base', device_map=DEV, dtype=DT)
pr = {v: m.create_voice_clone_prompt(ref_audio=r, x_vector_only_mode=True) for v, r in refs.items()}
for v, texto, out in P['falas']:
    torch.manual_seed(42 + int(hashlib.md5(texto.encode()).hexdigest()[:4], 16) % 97)
    w, sr = m.generate_voice_clone(text=texto, voice_clone_prompt=pr[v], max_new_tokens=len(texto) + 200, **GERAR)
    sf.write(out, w[0].astype(np.float32), sr, subtype='PCM_16'); print('  fala', v, out, file=sys.stderr, flush=True)
