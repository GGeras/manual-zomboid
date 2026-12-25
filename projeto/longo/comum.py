"""Kit do vídeo longo: onde estão os arquivos de um vídeo. Tudo vem do manifesto projeto/longo-<id>.json; o que ele não disser
segue o padrão abaixo. Caminhos relativos a projeto/ (os scripts fazem chdir para lá)."""
import json, os, re, sys

KIT = os.path.dirname(os.path.abspath(__file__))
PROJETO = os.path.dirname(KIT)
REPO = os.path.dirname(PROJETO)


def video(vid=None):
    """Manifesto completo do vídeo <id> e chdir para projeto/. Sem id, lê o primeiro argumento da linha de comando."""
    vid = vid or (sys.argv[1] if len(sys.argv) > 1 else None)
    if not vid or not re.fullmatch(r'[a-z0-9][a-z0-9-]*', vid):
        sys.exit(f'uso: python longo/{os.path.basename(sys.argv[0])} <id>   (id em minúsculas, letras/números/hífen; ex.: comida)')
    os.chdir(PROJETO)
    man = f'longo-{vid}.json'
    if not os.path.isfile(man):
        sys.exit(f'longo: não existe o vídeo "{vid}" (falta projeto/{man}). Vídeo novo: python longo/novo.py {vid}')
    c = dict(titulo=vid, falas=f'audio/longo-{vid}/falas.json', caps=f'longo-{vid}.caps.json', tempos=f'longo-{vid}.tempos.json',
             voz=f'longo-{vid}.voz.json', cfg=f'longo-{vid}.cfg.js', som=f'longo-{vid}.som.json', pagina=f'longo-{vid}.html',
             narracao=f'audio/longo-{vid}/narracao.mp3', voz_real=f'audio/longo-{vid}', saida=f'out/longo/{vid}',
             nome_saida=f'longo-{vid}', alvo_s=None)
    c.update(ler_json(man))
    c['id'] = vid
    return c


def ler_json(arq):
    with open(arq, encoding='utf-8') as f:
        return json.load(f)


def falas_e_caps(c):
    """(falas, capítulo de cada fala); os dois têm de ter o mesmo tamanho."""
    falas, caps = ler_json(c['falas']), ler_json(c['caps'])
    if len(falas) != len(caps):
        sys.exit(f'longo: {c["falas"]} tem {len(falas)} falas e {c["caps"]} tem {len(caps)} capítulos marcados; precisam ser iguais.')
    return falas, caps


def pasta(arq):
    os.makedirs(os.path.dirname(arq) or '.', exist_ok=True)
    return arq


def gravar_tempos(c, T, END):
    """Tempos das falas e o END do cfg (a página e o render leem daqui; o vídeo tem END + 1,5 s)."""
    json.dump({'T': T, 'END': END}, open(pasta(c['tempos']), 'w'))
    cfg = open(c['cfg'], encoding='utf-8').read()
    novo, n = re.subn(r'END: [\d.]+', f'END: {round(END + 1.5, 2)}', cfg)
    if not n:
        sys.exit(f'longo: {c["cfg"]} sem "END: <número>"')
    open(c['cfg'], 'w', encoding='utf-8').write(novo)
