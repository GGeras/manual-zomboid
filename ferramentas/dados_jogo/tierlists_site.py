#!/usr/bin/env python3
"""tierlists_site.py — monta as tierlists oficiais do site com TODOS os itens de cada tipo, tirados dos dados do jogo.

Lê referencias/dados-do-jogo (gerado do jogo instalado, B42) e escreve:
  site/src/lib/tierlist/jogo.json          grupos, colunas e ficha de cada item (o site junta com os votos do banco)
  site/supabase/migrations/<data>_tierlists_jogo.sql   itens das 5 tierlists oficiais (o banco só guarda id, nome, ícone)
  site/assets.json (lista "itens")         ícones que o site copia de projeto/assets/items
Ícones de traço e de profissão saem do UI2.pack do jogo (projeto/pipeline/pz/unpack.py) para projeto/assets/items.
Item sem ícone no jogo fica de fora (regra do site: todo item da tierlist tem ícone).

Uso: python ferramentas/dados_jogo/tierlists_site.py [pasta media do jogo]
"""
import json, os, re, sys, unicodedata

RAIZ = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
DADOS = os.path.join(RAIZ, 'referencias', 'dados-do-jogo')
ITENS_PNG = os.path.join(RAIZ, 'projeto', 'assets', 'items')
SITE = os.path.join(RAIZ, 'site')
MIGRACAO = os.path.join(SITE, 'supabase', 'migrations', '20261215150000_tierlists_jogo.sql')
BUILD = 'B42.22'

def tabela(arq):
    linhas = [l for l in open(os.path.join(DADOS, arq), encoding='utf-8') if l.startswith('|')]
    cab = [c.strip() for c in linhas[0].strip().strip('|').split('|')]
    out = []
    for l in linhas[2:]:
        cel = [c.strip() for c in l.rstrip('\n').strip().strip('|').split('|')]
        out.append(dict(zip(cab, cel)))
    return out

def num(t):
    t = (t or '').strip().replace(',', '.')
    try: return float(t)
    except ValueError: return None

def br(v, casas=2):
    if v is None: return '—'
    s = f'{v:.{casas}f}'.rstrip('0').rstrip('.')
    return s.replace('.', ',')

def slug(t):
    t = unicodedata.normalize('NFD', t).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', t).strip('-')[:40].strip('-')

ITENS = json.load(open(os.path.join(DADOS, 'itens.json'), encoding='utf-8'))
TEM_PNG = {f[:-4] for f in os.listdir(ITENS_PNG) if f.endswith('.png')}

def icone_de(linha_icone, item_id):
    """ícone da tabela; se faltar, o Icon ou o 1º IconsForTexture do script do item (Item_<nome>)."""
    cand = []
    if linha_icone and 'falta' not in linha_icone: cand.append(linha_icone.strip())
    v = ITENS.get(item_id, {})
    for ic in [v.get('Icon')] + (v.get('IconsForTexture') or '').split(';'):
        if ic: cand += [f'Item_{ic.strip()}', ic.strip()]
    for c in cand:
        if c in TEM_PNG: return c
    return None

def duas_maos(item_id):
    v = ITENS.get(item_id, {})
    return str(v.get('TwoHandWeapon', '')).lower() == 'true' or str(v.get('RequiresEquippedBothHands', '')).lower() == 'true'

# nomes de habilidade que a tabela traz em inglês -> nome do jogo em PT-BR (habilidades.md: Foraging, Sneaking, Lightfooted)
HAB = {'PlantScavenging': 'Coleta', 'Sneak': 'Furtividade', 'Lightfoot': 'Discrição'}
def habilidades(t):
    out = []
    for p in [x.strip() for x in (t or '').split(',') if x.strip()]:
        m = re.match(r'(.+?)\s*\+(-?\d+)$', p)
        if not m: continue
        nome, n = HAB.get(m.group(1).strip(), m.group(1).strip()), int(m.group(2))
        out.append(f'{nome} {"+" if n > 0 else "−"}{abs(n)}')
    return out

def receitas(t):
    todas = [x.strip() for x in (t or '').split(',') if x.strip()]
    # só as que o jogo traduz (as outras aparecem em inglês interno: contamos, não inventamos nome)
    trad = [x for x in todas if ' ' in x and not re.match(r'^[A-Za-z_]+$', x) and not x.startswith('base:')]
    return len(todas), sorted(set(trad))

