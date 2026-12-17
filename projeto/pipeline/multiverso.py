"""Catálogo MULTIVERSO (Jose, 17/12): tudo o que os vídeos usam e NÃO é do jogo (desenho animado, memes, personagens
de fora, sons sintetizados, dublagem). Fica separado do catálogo do Zomboid: categorias com prefixo `mv_` (a Central
mostra numa aba própria). Serve para outra estética de vídeo; não entra nos vídeos de dicas (regras 2 e 14 do CLAUDE.md).

  python projeto/pipeline/multiverso.py            # lista os itens
  python projeto/pipeline/multiverso.py --gerar    # grava só os itens mv_* dentro do catalogo.json (sem precisar do LFS)
  python projeto/pipeline/multiverso.py --previas  # copia as prévias de assets/multiverso/previas para out/catalogo

O catalogo.py --gerar também chama inventario() daqui, então os itens não somem quando o catálogo do jogo é regerado.
Prévia: arquivo fixo em projeto/assets/multiverso/previas/<id>.jpg|.mp3 (quadro do vídeo onde o item aparece, ou o áudio).
Item novo: uma linha em ITENS + a prévia nessa pasta.
"""
import hashlib, json, os, re, shutil, sys

PROJ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PREV = os.path.join(PROJ, 'assets', 'multiverso', 'previas')
CATEGORIAS = ('mv_personagem', 'mv_efeito', 'mv_animacao', 'mv_som', 'mv_meme', 'mv_fala')

# (id, nome, categoria, arquivo#símbolo, uso/parametros)
ITENS = [
    ('mv_personagem.chapolin', 'Herói de vermelho (antenas, roupa e coração no peito)', 'mv_personagem', 'epsite.js#PELE_C', 'epsite.js: veste("chap") + ANTENAS'),
    ('mv_efeito.antenas', 'Antenas com bolinha (cabeça)', 'mv_efeito', 'epsite.js#ANTENAS', 'presas ao osso Bip01_Head'),
    ('mv_efeito.marreta', 'Marreta de brinquedo gigante', 'mv_efeito', 'cinema/toon.js#criarMarreta', 'criarMarreta({ escala })'),
    ('mv_efeito.piao', 'Pião/tornado de briga (gira e troca a roupa)', 'mv_efeito', 'cinema/toon.js#criarPiao', 'criarPiao({ antes, depois })'),
    ('mv_efeito.olhos', 'Olhos arregalados de desenho', 'mv_efeito', 'cinema/toon.js#criarOlhos', 'criarOlhos({ distancia, tamanho })'),
    ('mv_efeito.tela_quebrada', 'Tela quebrada (trinca + falha de imagem)', 'mv_efeito', 'cinema/toon.js#criarTelaQuebrada', 'criarTelaQuebrada({ impacto, volta })'),
    ('mv_efeito.cara_triste', 'Cara triste com nuvem de chuva', 'mv_efeito', 'cinema/toon.js#criarCaraTriste', 'criarCaraTriste({ pele, cabelo })'),
    ('mv_efeito.cara_brava', 'Cara brava com fogo na cabeça', 'mv_efeito', 'cinema/toon.js#criarCaraBrava', 'criarCaraBrava()'),
    ('mv_efeito.estrelas', 'Estrelas rodando (tontura)', 'mv_efeito', 'epsite.js#ESTRELA', 'sprites amarelos sobre a cabeça'),
    ('mv_efeito.nuvem_briga', 'Nuvem de briga (tufos brancos)', 'mv_efeito', 'epsite.js#NUVEM_TX', 'nuvem(f, x, z)'),
    ('mv_efeito.gotas', 'Gotas/chuva da nuvem triste', 'mv_efeito', 'epsite.js#GOTAS', 'linhas azuis caindo'),
    ('mv_efeito.persiana', 'Persiana que desce (transição)', 'mv_efeito', 'epsite.js#PERS', 'poePersiana(f)'),
    ('mv_efeito.bloco_presente', 'Bloco de zumbi compactado com laço de presente', 'mv_efeito', 'epsite.js#CUBO', 'cai do céu; cabeça do zumbi no topo'),
    ('mv_efeito.celular', 'Celular gigante com o site (telão)', 'mv_efeito', 'epsite.js#TELAO', 'telas de assets/site/<nome>-tela.jpg'),
    ('mv_animacao.braco_estica', 'Braço que estica até a tela', 'mv_animacao', 'epsite.js#ESTICA', 'aponta para o celular'),
    ('mv_animacao.chapolin_bracos', 'Pose de herói (braços do herói de vermelho)', 'mv_animacao', 'epsite.js#chapBracos', 'entre pop e desvira'),
    ('mv_animacao.zumbi_prensado', 'Zumbi prensado em bloco (cabeça grande)', 'mv_animacao', 'epsite.js#PRENSA', 'z_getup encolhido + ZB.posClip'),
    ('mv_meme.opa', 'Meme "Opaa"', 'mv_meme', 'audio/site/opa-meme.mp3', 'áudio'),
    ('mv_meme.chapolin_pancada', 'Meme: pancada da marreta do herói', 'mv_meme', 'audio/site/chapolin-pancada.mp3', 'áudio'),
    ('mv_meme.chapolin_nao_aguenta', 'Meme: "não aguenta a brincadeira"', 'mv_meme', 'audio/site/chapolin-nao-aguenta.mp3', 'áudio'),
    ('mv_meme.baixa_a_mao', 'Texto de meme "Baixa a mão monark kkkkjota"', 'mv_meme', 'epsite.plano.json#legenda.forte.textos', 'legenda forte, discreta'),
]
TOON = ('apito_desce', 'boing', 'awooga', 'pop', 'zip', 'tornado', 'tornado_c', 'tada', 'persiana', 'cai', 'estica', 'volta',
        'risco', 'radio_ch', 'glitch', 'tampa', 'chaleira')
