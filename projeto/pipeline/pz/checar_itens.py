#!/usr/bin/env python3
"""checar_itens.py — confere os objetos do jogo já baixados (assets/pz/itens) contra as regras aprendidas na revisão do Jose (07/12), ANTES de renderizar prévia.
Uso (de projeto/): python pipeline/pz/checar_itens.py [--lista] [--estrito]
  1. tamanho: maior lado < 3 cm (prévia quase vazia; foi o erro dos objetos .fbx com scale 0,01) -> confira;
  2. eixo fino: o eixo mais fino não é o vertical e é < 75% do lado médio (objeto achatado "em pé": anotação 'Virado para o lado errado');
  3. apoio: base (menor y) fora de 0 (flutua ou afunda).
Itens aprovados na Central (out/catalogo/status.json, se existir) não entram. Sai com erro só com --estrito."""
import sys, os, json
HERE = os.path.dirname(os.path.abspath(__file__)); DIR = os.path.join(HERE, '..', '..', 'assets', 'pz', 'itens')
OUT = os.path.join(HERE, '..', '..', 'out', 'catalogo', 'status.json')


def le(p): s = open(p, encoding='utf8').read(); return json.loads(s[s.index('{'):s.rindex('}') + 1])


def main():
    aprov = set()
    if os.path.exists(OUT):
        aprov = {k[7:] for k, x in le(OUT)['itens'].items() if k.startswith('objeto.') and x.get('etapa') == 'aprovado'}
    ruins = {'pequeno': [], 'eixo fino': [], 'apoio': []}; n = 0
    for f in sorted(os.listdir(DIR)):
        if not f.endswith('.js') or f == '_index.js': continue
        try: lote = le(os.path.join(DIR, f))
        except ValueError: print('  sem JSON (ponteiro LFS? rode git lfs pull):', f); continue
        for k, d in lote.get('mesh', {}).items():   # 15/12: lote de outra frente sem 'mesh'/'ext' (cabelos, índice de carcaças) não é objeto de chão
            if k in aprov or 'ext' not in d: continue
            n += 1; ex, ey, ez = d['ext']; o = sorted((ex, ey, ez)); ys = d['pos'][1::3]
            if o[2] < .03: ruins['pequeno'].append(k)
            if min(ex, ez) < ey and min(ex, ez) < .75 * o[1]: ruins['eixo fino'].append(k)
            if abs(min(ys)) > .002: ruins['apoio'].append(k)
    print('objetos conferidos:', n, '(aprovados fora)')
    for t, v in ruins.items():
        print(' ', t, len(v), (' '.join(v[:30]) + (' ...' if len(v) > 30 else '')) if '--lista' in sys.argv or len(v) <= 12 else '')
    return 1 if '--estrito' in sys.argv and any(ruins.values()) else 0


if __name__ == '__main__': sys.exit(main())