def unico(lista):
    vistos = {}
    for it in lista:
        base = it['id'] or 'item'
        n, i = base, 2
        while n in vistos: n = f'{base[:37]}-{i}'; i += 1
        it['id'] = n; vistos[n] = 1
    return lista

# ---------------------------------------------------------------- armas corpo a corpo
CATS = [('Machados', 'machados'), ('Lâminas Longas', 'laminas-longas'), ('Lâminas Curtas', 'laminas-curtas'),
        ('Contundentes Longos', 'contundentes-longos'), ('Contundentes Curtos', 'contundentes-curtos'), ('Lanças', 'lancas')]
def corpo_a_corpo():
    por_nome = {}
    for r in tabela('armas-corpo-a-corpo.md'):
        cat = r['categoria']
        grupo = next((g for n, g in CATS if n in cat), None)
        if not grupo: continue
        dmin, dmax = num(r['dano mín']), num(r['dano máx'])
        if not dmax: continue
        ic = icone_de(r['ícone'], r['id'])
        if not ic: continue
        nome = r['nome PT-BR']
        if re.search(r'debug|desenvolvimento|não gerar', nome, re.I): continue   # itens de teste do jogo
        chave = (nome, r['dano mín'], r['dano máx'], r['peso'])
        if nome in por_nome:   # mesmo nome: fica um só (variações de cor/material com o mesmo número)
            if chave == por_nome[nome]['_chave']: continue
            nome = f"{nome} ({br(num(r['peso']))} kg)"
            if nome in por_nome: continue
        maos = 2 if duas_maos(r['id']) else 1
        peso, alc, crit = num(r['peso']), num(r['alcance']), num(r['crítico %'])
        cond, quebra = num(r['condição']), num(r['quebra 1 em N'])
        por_nome[nome] = {
            '_chave': chave, 'id': slug(nome), 'nome': nome, 'icone': ic, 'grupo': grupo, 'maos': maos,
            'resumo': [f'{br(peso)} kg', f'dano {br(dmin)}–{br(dmax)}'],
            'ficha': [['Mãos', '2 mãos' if maos == 2 else '1 mão'], ['Peso', f'{br(peso)} kg'], ['Dano base', f'{br(dmin)} a {br(dmax)}'],
                      ['Alcance', br(alc)], ['Crítico', f'{br(crit)}%' if crit is not None else '—'], ['Alvos por golpe', r['alvos'] or '—'],
                      ['Condição máxima', br(cond)], ['Desgaste', f'1 em {br(quebra)}' if quebra else '—']]
                     + ([['Tipo', 'Improvisada']] if 'improvisada' in cat else []),
            'valores': {'maos': maos, 'peso': peso, 'dano': dmax, 'danomin': dmin, 'alcance': alc, 'critico': crit, 'condicao': cond},
        }
    itens = sorted(por_nome.values(), key=lambda x: ([g for _, g in CATS].index(x['grupo']), -(x['valores']['dano'] or 0), x['nome']))
    for x in itens: x.pop('_chave')
    return {
        'grupos': [{'id': g, 'nome': n} for n, g in CATS],
        'colunas': [{'id': 'maos', 'rotulo': 'Mãos'}, {'id': 'peso', 'rotulo': 'Peso (kg)'}, {'id': 'dano', 'rotulo': 'Dano máx.'},
                    {'id': 'danomin', 'rotulo': 'Dano mín.'}, {'id': 'alcance', 'rotulo': 'Alcance'}, {'id': 'critico', 'rotulo': 'Crítico %'},
                    {'id': 'condicao', 'rotulo': 'Condição'}],
        'itens': unico(itens),
    }

# ---------------------------------------------------------------- armas de fogo
MUNICAO = {'bullets_9mm': 'Base.Bullets9mm', 'bullets_45': 'Base.Bullets45', 'bullets_44': 'Base.Bullets44', 'bullets_38': 'Base.Bullets38',
           'bullets_357': 'Base.Bullets357', 'bullets_556': 'Base.556Bullets', 'bullets_308': 'Base.308Bullets', 'bullets_3030': 'Base.3030Bullets',
           'shotgun_shells': 'Base.ShotgunShells'}