TOON_NOME = {'apito_desce': 'Apito descendo', 'awooga': 'Buzina awooga', 'tornado_c': 'Tornado (curto)', 'tada': 'Tchã-ram',
             'cai': 'Queda', 'estica': 'Estica (elástico)', 'volta': 'Volta (elástico)', 'risco': 'Risco de lápis',
             'radio_ch': 'Chiado de rádio', 'tampa': 'Tampa de panela', 'chaleira': 'Apito de chaleira'}
for n in TOON:
    ITENS.append(('mv_som.' + n, 'Som de desenho: ' + TOON_NOME.get(n, n.capitalize()), 'mv_som', 'epsite.sfx.py#TOON.' + n, 'sintetizado (ffmpeg aevalsrc)'))
ITENS.append(('mv_som.trombone', 'Som de desenho: trombone triste (uá uá uá uááá)', 'mv_som', 'epsite.sfx.py#TOON.trombone', 'sintetizado, 4 notas'))
for k in range(1, 26):
    ITENS.append(('mv_fala.site_f%02d' % k, 'Dublagem especial do site: fala %02d' % k, 'mv_fala', 'audio/site/f%02d.mp3' % k, 'ElevenLabs'))


def _ler(rel):
    p = os.path.join(PROJ, rel)
    with open(p, 'rb') as f:
        return f.read()


def _codigo(arquivo):
    """Texto que entra no hash: a declaração no código (#símbolo) ou o próprio arquivo (áudio)."""
    rel, _, sim = arquivo.partition('#')
    b = _ler(rel)
    if not sim:
        m = re.search(rb'oid sha256:([0-9a-f]{64})', b[:200]) if b.startswith(b'version https://git-lfs') else None
        return m.group(1).decode() if m else hashlib.sha256(b).hexdigest()   # áudio: oid do LFS = sha256 do arquivo (igual com ou sem git lfs pull)
    src = b.decode('utf-8')
    if sim.startswith('TOON.'):
        n = sim[5:]
        if n == 'trombone':
            return ''.join(l for l in src.splitlines() if 'trombone' in l)
        return next(l for l in src.splitlines() if l.lstrip().startswith("'%s':" % n))
    if rel.endswith('.json'):
        return json.dumps(json.loads(src)['legenda']['forte']['textos'], ensure_ascii=False)
    m = re.search(r'^(?:export )?(?:async )?(?:function|const|let)\s+' + re.escape(sim) + r'\b', src, re.M)
    if not m:
        raise SystemExit('multiverso: %s não achado em %s' % (sim, rel))
    n = re.search(r'^(export |const |let |function |class )', src[m.end():], re.M)
    return src[m.start():m.end() + n.start() if n else len(src)]


def _previa(id_):
    for e, t in (('.jpg', 'imagem'), ('.mp3', 'audio')):
        if os.path.exists(os.path.join(PREV, id_ + e)):
            return t
    return 'imagem'


def inventario():
    out = []
    for id_, nome, cat, arq, uso in ITENS:
        assert cat in CATEGORIAS, cat
        out.append({'id': id_, 'nome': nome, 'categoria': cat, 'arquivo': arq, 'parametros': uso,
                    'episodios': ['site'] if 'site' in arq or arq.startswith(('epsite', 'cinema/toon')) else [],
                    'hash': hashlib.sha1(_codigo(arq).encode('utf-8')).hexdigest()[:10], 'previa': _previa(id_)})
    return out


def previas(dst=os.path.join(PROJ, 'out', 'catalogo')):
    """Copia as prévias fixas para out/catalogo e marca o hash no previas.json (o catalogo_central.py --previas sobe)."""
    os.makedirs(dst, exist_ok=True)
    man_p = os.path.join(dst, 'previas.json')
    man = json.load(open(man_p, encoding='utf-8')) if os.path.exists(man_p) else {}
    n = 0
    for it in inventario():
        for e in ('.jpg', '.mp3'):
            src = os.path.join(PREV, it['id'] + e)
            if os.path.exists(src) and os.path.getsize(src) > 200:
                shutil.copyfile(src, os.path.join(dst, it['id'] + e)); man[it['id']] = it['hash']; n += 1
    json.dump(man, open(man_p, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print('multiverso: %d prévias em %s' % (n, dst))


if __name__ == '__main__':
    itens = inventario()
    if '--gerar' in sys.argv:
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
        import catalogo as C
        antigos = C.carregar()
        resto = [a for a in antigos.values() if not a['categoria'].startswith('mv_')]
        novos = C.mesclar(itens, antigos)
        C.escrever(resto + novos)
        print('multiverso: %d itens gravados no catalogo.json (%d do jogo intactos)' % (len(novos), len(resto)))
    elif '--previas' in sys.argv:
        previas()
    else:
        from collections import Counter
        for k, v in Counter(i['categoria'] for i in itens).items():
            print('%-14s %3d' % (k, v))
