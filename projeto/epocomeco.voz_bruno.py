#!/usr/bin/env python3
"""Voz do Bruno no curta "O começo" com o Qwen3-TTS local (teste; só vai para episódio com o ok do Jose).
Rodar com o Python do Qwen (fechar o VoiceStudio antes):
  C:/Users/Bruno/qwen3-tts/venv/Scripts/python.exe epocomeco.voz_bruno.py
Lê as falas 'bruno' de epocomeco.plano.json; cada fala sai inteira num bloco (menos picotado), semente 11, temperatura 0.9.
Grava out/ocomeco-voz/<id>.wav (44,1 kHz mono, -16,5 LUFS como as outras) e atualiza duracoes.json.
Se a fala passar do tempo até a próxima, tenta outras sementes. Os arquivos do Piper ficam em out/ocomeco-voz/piper/."""
import json, os, subprocess
import numpy as np, torch, soundfile as sf
from qwen_tts import Qwen3TTSModel

AQUI = os.path.dirname(os.path.abspath(__file__)); os.chdir(AQUI)
QWEN = 'C:/Users/Bruno/qwen3-tts'; OUT = 'out/ocomeco-voz'
P = json.load(open('epocomeco.plano.json', encoding='utf-8')); fs = P['falas']
tts = Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-1.7B-Base', device_map='cuda:0',
                                    dtype=torch.bfloat16, attn_implementation='sdpa')
prompt = torch.load(f'{QWEN}/minha-voz/voz-bruno.pt', weights_only=False)
dur = json.load(open(f'{OUT}/duracoes.json'))
# (segundo no take, pausa extra): b1 depois de "Geras!", "notícias?", "bê ó." e "vírus." -> termina perto do plano 8 (36 s)
PAUSAS = {'b1': [(1.31, .6), (2.78, .5), (4.6, .5), (8.37, .8)]}
for i, f in enumerate(fs):
    if f['voz'] != 'bruno': continue
    janela = (fs[i + 1]['t'] if i + 1 < len(fs) else 99) - f['t'] - 0.3
    for sd in (11, 111, 211, 311):
        torch.cuda.empty_cache(); torch.manual_seed(sd)
        wavs, sr = tts.generate_voice_clone(text=f['texto'], language='Portuguese', voice_clone_prompt=prompt, temperature=0.9)
        d = len(wavs[0]) / sr
        if 0.45 * len(f['texto']) / 14 < d < janela: break
    bruto = f"{OUT}/{f['id']}_qwen.wav"; sf.write(bruto, wavs[0], sr)
    fim = f"{OUT}/{f['id']}.wav"
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', bruto, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,loudnorm=I=-16.5:TP=-1.5:LRA=11',
                    '-ar', '44100', '-ac', '1', fim], check=True)
    os.remove(bruto)
    w, r = sf.read(fim, dtype='float32')
    # o Qwen solta um estalo curto no começo e depois silêncio: a fala começa na 1ª janela de 50 ms acima de -35 dB depois de 0,1 s
    rms = lambda a: 20 * np.log10(np.sqrt(np.mean(w[int(a * r):int((a + .05) * r)] ** 2)) + 1e-9)
    ini = next(a / 20 for a in range(2, 60) if rms(a / 20) > -35) - .06
    # pausas entre as frases (no tempo do take da semente 11): o Bruno chama o Geras e espera; separa as ideias
    partes, ant = [], int(ini * r)
    for t, p in PAUSAS.get(f['id'], []):
        partes += [w[ant:int(t * r)], np.zeros(int(p * r), np.float32)]; ant = int(t * r)
    w = np.concatenate(partes + [w[ant:]]); n = int(.03 * r); w[:n] *= np.linspace(0, 1, n)
    sf.write(fim, w, r)
    info = sf.info(fim); dur[f['id']] = round(info.frames / info.samplerate, 2)
    print(f"{f['id']}: {dur[f['id']]}s (janela {janela:.1f}s) semente {sd}", flush=True)
json.dump(dur, open(f'{OUT}/duracoes.json', 'w'), indent=1); print(dur)