GRUPOS_FOGO = [('pistolas', 'Pistolas e revólveres'), ('espingardas', 'Espingardas'), ('rifles', 'Rifles e carabinas')]
def de_fogo():
    itens = []
    for r in tabela('armas-de-fogo.md'):
        dmax = num(r['dano máx'])
        if not dmax: continue   # brinquedo
        ic = icone_de(r['ícone'], r['id'])
        if not ic: continue
        tok = r['munição'].replace('base:', '')
        mun = ITENS.get(MUNICAO.get(tok, ''), {}).get('pt', tok).replace('Munição ', '')
        maos = 2 if duas_maos(r['id']) else 1
        grupo = 'espingardas' if tok == 'shotgun_shells' else ('rifles' if maos == 2 else 'pistolas')
        peso, dmin, alc, pente, som, crit, acerto = (num(r[k]) for k in ('peso', 'dano mín', 'alcance', 'pente', 'raio do som', 'crítico %', 'acerto'))
        itens.append({
            'id': slug(r['nome PT-BR']), 'nome': r['nome PT-BR'], 'icone': ic, 'grupo': grupo, 'maos': maos,
            'resumo': [f'{br(peso)} kg', f'dano {br(dmin)}–{br(dmax)}'],
            'ficha': [['Munição', mun], ['Mãos', '2 mãos' if maos == 2 else '1 mão'], ['Peso', f'{br(peso)} kg'], ['Dano base', f'{br(dmin)} a {br(dmax)}'],
                      ['Alcance', br(alc)], ['Pente', br(pente)], ['Acerto base', f'{br(acerto)}%'], ['Crítico', f'{br(crit)}%'], ['Raio do som', br(som)]],
            'valores': {'peso': peso, 'dano': dmax, 'danomin': dmin, 'alcance': alc, 'pente': pente, 'som': som},
        })
    ordem = [g for g, _ in GRUPOS_FOGO]
    itens.sort(key=lambda x: (ordem.index(x['grupo']), -x['valores']['dano'], x['nome']))
    return {'grupos': [{'id': g, 'nome': n} for g, n in GRUPOS_FOGO],
            'colunas': [{'id': 'peso', 'rotulo': 'Peso (kg)'}, {'id': 'dano', 'rotulo': 'Dano máx.'}, {'id': 'danomin', 'rotulo': 'Dano mín.'},
                        {'id': 'alcance', 'rotulo': 'Alcance'}, {'id': 'pente', 'rotulo': 'Pente'}, {'id': 'som', 'rotulo': 'Raio do som'}],
            'itens': unico(itens)}

# ---------------------------------------------------------------- mochilas e bolsas
LUGAR = {'back': 'costas', 'satchel': 'ombro', 'fannypackfront': 'cintura', 'fannypackback': 'cintura', 'webbing': 'peito', 'ammostrap': 'peito', 'mão': 'mao'}
GRUPOS_BOLSA = [('costas', 'Mochilas (costas)'), ('ombro', 'Bolsas de ombro'), ('cintura', 'Pochetes (cintura)'), ('peito', 'Coletes e cintos'), ('mao', 'Na mão')]
def mochilas():
    por_nome = {}
    for r in tabela('bolsas.md'):
        red, cap, peso = num(r['redução de peso %']), num(r['capacidade']), num(r['peso'])
        grupo = LUGAR.get(r['equipa em'])
        if not grupo or not red or not cap: continue
        if grupo == 'mao' and cap < 4: continue   # chaveiro, caixinha, saquinho: recipiente do jogo, não bolsa de carregar
        ic = icone_de(r['ícone'], r['id'])
        nome = r['nome PT-BR']
        chave = (r['capacidade'], r['redução de peso %'], r['peso'])
        ant = por_nome.get(nome)
        if ant:
            if ant['_chave'] == chave:
                if not ant['icone'] and ic: ant['icone'] = ic
                continue
            nome = f'{nome} ({br(cap)}, −{br(red)}%)'
            if nome in por_nome: continue
        vel = num(r['veloc. corrida'])
        por_nome[nome] = {
            '_chave': chave, 'id': slug(nome), 'nome': nome, 'icone': ic, 'grupo': grupo,
            'resumo': [f'cap. {br(cap)}', f'−{br(red)}%', f'{br(peso)} kg'],
            'ficha': [['Capacidade', br(cap)], ['Redução de peso', f'{br(red)}%'], ['Peso vazia', f'{br(peso)} kg']]
                     + ([['Velocidade de corrida', f'×{br(vel)}']] if vel else []),
            'valores': {'capacidade': cap, 'reducao': red, 'peso': peso, 'velocidade': vel},
        }
    itens = [x for x in por_nome.values() if x['icone']]
    ordem = [g for g, _ in GRUPOS_BOLSA]
    itens.sort(key=lambda x: (ordem.index(x['grupo']), -x['valores']['capacidade'], x['nome']))
    for x in itens: x.pop('_chave')
    return {'grupos': [{'id': g, 'nome': n} for g, n in GRUPOS_BOLSA if any(x['grupo'] == g for x in itens)],
            'colunas': [{'id': 'capacidade', 'rotulo': 'Capacidade'}, {'id': 'reducao', 'rotulo': 'Redução %'}, {'id': 'peso', 'rotulo': 'Peso (kg)'},
                        {'id': 'velocidade', 'rotulo': 'Veloc. corrida'}],
            'itens': unico(itens)}

