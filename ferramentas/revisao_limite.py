"""Limite de revisões (Klistro, 29/12: os portões eram 71% do tempo até a prévia). Depois de LIMITE revisões que mediram a cena,
erro só de cena não barra mais a PRÉVIA: ela sai com a lista do que sobrou (out/…/sobrou.txt), para o dono ver e decidir.
Roteiro e voz (dado do jogo, texto, fala) sempre barram. O final continua exigindo APROVADA (quem chama passa etapa != 'previa')."""
import json, re

LIMITE = 2
BARRA = ('roteiro', 'voz')   # nunca liberados

def decide(out, res, do_cache, quebrou, etapa):
    """res = [(portão, erros, texto)]. Devolve (liberar a prévia?, nota para o relatório) e grava a contagem em out/rodadas.json."""
    arq, sobrou = f'{out}/rodadas.json', f'{out}/sobrou.txt'
    try: n = int(json.load(open(arq, encoding='utf-8'))['n'])
    except (OSError, ValueError, KeyError): n = 0
    tot = sum(max(0, e) for _, e, _ in res)
    completa = all(e >= 0 for _, e, _ in res) and not quebrou   # nada ficou sem rodar nem estourou o tempo
    mediu = any(p not in BARRA and p not in do_cache and e >= 0 and not t.startswith('INFO:') for p, e, t in res)
    n = 0 if tot == 0 else n + (1 if completa and mediu else 0)
    json.dump({'n': n}, open(arq, 'w', encoding='utf-8'))
    libera = (etapa == 'previa' and tot > 0 and completa and n >= LIMITE
              and not any(e > 0 for p, e, _ in res if p in BARRA))
    if not libera:
        try: import os; os.remove(sobrou)
        except OSError: pass
        return False, (f'\nrevisões medidas: {n} de {LIMITE} (depois disso, erro só de cena não barra a prévia)\n' if tot else '')
    linhas = [f'[{p}] {l.strip()}' for p, e, t in res if e > 0 for l in t.splitlines() if re.match(r'ERRO\b|\s+[\d.]+ s · pose', l)]
    open(sobrou, 'w', encoding='utf-8').write('\n'.join(linhas) + '\n')
    return True, f'\nPRÉVIA LIBERADA após {n} revisões com {tot} erro(s) de cena: entregar junto a lista de {sobrou}. Não está aprovada; o final continua barrado.\n'
