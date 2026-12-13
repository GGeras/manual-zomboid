#!/usr/bin/env python3
"""Roteiros 3D da Central (Sandbox › Roteiros) -> pasta no repo para o Claude implementar. Só biblioteca padrão.

Uso (na raiz do repo):
  python plataforma/scripts/sandbox_roteiro.py --listar          # roteiros, etapa e número de takes
  python plataforma/scripts/sandbox_roteiro.py <id>              # baixa para projeto/roteiros-3d/<titulo>/:
      roteiro.md (ideia + takes na ordem + o que acontece em cada um), roteiro.json e take-01-<nome>.cena.json…
      Roteiro em "Pronto para o Claude" passa para "Em produção".
  python plataforma/scripts/sandbox_roteiro.py --status <id> feito   # rascunho | pronto | producao | feito

Cada take é uma cópia do cenário de origem (o original não muda). Montar a cena: projeto/cena.js com o .cena.json.
O texto do roteiro.md é o mesmo da Central (plataforma/app/src/sandbox/roteiros.ts, briefing()).
Precisa de SUPABASE_SECRET_KEY (ambiente ou .env na raiz), como o catalogo_central.py.
"""
import json, re, sys, unicodedata, urllib.parse
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from catalogo_central import RAIZ, env, req  # noqa: E402

ETAPAS = {'rascunho': 'Montando os mapas', 'pronto': 'Pronto para o Claude', 'producao': 'Em produção', 'feito': 'Feito'}


def slug(t):
    t = unicodedata.normalize('NFD', t).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', t).strip('-')[:40] or 'roteiro'


def arquivo(nome, n):
    return f'take-{n:02d}-{slug(nome)}.cena.json'


def briefing(r, takes, nome_de):
    """Mesmo texto de briefing() em roteiros.ts."""
    l = [f"# Roteiro 3D: {r['titulo']}", '', f"Etapa: {ETAPAS.get(r['status'], r['status'])} · {len(takes)} take(s) · id {r['id']}", '',
         '## Ideia', (r.get('ideia') or '').strip() or '(sem ideia escrita)', '', '## Sequência de mapas (ordem do vídeo)']
    for i, t in enumerate(takes, 1):
        origem = nome_de.get(t.get('origem_id'))
        l += ['', f"### Take {i} — {t['nome']}", f"Arquivo: {arquivo(t['nome'], i)}" + (f' · cópia de "{origem}"' if origem else ''), '',
              (t.get('nota') or '').strip() or '(sem nota: o que acontece neste take ainda não foi escrito)']
    l += ['', '## Para o Claude',
          '- Cada take é um mapa pronto: montar a cena com projeto/cena.js (câmera guardada = take). Não mudar o mapa sem pedir.',
          '- Ordem dos takes = ordem do vídeo. Mapa igual entre takes = mesmo lugar (continuidade).',
          '- Vídeo 3D é cinema (regra 17): canal/processo/16-video-3d-qualidade-e-custo.md e skill cinema-3d.',
          f"- Pacote: python plataforma/scripts/sandbox_roteiro.py {r['id']}"]
    return '\n'.join(l) + '\n'


def listar():
    url, cab = env()
    rs = req('GET', f'{url}/rest/v1/sandbox_roteiros?select=id,titulo,status,atualizado_em,sandbox_cenas(id)&order=atualizado_em.desc', cab)
    if not rs:
        print('Nenhum roteiro.')
    for r in rs:
        print(f"{r['id']}  {ETAPAS.get(r['status'], r['status']):<22} {len(r.get('sandbox_cenas') or []):>2} take(s)  {r['titulo']}")


def mudar_status(rid, status):
    if status not in ETAPAS:
        sys.exit('etapa: ' + ' | '.join(ETAPAS))
    url, cab = env()
    req('PATCH', f'{url}/rest/v1/sandbox_roteiros?id=eq.{urllib.parse.quote(rid)}', cab, {'status': status}, extra={'Prefer': 'return=minimal'})
    print(f'{rid} -> {ETAPAS[status]}')


def baixar(rid):
    url, cab = env()
    q = urllib.parse.quote(rid)
    rs = req('GET', f'{url}/rest/v1/sandbox_roteiros?id=eq.{q}&select=id,titulo,ideia,status', cab)
    if not rs:
        sys.exit(f'roteiro {rid} não encontrado (--listar mostra os ids)')
    r = rs[0]
    takes = req('GET', f'{url}/rest/v1/sandbox_cenas?roteiro_id=eq.{q}&select=id,nome,ordem,nota,origem_id,cena&order=ordem', cab)
    origens = sorted({t['origem_id'] for t in takes if t.get('origem_id')})
    nome_de = {}
    if origens:
        lista = ','.join(origens)
        nome_de = {c['id']: c['nome'] for c in req('GET', f'{url}/rest/v1/sandbox_cenas?id=in.({lista})&select=id,nome', cab)}
    pasta = RAIZ / 'projeto' / 'roteiros-3d' / slug(r['titulo'])
    pasta.mkdir(parents=True, exist_ok=True)
    for velho in pasta.glob('take-*.cena.json'):   # take removido ou renomeado na Central não fica para trás
        velho.unlink()
    for i, t in enumerate(takes, 1):
        (pasta / arquivo(t['nome'], i)).write_text(json.dumps(t['cena'], ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    (pasta / 'roteiro.md').write_text(briefing(r, takes, nome_de), encoding='utf-8')
    meta = {'id': r['id'], 'titulo': r['titulo'], 'ideia': r['ideia'], 'status': r['status'],
            'takes': [{'numero': i, 'id': t['id'], 'nome': t['nome'], 'nota': t.get('nota'), 'arquivo': arquivo(t['nome'], i),
                       'origem': {'id': t['origem_id'], 'nome': nome_de.get(t['origem_id'])} if t.get('origem_id') else None}
                      for i, t in enumerate(takes, 1)]}
    (pasta / 'roteiro.json').write_text(json.dumps(meta, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print(f"{r['titulo']}: {len(takes)} take(s) em {pasta.relative_to(RAIZ).as_posix()}/ (leia roteiro.md)")
    if r['status'] == 'pronto':
        mudar_status(r['id'], 'producao')


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or '-h' in a or '--help' in a:
        print(__doc__)
    elif a[0] == '--listar':
        listar()
    elif a[0] == '--status' and len(a) == 3:
        mudar_status(a[1], a[2])
    else:
        baixar(a[0])
