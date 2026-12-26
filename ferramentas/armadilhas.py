"""Erros que já voltaram, barrados no roteiro, antes de montar e de abrir o Chrome (26/12). Vale do EP69 em diante.
Uso: python ferramentas/armadilhas.py NN     (o decupagem.py e o conferir_roteiro.py chamam as mesmas funções)
  ARMADILHA …                 peça, clipe ou efeito de ferramentas/armadilhas.json
  CENÁRIO SEM INVENTÁRIO      falta a seção "## Cenário" (canal/roteiro.md §8.2): o que há em cada zona e o que não entra"""
import glob, json, os, re, sys, unicodedata
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DESDE, ATE = 69, 90
ZONAS = ('fundo', 'meio', 'frente', 'chao', 'paredes', 'fora', 'vivo', 'surpresa', 'nao entra')
sa = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s or '') if unicodedata.category(c) != 'Mn').lower()

def vale(nn): n = int(re.sub(r'\D', '', str(nn)) or 0); return DESDE <= n < ATE
def secao(texto, nome):
    m = re.search(r'^## ' + nome + r'\b[^\n]*\n(.*?)(?=^## |\Z)', texto, re.M | re.S); return m.group(1) if m else ''
def lista(): return json.load(open(os.path.join(RAIZ, 'ferramentas', 'armadilhas.json'), encoding='utf-8'))['armadilhas']

def cenario(texto):
    """[mensagens] do inventário "## Cenário": uma linha "- Zona: ..." por zona."""
    tem = {sa(k).strip(): v.strip() for k, v in re.findall(r'^\s*-\s*([^:\n]+):(.*)$', secao(texto, 'Cenário'), re.M)}
    falta = [z for z in ZONAS if len(tem.get(z, '')) < 3]
    return [f'CENÁRIO SEM INVENTÁRIO: falta em "## Cenário": {", ".join(falta)} (canal/roteiro.md §8.2; zona vazia = "nenhum: motivo")'] if falta else []

def pecas(texto, codigo='', itens=None):
    """[(nivel, mensagem)] das armadilhas na decupagem do roteiro e no epNN.js (sem comentários)."""
    alvo = (secao(texto, 'Decupagem') or texto) + '\n' + re.sub(r'(?m)(^|\s)//.*$', '', codigo)
    return [(a['nivel'], f'ARMADILHA {a["id"]}: {a["diz"]}. Use {a["use"]} ({a["origem"]})') for a in (lista() if itens is None else itens) if re.search(a['re'], alvo)]

def conferir(nn):
    """(erros, avisos) do episódio."""
    md = (sorted(glob.glob(os.path.join(RAIZ, 'roteiros', f'ep{int(nn):02d}-*.md'))) or [None])[0]
    if not (md and vale(nn)): return [], []
    texto = open(md, encoding='utf-8').read(); js = os.path.join(RAIZ, 'projeto', f'ep{nn}.js')
    p = pecas(texto, open(js, encoding='utf-8').read() if os.path.exists(js) else '')
    return cenario(texto) + [m for n, m in p if n == 'ERRO'], [m for n, m in p if n != 'ERRO']

if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    sys.stdout.reconfigure(encoding='utf-8')
    e, a = conferir(sys.argv[1])
    for m in a: print('AVISO', m)
    for m in e: print('ERRO', m)
    print(f'armadilhas EP{sys.argv[1]}: {len(e)} erro(s), {len(a)} aviso(s)'); sys.exit(1 if e else 0)