# ---------------------------------------------------------------- traços
def icone_traco(tid):
    n = 'trait_' + tid.replace(' ', '_')
    return n if n in TEM_PNG else None

def tracos():
    t = tabela('tracos.md')
    nomes = {r['id']: r['traço PT-BR'] for r in t}
    itens = []
    for r in t:
        if r['só de profissão']: continue
        custo = int(r['custo'])
        tid = r['id'].replace('base:', '')
        ic = icone_traco(tid)
        if not ic: continue
        rotulo = ('−' if custo > 0 else '+') + str(abs(custo))   # como o jogo mostra (CharacterTraitDefinition.getRightLabel)
        xp = habilidades(r['XP inicial'])
        excl = [x.strip() for x in r['exclui'].split(',') if x.strip()]
        texto = r['descrição do jogo'].replace('<br>', '\n').strip()
        n_rec, rec = receitas(r['receitas'])
        ficha = [['Custo', f'{rotulo} pontos' if custo > 0 else f'{rotulo} pontos (dá pontos)']]
        if xp: ficha.append(['XP inicial', ', '.join(xp)])
        if n_rec: ficha.append(['Receitas conhecidas', str(n_rec)])
        if excl: ficha.append(['Não combina com', ', '.join(excl)])
        itens.append({'id': slug(r['traço PT-BR']), 'nome': r['traço PT-BR'], 'icone': ic, 'grupo': 'positivos' if custo > 0 else 'negativos',
                      'etiqueta': {'texto': rotulo, 'bom': custo > 0}, 'resumo': xp[:2], 'texto': texto, 'ficha': ficha,
                      'lista': rec, 'valores': {'custo': custo}})
    itens.sort(key=lambda x: (x['grupo'] != 'positivos', -abs(x['valores']['custo']), x['nome']))
    return {'grupos': [{'id': 'positivos', 'nome': 'Traços positivos'}, {'id': 'negativos', 'nome': 'Traços negativos'}],
            'colunas': [{'id': 'custo', 'rotulo': 'Pontos'}], 'itens': unico(itens)}

# ---------------------------------------------------------------- profissões
def desc_prof(media):
    if not media: return {}
    p = os.path.join(media, 'lua', 'shared', 'Translate', 'PTBR', 'UI.json')
    if not os.path.exists(p): return {}
    raw = open(p, 'rb').read()
    try: t = raw.decode('utf-8')
    except UnicodeDecodeError: t = raw.decode('cp1252')
    return {k[len('UI_profdesc_'):].lower(): v for k, v in json.loads(t).items() if k.startswith('UI_profdesc_')}

