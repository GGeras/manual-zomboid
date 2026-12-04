#!/usr/bin/env python3
"""Animações/elementos NOVOS ou MUDADOS de um episódio → Central, "para revisão", com ANTES | DEPOIS (regra do Jose, 04/12).

Roda sozinho no render FINAL (build.py, etapa 'catalogo', junto da capa). À mão, na raiz do repo:
  python plataforma/scripts/catalogo_mudancas.py 33             # renderiza e sobe
  python plataforma/scripts/catalogo_mudancas.py 33 --simular   # só lista o que subiria (não renderiza nem envia)
  python plataforma/scripts/catalogo_mudancas.py 33 --local     # renderiza e monta o antes|depois, sem enviar

Entra: item usado no episódio (menos som) que mudou em relação ao origin/main, ou cuja prévia na Central é de outra versão,
e cuja prévia na Central ainda não é desta versão. "Antes": projeto/out/catalogo/antes/<id>.(mp4|jpg), se existir;
senão a última prévia sozinha da Central; sem nenhuma, o quadro diz NOVO.
A versão nova na Central invalida a aprovação antiga: o item volta para o Jose conferir.
"""
import os, sys, json, shutil, subprocess, urllib.request, urllib.parse, urllib.error
from pathlib import Path

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import catalogo_central as central
import sync_repo

RAIZ = central.RAIZ
PROJ = RAIZ / 'projeto'
OUT = central.OUT
sys.path.insert(0, str(PROJ / 'pipeline'))


def itens_locais():
    return json.loads((PROJ / 'catalogo' / 'catalogo.json').read_text(encoding='utf-8'))['itens']


def base_main():
    """hash de cada item no origin/main (o projeto "antes" deste trabalho)."""
    r = subprocess.run(['git', 'show', 'origin/main:projeto/catalogo/catalogo.json'], cwd=RAIZ, capture_output=True)
    if r.returncode:
        return {}
    return {i['id']: i['hash'] for i in json.loads(r.stdout.decode('utf-8'))['itens']}


def candidatos(ep, banco):
    import previas_catalogo as prev
    main_ = base_main()
    lista = []
    for i in itens_locais():
        if i['categoria'] == 'som' or str(int(ep)) not in [str(int(e)) for e in i['episodios']] or not prev.modo(i):
            continue
        b = (banco or {}).get(i['id'])
        mudou = main_.get(i['id']) != i['hash'] or bool(b and b.get('previa_path') and b.get('previa_hash') != i['hash'])
        if mudou and not (b and b.get('previa_hash') == i['hash']):
            lista.append((i, prev.EXT[prev.modo(i)]))
    return lista


def baixar(url, cab, caminho, dst):
    try:
        r = urllib.request.Request(f'{url}/storage/v1/object/catalogo/{urllib.parse.quote(caminho)}', headers=cab)
        with urllib.request.urlopen(r, timeout=120) as resp:
            dst.write_bytes(resp.read())
        return True
    except urllib.error.HTTPError:
        return False


def rotulo(texto, cor, dst):
    from PIL import Image, ImageDraw, ImageFont
    im = Image.new('RGB', (360, 48), (17, 16, 14))
    d = ImageDraw.Draw(im)
    try:
        f = ImageFont.truetype('arialbd.ttf', 28)
    except OSError:
        f = ImageFont.load_default()
    d.text((180, 24), texto, fill=cor, font=f, anchor='mm')
    im.save(dst)


def duracao(arq):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(arq)], capture_output=True, text=True)
    try:
        return float(r.stdout.strip())
    except ValueError:
        return 0.0


