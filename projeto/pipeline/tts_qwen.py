#!/usr/bin/env python3
"""Gera as falas da voz provisória com o Qwen3-TTS (Bruno 19/12). Roda só no venv do Qwen (.venv-qwen, ferramentas/instalar.bat);
quem chama é o tts_rascunho.py. Uso: tts_qwen.py falas.json pasta_saida  ->  pasta_saida/00.wav, 01.wav ...
Voz: timbre do Tygas pela referência (10 s do audio/n9.mp3, voz real do ElevenLabs), autorizado pelo Bruno 19/12. Semente fixa: mesma fala = mesmo áudio no mesmo PC."""
import sys, json, os, subprocess, tempfile, torch, soundfile as sf
from qwen_tts import Qwen3TTSModel
MODELO, SEMENTE = 'Qwen/Qwen3-TTS-12Hz-1.7B-Base', 7
REF_MP3, REF_INI, REF_FIM = 'audio/n9.mp3', '4.31', '14.1'   # 3 frases limpas do EP09, texto exato abaixo (ns9.json, falas 2 a 4)
REF_TXT = 'Cinco regras pra nunca faltar água no Project Zomboid. Um: a água e a luz caem entre o dia zero e o dia trinta. O jogo não avisa quando.'
falas, saida = json.load(open(sys.argv[1], encoding='utf-8')), sys.argv[2]
ref = os.path.join(tempfile.mkdtemp(prefix='ttsref_'), 'ref.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', REF_INI, '-to', REF_FIM, '-i', REF_MP3, '-ac', '1', '-ar', '24000', ref], check=True)
m = Qwen3TTSModel.from_pretrained(MODELO, device_map='cuda:0' if torch.cuda.is_available() else 'cpu', dtype=torch.bfloat16)
prompt = m.create_voice_clone_prompt(ref_audio=ref, ref_text=REF_TXT)
for i, s in enumerate(falas):
    torch.manual_seed(SEMENTE)
    w, sr = m.generate_voice_clone(text=s, language='Portuguese', voice_clone_prompt=prompt)
    sf.write(f'{saida}/{i:02d}.wav', w[0], sr, subtype='PCM_16')
    print(f'  fala {i + 1}/{len(falas)}', file=sys.stderr, flush=True)