def profissoes(media):
    tr = {r['traço PT-BR']: r for r in tabela('tracos.md')}
    desc = desc_prof(media)
    itens = []
    for r in tabela('profissoes.md'):
        ic = r['ícone'] if r['ícone'] in TEM_PNG else None
        if not ic: continue   # Profissão Personalizada não tem ícone no jogo
        pid = r['id'].replace('base:', '')
        pts = int(r['pontos'])
        hab = habilidades(r['habilidades iniciais'])
        trs = [x.strip() for x in r['traços que vêm junto'].split(',') if x.strip()]
        n_rec, rec = receitas(r['receitas'])
        texto = desc.get(pid, '').replace('<br>', '\n').strip()
        for x in trs:
            d = tr.get(x, {}).get('descrição do jogo', '').replace('<br>', ' ').strip()
            if d: texto += ('\n' if texto else '') + f'{x}: {d}'
        rotulo = f'{"+" if pts > 0 else ("−" if pts < 0 else "")}{abs(pts)}'
        ficha = [['Pontos', f'{rotulo} pontos' + (' (dá pontos)' if pts > 0 else ' (custa pontos)' if pts < 0 else '')]]
        if hab: ficha.append(['Habilidades iniciais', ', '.join(hab)])
        if trs: ficha.append(['Traços que vêm junto', ', '.join(trs)])
        if n_rec: ficha.append(['Receitas conhecidas', str(n_rec)])
        itens.append({'id': slug(r['profissão PT-BR']), 'nome': r['profissão PT-BR'], 'icone': ic,
                      'grupo': 'da-pontos' if pts > 0 else ('neutras' if pts == 0 else 'custam'),
                      'etiqueta': {'texto': rotulo, 'bom': pts >= 0}, 'resumo': hab[:2], 'texto': texto, 'ficha': ficha, 'lista': rec,
                      'tracos': [{'nome': x, 'icone': icone_traco(tr[x]['id'].replace('base:', ''))} for x in trs if x in tr],
                      'valores': {'pontos': pts, 'habilidades': sum(int(re.search(r'(\d+)$', h).group(1)) for h in hab)}})
    ordem = ['da-pontos', 'neutras', 'custam']
    itens.sort(key=lambda x: (ordem.index(x['grupo']), x['nome']))
    return {'grupos': [{'id': 'da-pontos', 'nome': 'Dão pontos'}, {'id': 'neutras', 'nome': 'Sem custo'}, {'id': 'custam', 'nome': 'Custam pontos'}],
            'colunas': [{'id': 'pontos', 'rotulo': 'Pontos'}, {'id': 'habilidades', 'rotulo': 'Níveis de habilidade'}], 'itens': unico(itens)}

# ---------------------------------------------------------------- ícones de traço do UI2.pack
def extrair_icones_traco(media):
    if not media: return
    precisa = ['trait_' + r['id'].replace('base:', '') for r in tabela('tracos.md')]
    if all(n.replace(' ', '_') in TEM_PNG for n in precisa): return
    sys.path.insert(0, os.path.join(RAIZ, 'projeto', 'pipeline', 'pz'))
    import tempfile, shutil
    from unpack import run
    tmp = tempfile.mkdtemp()
    for pack in ('UI2.pack', 'UI.pack'):
        p = os.path.join(media, 'texturepacks', pack)
        if os.path.exists(p): run(p, tmp, lambda n: n.startswith('trait_'))
    soltos = os.path.join(media, 'ui', 'Traits')
    for f in (os.listdir(soltos) if os.path.isdir(soltos) else []):
        if f.startswith('trait_') and f.endswith('.png'): shutil.copy(os.path.join(soltos, f), os.path.join(tmp, f))
    for n in precisa:
        src = os.path.join(tmp, n + '.png')
        dst = n.replace(' ', '_')
        if os.path.exists(src) and dst not in TEM_PNG:
            shutil.copy(src, os.path.join(ITENS_PNG, dst + '.png')); TEM_PNG.add(dst)
    shutil.rmtree(tmp, ignore_errors=True)

def achar_media(arg):
    if arg: return arg
    for p in [r'C:\Program Files (x86)\Steam\steamapps\common\ProjectZomboid\media', os.path.expanduser('~/.steam/steam/steamapps/common/ProjectZomboid/projectzomboid/media')]:
        if os.path.isdir(p): return p
    return None

def sql_txt(s): return "'" + s.replace("'", "''") + "'"

