"""Transições de animação do jogo -> clipes do projeto, lidas só dos AnimSets (player e zombie).

Uso (raiz do repo):  python ferramentas/dados_jogo/transicoes.py [caminho/da/pasta/media]
Saída: projeto/assets/pz/transicoes.json (GERADO, não editar):
  mistura {clipe: s}         m_BlendTime do nó que toca o clipe (tempo de entrada); o mais comum quando há vários nós
  saida   {clipe: s}         m_BlendOutTime
  vel     {clipe: k}         m_SpeedScale numérico (o que é variável do jogo fica de fora)
  laco    {clipe: bool}      m_Looped (padrão do jogo: true)
  gestos  {valor de Ext: {arma: clipe}}   player/ext: o que o corpo faz quando está parado (arma = condição Weapon; '' = mãos livres)
  pontes  {"de>para": {clipe, entra, sai}}   m_Transitions com m_AnimName: o clipe de PASSAGEM que o jogo toca entre os dois
Só entra clipe que existe no projeto. Consumidores: projeto/tomada.js (seq), projeto/pipeline/medir_fluidez.mjs, ferramentas/sequencia.py.
"""
import collections, glob, json, os, sys
import xml.etree.ElementTree as ET

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.abspath(os.path.join(AQUI, '..', '..'))
LISTA = os.path.join(RAIZ, 'projeto', 'pipeline', 'pz', 'lista.json')
INDICE = os.path.join(RAIZ, 'projeto', 'assets', 'pz', 'clips', '_index.js')
SAIDA = os.path.join(RAIZ, 'projeto', 'assets', 'pz', 'transicoes.json')
CAND = [f'{d}:/{p}steamapps/common/ProjectZomboid/media' for d in 'CDEFGH' for p in ('Program Files (x86)/Steam/', 'SteamLibrary/', 'Steam/', 'Games/Steam/')]


def achar_media():
    if len(sys.argv) > 1:
        return sys.argv[1]
    for c in CAND:
        if os.path.isdir(c):
            return c
    sys.exit('Pasta media do jogo não encontrada: passe o caminho.')


def clipes_projeto():
    """arquivo do jogo (minúsculo, sem extensão) -> nomes no projeto (base e lote: os dois valem)"""
    m = collections.defaultdict(list)
    base = lambda a: os.path.splitext(os.path.basename(a))[0].lower()
    for nome, arq in json.load(open(LISTA, encoding='utf-8')).get('clips', {}).items():
        if '*' not in arq:
            m[base(arq)].append(nome)
    s = open(INDICE, encoding='utf-8').read()
    for nome, (_l, _q, arq) in json.loads(s[s.index('{'):s.rindex('}') + 1]).items():
        if nome not in m[base(arq)]:
            m[base(arq)].append(nome)
    return m


def num(t):
    try:
        return round(float(t), 3)
    except (TypeError, ValueError):
        return None


def main():
    media, C = achar_media(), clipes_projeto()
    mist, sai, vel, laco = (collections.defaultdict(list) for _ in range(4))
    pontes, faltam, gestos = {}, set(), {}
    for conj in ('player', 'zombie'):
        nos, lista = collections.defaultdict(list), []
        for arq in sorted(glob.glob(os.path.join(media, 'AnimSets', conj, '**', '*.xml'), recursive=True)):
            r = ET.parse(arq).getroot()
            pai, visto = r, {arq}
            campos, cond = {}, {}
            # x_extends: o que o nó não diz vem do pai (mesma regra do acao_clipe.py)
            while True:
                for k in ('m_AnimName', 'm_BlendTime', 'm_BlendOutTime', 'm_SpeedScale', 'm_Looped', 'm_Name'):
                    if k not in campos and pai.findtext(k):
                        campos[k] = pai.findtext(k).strip()
                # a condição herda campo a campo pelo x_name (condição sem nome no filho = o nome está no pai)
                for c in pai.findall('m_Conditions'):
                    q = cond.setdefault(c.get('x_name'), {})
                    for k in ('m_Name', 'm_Value'):
                        if k not in q and c.findtext(k):
                            q[k] = c.findtext(k).strip()
                ext = pai.get('x_extends')
                prox = os.path.normpath(os.path.join(os.path.dirname(arq), ext)) if ext else None
                if not prox or prox in visto or not os.path.isfile(prox):
                    break
                visto.add(prox)
                pai = ET.parse(prox).getroot()
            nome = campos.get('m_Name') or os.path.splitext(os.path.basename(arq))[0]
            anim = campos.get('m_AnimName')
            nos[nome.lower()].append(anim)
            cv = collections.defaultdict(list)
            for q in cond.values():
                cv[q.get('m_Name', '').lower()].append(q.get('m_Value', ''))
            if conj == 'player' and os.sep + 'ext' + os.sep in arq and cv['ext'] and 'true' not in cv['sneaking'] and 'true' not in cv['sitonground']:
                for c in C.get((anim or '').lower(), [])[-1:]:
                    for a in cv['weapon'] or ['']:
                        gestos.setdefault(cv['ext'][0], {}).setdefault(a.lower(), c)
            lista.append((anim, r.findall('m_Transitions')))
            for c in C.get((anim or '').lower(), []):
                for d, k in ((mist, 'm_BlendTime'), (sai, 'm_BlendOutTime'), (vel, 'm_SpeedScale')):
                    v = num(campos.get(k))
                    if v is not None:
                        d[c].append(v)
                laco[c].append(campos.get('m_Looped', 'true').lower() != 'false')
        for anim, trs in lista:
            for t in trs:
                ponte, alvo = t.findtext('m_AnimName'), t.findtext('m_Target')
                if not (anim and ponte and alvo):
                    continue
                pc = C.get(ponte.lower())
                if not pc:
                    faltam.add(ponte)
                    continue
                for para in {a for a in nos.get(alvo.lower(), []) if a}:
                    for a in C.get(anim.lower(), []):
                        for b in C.get(para.lower(), []):
                            if a != b:
                                e = {'clipe': pc[-1], 'entra': num(t.findtext('m_blendInTime')), 'sai': num(t.findtext('m_blendOutTime'))}
                                pontes.setdefault(a + '>' + b, {k: v for k, v in e.items() if v is not None})
    comum = lambda d: {k: collections.Counter(v).most_common(1)[0][0] for k, v in sorted(d.items())}
    out = {'_sobre': 'GERADO por ferramentas/dados_jogo/transicoes.py dos AnimSets do jogo (não editar). mistura/saida em segundos; '
                     'pontes["de>para"] = clipe de passagem que o jogo toca entre os dois.',
           'mistura': comum(mist), 'saida': comum(sai), 'vel': comum(vel), 'laco': comum(laco), 'gestos': dict(sorted(gestos.items())), 'pontes': dict(sorted(pontes.items()))}
    with open(SAIDA, 'w', encoding='utf-8', newline='\n') as f:
        json.dump(out, f, ensure_ascii=False, indent=0, separators=(',', ':'))
        f.write('\n')
    print({k: len(v) for k, v in out.items() if k[0] != '_'}, 'pontes do jogo sem clipe no projeto:', sorted(faltam))


if __name__ == '__main__':
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    main()