def montar(antes, depois, dst):
    """ANTES | DEPOIS lado a lado (sem antes: painel NOVO). Vídeo mais curto repete."""
    tmp = dst.parent / '_rot'
    tmp.mkdir(parents=True, exist_ok=True)
    rotulo('ANTES' if antes else 'ANTES: não existia', (255, 120, 120), tmp / 'a.png')
    rotulo('DEPOIS' if antes else 'NOVO', (143, 224, 74), tmp / 'd.png')
    video = dst.suffix == '.mp4'
    dur = max([duracao(depois)] + ([duracao(antes)] if antes else [])) if video else 0
    ent = []
    for a in (antes, depois):
        if a is None:
            ent += ['-f', 'lavfi', '-i', 'color=c=0x1a1815:s=360x640:r=30']
        elif video:
            ent += (['-loop', '1'] if a.suffix != '.mp4' else ['-stream_loop', '-1']) + ['-i', str(a)]
        else:
            ent += ['-i', str(a)]
    ent += ['-i', str(tmp / 'a.png'), '-i', str(tmp / 'd.png')]
    caixa = 'scale=360:640:force_original_aspect_ratio=decrease,pad=360:640:(ow-iw)/2:(oh-ih)/2:color=0x11100e,setsar=1,fps=30'
    if not video:
        caixa = caixa.replace(',fps=30', '')
    filtro = (f'[0:v]{caixa}[a0];[1:v]{caixa}[d0];[2:v]setsar=1[ra];[3:v]setsar=1[rd];'
              '[ra][a0]vstack[a1];[rd][d0]vstack[d1];[a1]pad=iw+6:ih:0:0:color=0xefe5cf[a2];[a2][d1]hstack[v]')
    saida = ['-t', '%.2f' % max(dur, .5), '-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '27', '-pix_fmt', 'yuv420p', '-movflags', '+faststart'] \
        if video else ['-frames:v', '1', '-q:v', '3']
    r = subprocess.run(['ffmpeg', '-v', 'error', '-y', *ent, '-filter_complex', filtro, '-map', '[v]', *saida, str(dst)], capture_output=True, text=True)
    shutil.rmtree(tmp, ignore_errors=True)
    if r.returncode:
        raise RuntimeError(r.stderr[-500:])


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    if not args:
        sys.exit(__doc__)
    ep, ids = args[0], args[1:]
    simular, local = '--simular' in sys.argv, '--local' in sys.argv
    py = sys.executable
    subprocess.run([py, str(PROJ / 'pipeline' / 'catalogo.py'), '--gerar'], cwd=RAIZ, check=True)
    url = cab = banco = None
    if not local:
        try:
            url, cab = central.env()
            banco = {i['id']: i for i in central.req('GET', f'{url}/rest/v1/catalogo_itens?select=id,hash,previa_path,previa_hash', cab)}
        except SystemExit as e:
            if not simular:
                raise
            print('sem a Central:', e)
    lista = candidatos(ep, banco)
    if ids:
        lista = [x for x in lista if x[0]['id'] in ids]
    print(f'EP{ep}: {len(lista)} item(ns) novo(s)/mudado(s) para revisão')
    for i, _ in lista:
        print('  ', i['id'], '(na Central)' if banco and i['id'] in banco else '(novo)')
    if simular or not lista:
        return
    r = subprocess.run([py, str(PROJ / 'pipeline' / 'previas_catalogo.py'), *[i['id'] for i, _ in lista]], cwd=PROJ)
    linhas = {l['id']: l for l in sync_repo.catalogo(str(RAIZ))}
    rev = OUT / 'revisao'
    rev.mkdir(parents=True, exist_ok=True)
    erros = 1 if r.returncode else 0
    for i, ext in lista:
        id_, depois = i['id'], OUT / (i['id'] + ext)
        if not depois.exists():
            print('sem prévia, não subiu:', id_)
            erros += 1
            continue
        antes = next((p for e in ('.mp4', '.jpg') for p in [OUT / 'antes' / (id_ + e)] if p.exists()), None)
        b = (banco or {}).get(id_)
        if not antes and b:
            alvo = rev / ('antes-' + id_ + ext)
            if baixar(url, cab, f'solo/{id_}{ext}', alvo) or (b.get('previa_path') and b.get('previa_hash') != i['hash']
                                                             and baixar(url, cab, b['previa_path'], alvo.with_suffix(Path(b['previa_path']).suffix))
                                                             and (alvo := alvo.with_suffix(Path(b['previa_path']).suffix))):
                antes = alvo
        try:
            junto = rev / f'{id_}-{i["hash"]}{ext}'
            montar(antes, depois, junto)
            if local:
                print('montado', junto)
                continue
            q = urllib.parse.quote(id_)
            for caminho, arq in ((f'solo/{id_}{ext}', depois), (junto.name, junto)):
                central.req('POST', f'{url}/storage/v1/object/catalogo/{urllib.parse.quote(caminho)}', cab, arq.read_bytes(),
                            central.TIPOS[arq.suffix], {'x-upsert': 'true'})
            central.req('POST', f'{url}/rest/v1/catalogo_itens?on_conflict=id', cab, [linhas[id_]],
                        extra={'Prefer': 'resolution=merge-duplicates,return=minimal'})
            central.req('PATCH', f'{url}/rest/v1/catalogo_itens?id=eq.{q}', cab, {'previa_path': junto.name, 'previa_hash': i['hash']},
                        extra={'Prefer': 'return=minimal'})
            print('subiu para revisão:', id_, '(antes | depois)' if antes else '(novo)')
        except Exception as e:   # um item com problema não segura os outros
            print('ERRO em', id_, ':', getattr(e, 'read', lambda: e)())
            erros += 1
    sys.exit(1 if erros else 0)


if __name__ == '__main__':
    main()
