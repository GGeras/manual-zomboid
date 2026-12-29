#!/usr/bin/env python3
"""UM comando por vídeo longo: roteiro → voz → trilha → conferência → colisões → render → retenção.
Uso (normalmente pelo ferramentas/longo.bat <id> [rascunho|final]):  python longo/longo.py <id> [rascunho|final] [opções]
  rascunho (padrão)  854×480, 15 fps; os portões só avisam      final  1920×1080, 60 fps; portão com erro para
  --voz auto|real|provisoria   auto (padrão): voz real se todos os capNN.mp3 e o palavras.json existirem, senão provisória (Qwen/Piper)
  --colisoes / --sem-colisoes  a varredura de colisão é lenta: roda no final (pular = --sem-colisoes, declarado) e no rascunho só se pedida
  --so-conferir                para antes do render
  --tudo                       redesenha todos os pedaços (mudou página 2D, longo.css ou acabamento do look.js)
O comando NUNCA chama o ElevenLabs: a voz real é gerada à parte, por uma pessoa, com o SIM do dono (CLAUDE.md)."""
import os, subprocess, sys, time
from comum import video, falas_e_caps, pasta, KIT, REPO


def roda(cmd, **kw):
    print('>', ' '.join(cmd), flush=True)
    return subprocess.run(cmd, **kw).returncode


def parar(msg):
    sys.exit('longo: ' + msg)


def main():
    args = sys.argv[1:]
    modo, voz, colisoes, so_conferir, vid = 'rascunho', 'auto', None, False, None
    while args:
        a = args.pop(0)
        if a in ('rascunho', 'final'): modo = a
        elif a == '--voz': voz = args.pop(0) if args else ''
        elif a == '--colisoes': colisoes = True
        elif a == '--sem-colisoes': colisoes = False
        elif a == '--so-conferir': so_conferir = True
        elif a == '--tudo': os.environ['PZ_RENDER_TUDO'] = '1'
        elif a.startswith('-') or vid: parar(f'não entendi "{a}". Uso: python longo/longo.py <id> [rascunho|final] [--voz auto|real|provisoria]')
        else: vid = a
    if voz not in ('auto', 'real', 'provisoria'): parar('--voz aceita auto, real ou provisoria')
    c = video(vid)
    vid, final = c['id'], modo == 'final'
    py = sys.executable
    if colisoes is None: colisoes = final
    faltam = [c[k] for k in ('pagina', 'cfg', 'falas', 'caps') if not os.path.isfile(c[k])] + ([] if os.path.isfile(f'longo-{vid}.js') else [f'longo-{vid}.js'])
    if faltam: parar('faltam arquivos em projeto/: ' + ', '.join(faltam))
    _, caps = falas_e_caps(c)
    reprovados = []

    def portao(nome, codigo):   # no rascunho só avisa; no final para
        if codigo == 0: return
        if final: parar(f'portão "{nome}" reprovou (acima). Corrija e rode de novo.')
        print(f'AVISO: portão "{nome}" reprovou; rascunho segue, o final vai parar.'); reprovados.append(nome)

    # 1. roteiro (quando há roteiros/longo-<id>.md)
    gate = os.path.join(REPO, 'ferramentas', 'roteiro_longo.py')
    if os.path.isfile(os.path.join(REPO, 'roteiros', f'longo-{vid}.md')) and os.path.isfile(gate):
        portao('roteiro', roda([py, gate, f'longo-{vid}']))
    elif final: print(f'AVISO: sem roteiros/longo-{vid}.md: o roteiro não foi conferido.')

    # 2. voz
    real_dir = c['voz_real']
    sem = [n for n in sorted(set(caps)) if not os.path.isfile(f'{real_dir}/cap{n:02d}.mp3')]
    tem_real = not sem and os.path.isfile(f'{real_dir}/palavras.json')
    if voz == 'real' and not tem_real:
        parar(f'voz real incompleta em projeto/{real_dir}/: ' + (f'faltam os capítulos {sem}' if sem else 'falta palavras.json (python longo/alinhar_voz.py ' + vid + ')'))
    usa_real = voz == 'real' or (voz == 'auto' and tem_real)
    if not usa_real and voz == 'auto' and len(sem) < len(set(caps)):
        print(f'AVISO: há voz real de só parte dos capítulos (faltam {sem}) ou falta o palavras.json: usando a provisória.')
    if roda([py, os.path.join(KIT, 'voz_real.py' if usa_real else 'voz.py'), vid]): parar('a voz falhou (acima).')

    # 3. trilha e legenda
    if roda(['node', 'longo/golpes.mjs', c['pagina'], f"{c['saida']}/golpes.json"]): parar('não deu para marcar golpes e passos (acima).')
    if roda([py, os.path.join(KIT, 'som.py'), vid]): parar('a trilha falhou (acima).')

    # 4. página e colisões
    cod = roda(['node', 'longo/conferir.mjs', c['pagina']])
    if cod not in (0, 1): parar('a página não abre; não há o que renderizar.')
    portao('página', cod)
    if colisoes:
        portao('colisões', roda(['node', 'pipeline/colisoes.mjs', c['pagina'], '0.2', pasta(f"{c['saida']}/colisoes.json")]))
    elif final: print('AVISO: final sem a varredura de colisões (--sem-colisoes).')
    if so_conferir: print('conferência feita; sem render (--so-conferir).'); return

    # 5. render (pedaços iguais são reaproveitados)
    mp4 = pasta(f"{c['saida']}/{c['nome_saida']}-final.mp4" if final else f"{c['saida']}/rascunho.mp4")
    ops = ['--fps', '60', '--crf', '24'] if final else ['--scale', '0.4444', '--fps', os.environ.get('LONGO_FPS', '15'), '--preset', 'veryfast', '--crf', '28']
    saindo = mp4[:-4] + '.novo.mp4' if final and os.path.isfile(mp4) else mp4   # final entregue nunca é sobrescrito
    if roda([py, 'pipeline/render_par.py', c['pagina'], saindo, '--audio', f"{c['saida']}/trilha.wav"] + ops): parar('o render falhou (log ao lado do mp4).')
    if saindo != mp4:
        antigo = pasta(f"{c['saida']}/versoes/{c['nome_saida']}-{time.strftime('%Y%m%d-%H%M%S', time.localtime(os.path.getmtime(mp4)))}.mp4")
        os.replace(mp4, antigo); os.replace(saindo, mp4); print(f'final anterior guardado em projeto/{antigo}')

    # 6. retenção (mede o vídeo pronto)
    gate = os.path.join(REPO, 'ferramentas', 'retencao_longo.py')
    if os.path.isfile(gate):
        ev = pasta(f"{c['saida']}/eventos.json")   # caixas da modal e do personagem (LM08, LR12, LR13)
        com_ev = ['--eventos', ev] if roda(['node', 'longo/eventos.mjs', c['pagina'], ev]) == 0 else []
        cod = roda([py, gate, mp4, '--srt', f"{c['saida']}/{c['nome_saida']}.srt"] + com_ev + ([] if final else ['--so-aviso']))
        if cod:
            reprovados.append('retenção')
            print('AVISO: o vídeo saiu, mas o portão de retenção reprovou: não publicar sem corrigir.' if final else 'AVISO: o portão de retenção não rodou até o fim.')
    print(f"\nPRONTO: projeto/{mp4}" + (' (voz real)' if usa_real else ' (voz PROVISÓRIA: a dublagem não é a final)'))
    if reprovados: print('Portões com achado: ' + ', '.join(reprovados))
    if final and 'retenção' in reprovados: sys.exit(1)


if __name__ == '__main__':
    main()
