#!/usr/bin/env python3
"""Sobe um vídeo do curta/episódio para um release-RASCUNHO do GitHub (Bruno, 13/12).

O vídeo nunca entra no repo (CLAUDE.md): fica como anexo de um release em rascunho, visível só para quem
tem acesso ao repo. O release é criado como rascunho se não existir e NUNCA é publicado por este script
(publicar = ok do Jose).

Uso (na raiz do repo):
  python ferramentas/subir_video.py <video.mp4> --tag curta-heli-testes [--titulo "..."] [--nome arquivo.mp4] [--nota "..."]
  python ferramentas/subir_video.py --plano projeto/epheli.plano.json [video.mp4]
      --plano: tag = curta-<id>-testes, título = "Curta <titulo> — testes de vídeo",
               vídeo padrão = projeto/out/<saida>-rascunho-final.mp4, nome = <saida>-<data>.mp4
Mesmo nome já anexado = substitui (--clobber). Saída: o link do release.
"""
import argparse, datetime, json, os, shutil, subprocess, sys, tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def gh(*a, ok=False):
    r = subprocess.run(['gh', *a], cwd=RAIZ, capture_output=True, text=True, encoding='utf-8')
    if r.returncode and not ok:
        sys.exit(f'erro: gh {" ".join(a[:3])}…\n{r.stderr.strip()}')
    return r


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('video', nargs='?')
    ap.add_argument('--plano')
    ap.add_argument('--tag')
    ap.add_argument('--titulo')
    ap.add_argument('--nome')
    ap.add_argument('--nota', default='')
    a = ap.parse_args()

    if a.plano:
        P = json.load(open(os.path.join(RAIZ, a.plano), encoding='utf-8'))
        a.tag = a.tag or f"curta-{P['id']}-testes"
        a.titulo = a.titulo or f"Curta {P.get('titulo', P['id'])} — testes de vídeo"
        a.video = a.video or os.path.join(RAIZ, 'projeto', 'out', f"{P.get('saida', P['id'])}-rascunho-final.mp4")
        a.nome = a.nome or f"{P.get('saida', P['id'])}-{datetime.date.today():%Y%m%d}{os.path.splitext(a.video)[1]}"
    if not a.video or not a.tag:
        ap.error('informe o vídeo e --tag (ou --plano)')
    if not os.path.isfile(a.video):
        sys.exit(f'erro: vídeo não encontrado: {a.video}')
    nome = a.nome or os.path.basename(a.video)

    r = gh('release', 'view', a.tag, '--json', 'isDraft,url', ok=True)
    if r.returncode:
        gh('release', 'create', a.tag, '--draft', '--title', a.titulo or a.tag,
           '--notes', 'Rascunho de teste (não publicado). Publicar só com o ok do Jose.')
        print(f'release-rascunho criado: {a.tag}')
    elif not json.loads(r.stdout)['isDraft']:
        sys.exit(f'erro: o release {a.tag} já está publicado; use outra --tag (este script só mexe em rascunho)')

    mb = os.path.getsize(a.video) / 2**20
    print(f'subindo {nome} ({mb:.1f} MB)…')
    with tempfile.TemporaryDirectory() as tmp:   # o nome do anexo é o nome do arquivo: cópia com o nome final
        arq = a.video
        if os.path.basename(a.video) != nome:
            arq = os.path.join(tmp, nome); shutil.copyfile(a.video, arq)
        for tentativa in range(1, 4):   # upload grande às vezes cai (HTTP 408): até 3 tentativas
            r = gh('release', 'upload', a.tag, arq, '--clobber', ok=True)
            if not r.returncode: break
            print(f'  tentativa {tentativa} falhou: {r.stderr.strip().splitlines()[-1] if r.stderr.strip() else "?"}')
        else:
            sys.exit('erro: upload falhou 3 vezes')
    if a.nota:
        corpo = gh('release', 'view', a.tag, '--json', 'body', '-q', '.body').stdout.rstrip()
        gh('release', 'edit', a.tag, '--notes', f'{corpo}\n- {nome}: {a.nota}')
    url = json.loads(gh('release', 'view', a.tag, '--json', 'url').stdout)['url']
    print(f'ok: {url}')


if __name__ == '__main__':
    main()