def main():
    media = achar_media(sys.argv[1] if len(sys.argv) > 1 else None)
    extrair_icones_traco(media)
    listas = {'armas-corpo-a-corpo': corpo_a_corpo(), 'armas-de-fogo': de_fogo(), 'mochilas': mochilas(), 'tracos': tracos(), 'profissoes': profissoes(media)}
    for s, l in listas.items():
        for it in l['itens']:
            assert it['icone'] and re.match(r'^[a-z0-9-]{1,40}$', it['id']), (s, it['id'])
            it['valores'] = {k: v for k, v in it['valores'].items() if v is not None}
        print(f"{s}: {len(l['itens'])} itens · " + ', '.join(f"{g['nome']} {sum(1 for x in l['itens'] if x['grupo'] == g['id'])}" for g in l['grupos']))
    saida = {'build': BUILD, 'fonte': 'Arquivos do jogo (media/scripts e tradução PT-BR oficial)', 'listas': listas}
    with open(os.path.join(SITE, 'src', 'lib', 'tierlist', 'jogo.json'), 'w', encoding='utf-8', newline='\n') as f:
        json.dump(saida, f, ensure_ascii=False, separators=(',', ':'))

    # ícones que o site copia (assets.json mantém os que já tinha)
    ap = os.path.join(SITE, 'assets.json')
    a = json.load(open(ap, encoding='utf-8'))
    novos = {it['icone'] for l in listas.values() for it in l['itens']} | {t['icone'] for it in listas['profissoes']['itens'] for t in it.get('tracos', []) if t['icone']}
    a['itens'] = sorted(set(a['itens']) | novos, key=str.lower)
    with open(ap, 'w', encoding='utf-8', newline='\n') as f:
        json.dump(a, f, ensure_ascii=False, indent=2); f.write('\n')

    # migração: troca os itens das oficiais (sem votos ainda) pela lista completa
    linhas = ['-- GERADO por ferramentas/dados_jogo/tierlists_site.py (não editar à mão). Itens das tierlists oficiais = todos os do jogo (B42).',
              '-- Cada item tem ícone; grupo e ficha ficam em site/src/lib/tierlist/jogo.json.',
              'alter table public.tierlist_itens drop constraint tierlist_itens_nome_check,',
              '  add constraint tierlist_itens_nome_check check (char_length(nome) between 1 and 80);']
    arr = lambda xs: 'array[' + ','.join(sql_txt(x) for x in xs) + ']'
    for s, l in listas.items():
        it = l['itens']
        # upsert dos itens + apaga só os que saíram do jogo (rodar de novo não mexe nos votos dos que ficam)
        linhas.append(f"""with d as (select * from unnest({arr([x['id'] for x in it])}, {arr([x['nome'] for x in it])}, {arr([x['icone'] for x in it])}) with ordinality as x(id, nome, icone, n)),
up as (insert into public.tierlist_itens (tierlist, id, nome, icone, ordem) select {sql_txt(s)}, id, nome, icone, n - 1 from d
  on conflict (tierlist, id) do update set nome = excluded.nome, icone = excluded.icone, ordem = excluded.ordem returning 1)
delete from public.tierlist_itens t where t.tierlist = {sql_txt(s)} and not exists (select 1 from d where d.id = t.id);""")
    linhas.append("update public.tierlists set titulo = 'Melhor mochila ou bolsa', descricao = 'Capacidade, redução de peso e peso de cada uma. Qual merece as suas costas?' where slug = 'mochilas';")
    linhas.append("update public.tierlists set descricao = 'Todos os traços da criação de personagem, com o custo e o texto do jogo. Quais valem os pontos?' where slug = 'tracos';")
    linhas.append("update public.tierlists set descricao = 'O que cada profissão dá: pontos, habilidades, traços e receitas. Com qual você sobrevive mais?' where slug = 'profissoes';")
    linhas.append("update public.tierlists set descricao = 'Todas as armas corpo a corpo do jogo, por tipo, com mãos, peso e dano. Qual você leva quando a horda chega?' where slug = 'armas-corpo-a-corpo';")
    linhas.append("update public.tierlists set descricao = 'Todas as armas de fogo, com dano, peso, alcance e barulho. Qual vale a munição?' where slug = 'armas-de-fogo';")
    with open(MIGRACAO, 'w', encoding='utf-8', newline='\n') as f: f.write('\n'.join(linhas) + '\n')

if __name__ == '__main__':
    main()
