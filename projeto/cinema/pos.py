"""Um comando do plano ao vídeo pronto (skill cinema-3d): trilha → render 120 fps → look e fps de cinema → legendas e logo → medição → folha.

Uso (Git Bash na raiz: source ferramentas/env.sh; depois na pasta projeto/):  python cinema/pos.py <epNN.plano.json> [--rascunho] [--pula-trilha] [--pula-render] [--sem-legenda]
  --rascunho     480p (regra: rascunho 480p, final 1080×1920); nomes terminam em -rascunho
  --pula-trilha  usa o áudio que já existe (plano "audio")
  --pula-render  usa o render de 120 fps que já existe (só refaz cor, fps e legendas: troca de look sem render; v12: com a trilha atual)
  --sem-legenda  para quando a legenda ainda não está pronta
Lê do plano: html, trilha (script de som), audio, fps, look, saida, planos (cortes) e falas.
Saídas em out/: <saida>[-rascunho]-120fps.mp4, -cinema.mp4, -final.mp4 e -final-folha.jpg.
No fim: brilho e volume conferidos com ferramentas/medir_video.py (fora do padrão = aviso, com o tempo de cada trecho).
"""
import json, os, subprocess, sys

AQUI = os.path.dirname(os.path.abspath(__file__)); PROJ = os.path.dirname(AQUI); RAIZ = os.path.dirname(PROJ)
os.environ.setdefault('SKILL', os.path.join(RAIZ, 'ferramentas', 'motionmaxxing'))   # render.mjs (o mesmo do ferramentas/env.sh)
os.environ.setdefault('PYTHONIOENCODING', 'utf-8')


def roda(*cmd):
    print('»', ' '.join(str(c) for c in cmd), flush=True)
    subprocess.run([str(c) for c in cmd], check=True, cwd=PROJ)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    a = sys.argv[1:]; plano = a[0]
    P = json.load(open(os.path.join(PROJ, plano), encoding='utf-8'))
    py = sys.executable; nome = P.get('saida', P['id']) + ('-rascunho' if '--rascunho' in a else '')
    r120, cine, final = f'out/{nome}-120fps.mp4', f'out/{nome}-cinema.mp4', f'out/{nome}-final.mp4'
    ENT = '30' if int(P.get('fps', 24)) == 15 else '120'
    if '--rascunho' in a and int(P.get('fps', 24)) in (24, 30): ENT = str(2 * int(P.get('fps', 24)))   # 22/12: rascunho com 2 quadros por quadro de saída em vez de 4 ou 5 (menos da metade do render)
    ENT = os.environ.get('PZ_ENTRADA', ENT)   # fps do render de entrada (ex.: 60 para saída 60 fps sem renderizar a 120)   # plano a 15 fps (rascunho, 13/12): render a 30 fps, 4× mais rápido
    if P.get('trilha') and '--pula-trilha' not in a:
        roda(py, P['trilha'])
    if '--pula-render' not in a:
        escala = ['--scale', '0.4444'] if '--rascunho' in a else []
        roda(py, 'pipeline/render_par.py', P['html'], r120, '--audio', P['audio'], '--fps', ENT, *escala)
    elif P.get('audio'):   # v12: sem render novo, o vídeo de 120 fps recebe a trilha ATUAL (antes ficava o áudio antigo embutido)
        tmp = r120[:-4] + '-audio.mp4'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', r120, '-i', P['audio'], '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', tmp], cwd=PROJ, check=True)
        os.replace(os.path.join(PROJ, tmp), os.path.join(PROJ, r120))
    cortes = ','.join(str(p['t']) for p in P['planos'])
    roda(py, 'pipeline/cinema.py', r120, cine, '--cortes', cortes, '--fps', P.get('fps', 24), '--look', P.get('look', 'chuva-fria'), '--entrada', ENT, '--plano', plano,
         *(['--efeitos', plano] if P.get('efeitos') else []))
    if '--sem-legenda' in a or not P.get('falas'):
        final = cine
    else:
        roda(py, 'cinema/legendas.py', plano, cine, final)
    fim = 3.0 if P.get('logo_fim', True) and final != cine else 0
    subprocess.run([py, os.path.join(RAIZ, 'ferramentas', 'medir_video.py'), final, '--ignorar-fim', str(fim + 1.5)], cwd=PROJ)
    roda(py, os.path.join(RAIZ, 'ferramentas', 'folha_quadros.py'), final)
    print(f'pronto: projeto/{final}')


if __name__ == '__main__':
    main()
