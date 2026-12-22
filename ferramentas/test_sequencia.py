"""python -m pytest ferramentas/test_sequencia.py  (ou direto: python ferramentas/test_sequencia.py, sem pytest)
Cada regra: o caso ruim é pego e o caso bom passa."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sequencia as q

VARA, TACO, MACHADO = 'objeto.fishingrod', 'Base.BaseballBat', 'Base.Axe'
MACHADINHA, PISTOLA, MARRETA, FACA = 'Base.HandAxe', 'Base.Pistol', 'Base.Sledgehammer', 'Base.HuntingKnife'
Z = 'zumbi.traje_redneck_m'
SOFA, LAGO, LIVRO = 'movel.furniture_seating_indoor_02_1', 'cenario.lago:pier', 'Base.BookCooking1'


def ac(c, **k): return dict({'acao': 'animacao.' + c if c.startswith(('s_', 'z_')) else c, 'alvo': '-'}, **k)
def T(*acoes, R=None, L=None, **k): return dict({'lugar': 'cenario.casa:sala', 'hora': [10, 10.1], 'acoes': list(acoes), 'maos_inicio': {'R': R, 'L': L}, 'quem': ['S'], 'objetos': [], 'transicao': {'tipo': 'corte'}}, **k)
def seg(*a, **k): return T(*a, transicao={'tipo': 'mistura'}, **k)
def pega(x, mao='R'): return {'item': x, 'mao': mao}
def ids(*TD, **k): return [(n, r) for _, n, r, _ in q.valida(TD, **k)]


# nome: (regra, nível, [tomadas ruins], [tomadas boas])
CASOS = {
 'pescar sem vara': ('pescar', 'ERRO', [T(ac('s_fishingcast'), lugar=LAGO)], [T(ac('s_fishingcast'), R=VARA, lugar=LAGO)]),
 'pescar sem água': ('pescar-agua', 'ERRO', [T(ac('s_fishingcast'), R=VARA)], [T(ac('s_fishingcast'), R=VARA, lugar=LAGO)]),
 'garrafa não é água de pesca': ('pescar-agua', 'ERRO', [T(ac('s_fishingcast'), R=VARA, objetos=['garrafa de agua'])], [T(ac('s_fishingcast', alvo='agua@3,4'), R=VARA)]),
 'fisgar sem lançar': ('pescar-fisgar', 'ERRO', [T(ac('s_fishingstrike'), R=VARA, lugar=LAGO)], [T(ac('s_fishingcast'), ac('s_fishingidle'), ac('s_fishingstrike'), R=VARA, lugar=LAGO)]),
 'comer antes de pegar': ('comer', 'ERRO', [T(ac('s_eatcan'), ac('s_lootmid', pega=pega('Base.OpenBeans')))], [T(ac('s_lootmid', pega=pega('Base.OpenBeans')), ac('s_eatcan'))]),
 'beber sem nada': ('beber', 'ERRO', [T(ac('s_drink'))], [T(ac('s_drink', pega=pega('Base.WaterBottle')))]),
 'ler sem livro': ('ler', 'ERRO', [T(ac('s_read'), R=TACO)], [T(ac('s_read'), L=LIVRO)]),
 'ler no escuro': ('ler-escuro', 'ERRO', [T(ac('s_read'), L=LIVRO, hora=[23, 23.1])], [T(ac('s_read'), L=LIVRO, hora=[23, 23.1], fontes=[{'id': 'objeto.lantern_hurricane', 'acesa': True}])]),
 'dormir sem cama': ('dormir', 'ERRO', [T(ac('s_getinbed'), hora=[23, 23.1])], [T(ac('s_getinbed'), hora=[23, 23.1], objetos=[{'id': 'cama', 'onde': '3,4'}])]),
 'dormir com zumbi': ('dormir-perigo', 'ERRO', [T(ac('s_getinbed'), hora=[23, 23.1], objetos=['cama'], quem=['S', Z])],
                      [T(ac('s_getinbed'), hora=[23, 23.1], objetos=['cama', {'id': Z, 'onde': 'do lado de fora da casa'}], quem=['S', Z])]),
 'dormir de dia': ('dormir-dia', 'AVISO', [T(ac('s_getinbed'), objetos=['cama'])], [T(ac('s_getinbed'), objetos=['cama'], fala='Exausto, ele dorme.')]),
 'sentar sem cadeira': ('sentar', 'ERRO', [T(ac('s_satchairidle'))], [T(ac('s_satchairidle'), objetos=[SOFA])]),
 'arrastar sem corpo': ('corpo-arrastar', 'ERRO', [T(ac('s_drag'))], [T(ac('s_drag'), objetos=['corpo_zumbi'])]),
 'cerca': ('cerca', 'ERRO', [T(ac('s_vaultover_start'))], [T(ac('s_vaultover_start', alvo='cerca@3,4'))]),
 'curativo sem item': ('curar', 'ERRO', [T(ac('s_bandageleftarm'))], [T(ac('s_bandageleftarm'), L='Base.Bandage', fala='O corte sangra.')]),
 'atadura sem ferida': ('curar-ferida', 'ERRO', [T(ac('s_bandageleftarm'), L='Base.Bandage', objetos=['objeto.bandage'])], [T(ac('s_walklightlimpl'), ac('s_bandageleftarm'), L='Base.Bandage')]),
 'vestir usa o mesmo clipe': ('curar', 'ERRO', [T(ac('s_bandageleftarm'), R=TACO)], [T(ac('s_bandageleftarm'), L='objeto.jacketleather_ground')]),
 'manca e sara sozinho': ('manca-some', 'ERRO', [T(ac('s_walklightlimpl')), T(ac('s_walk'))], [T(ac('s_walklightlimpl')), T(ac('s_walk'), hora=[15, 15.1], passagem='cinco dias depois')]),
 'ofegante e corre': ('folego-some', 'AVISO', [T(ac('s_emoteheavybreathing'), ac('s_run'))], [T(ac('s_emoteheavybreathing'), ac('s_sitground'), ac('s_run'))]),
 'treinar ofegante': ('treinar-sem-folego', 'AVISO', [T(ac('s_emoteheavybreathing'), ac('s_pushup_in'))], [T(ac('s_pushup_in'), ac('s_pushup_loop'), ac('s_pushup_out'), ac('s_emoteheavybreathing'))]),
 'árvore sem machado': ('arvore', 'ERRO', [T(ac('s_idlechopdowntree', alvo='arvore@3,4'), R=TACO)], [T(ac('s_idlechopdowntree', alvo='arvore@3,4'), R=MACHADO)]),
 'barricada': ('barricada', 'ERRO', [T(ac('Lua:ISBarricadeAction'), R='Base.Hammer')], [T(ac('Lua:ISBarricadeAction'), R='Base.Hammer', L='Base.Plank'), T(ac('Lua:ISBarricadeAction'), R='objeto.w_blowtorch', L='objeto.metalsheet')]),
 'golpe em morto': ('golpe-em-morto', 'ERRO', [T(ac('s_attackbat', alvo=Z, mata=True), ac('s_attackbat', alvo=Z), R=TACO, quem=['S', Z])], [T(ac('s_attackbat', alvo=Z), ac('s_attackbat', alvo=Z, mata=True), R=TACO, quem=['S', Z])]),
 'morto pelo clipe do zumbi': ('golpe-em-morto', 'ERRO', [T(ac('z_death', de=Z), ac('s_attackbat', alvo=Z), R=TACO, quem=['S', Z])], [T(ac('z_death', de=Z), ac('s_attackbat', alvo=Z), R=TACO, quem=['S', Z, Z])]),
 'parado com zumbi solto': ('parado-com-zumbi', 'AVISO', [T(ac('s_read'), L=LIVRO, quem=['S', Z])],
                            [T(ac('s_read', alvo='mesa@3,4'), L=LIVRO, quem=['S', Z], objetos=[{'id': Z, 'onde': 'estrada, 14,4'}]), T(ac('s_attackbat', alvo=Z), ac('s_sitground'), R=TACO, quem=['S', Z])]),
 'taco com faca': ('golpe-2maos', 'ERRO', [T(ac('s_attackbat'), R=FACA)], [T(ac('s_attackbat'), R=TACO), T(ac('s_attackbat'), R=MACHADO), T(ac('s_attackbat'), R='objeto.fireaxe')]),
 'golpe de mão vazia': ('golpe-2maos', 'ERRO', [T(ac('s_attackbat'))], [T(ac('s_lootlow', pega=pega(TACO)), ac('s_attackbat'))]),
 'machadinha é de uma mão': ('golpe-2maos', 'ERRO', [T(ac('s_attackbat'), R=MACHADINHA)], [T(ac('s_attack1h'), R=MACHADINHA)]),
 'andar de taco com a mão vazia': ('corpo-2maos', 'AVISO', [T(ac('s_walkbwdaimbat'))], [T(ac('s_walkbwdaimbat'), R=TACO)]),
 'marreta com andar de taco': ('corpo-2maos', 'AVISO', [T(ac('s_walkbat'), R=MARRETA)], [T(ac('s_walk2h'), R=MARRETA)]),
 'postura sem saída da ação': ('postura', 'ERRO', [T(ac('s_pushup_loop'), ac('s_emoteno'))], [T(ac('s_pushup_in'), ac('s_pushup_loop'), ac('s_pushup_out'), ac('s_emoteno'))]),
 'postura em tomada seguida; sentar é do kit': ('postura', 'ERRO', [T(ac('s_pushup_loop')), seg(ac('s_emoteno'))], [T(ac('s_pushup_loop')), T(ac('s_idle'), ac('s_sitground'))]),
 'mão muda sem corte': ('mao-muda', 'ERRO', [T(ac('s_walk'), R=TACO), seg(ac('s_walk'))], [T(ac('s_walk'), R=TACO), T(ac('s_walk'))]),
 'larga o que não tem': ('larga-sem-ter', 'ERRO', [T(ac('s_lootlow', larga=pega(TACO)))], [T(ac('s_lootlow', larga=pega(TACO)), R='objeto.baseballbat')]),
 'mão cheia': ('mao-cheia', 'AVISO', [T(ac('s_lootlow', pega=pega('Base.Hammer')), R=TACO)], [T(ac('s_lootlow', pega=pega('Base.Hammer'), larga=pega(TACO)), R=TACO)]),
 'clipe que não existe': ('clipe-desconhecido', 'AVISO', [T(ac('s_lootlou'))], [T(ac('s_lootlow')), T(ac('Loot:mid'))]),
}
# regras de uma exigência só: (regra, clipe, o que falta no caso bom)
SIMPLES = [
 ('pescar-lanca', 's_fishingspear*', dict(R='objeto.fishingspear', lugar=LAGO)), ('beber-torneira', 's_idledrinkwithhand', dict(objetos=['pia'])),
 ('remedio', 's_pills', dict(R='Base.Pills')), ('corpo-soltar', 's_draggingbwd_*laydown_person*', None), ('corpo-janela', 's_draggingbwd_thrownwindow_throwbody*', dict(objetos=['janela'])),
 ('janela', 's_climbwin*', dict(objetos=['janela'])), ('escada', 's_ladder_*', dict(objetos=['escada'])), ('corda', 's_climbrope', dict(objetos=['corda'])),
 ('carro', 's_idledriving', dict(objetos=['veiculo.van'])), ('bomba', 's_idlefill_gascanatpump', dict(objetos=['bomba'])), ('haltere', 's_idle_bicepcurl_*', dict(L='Base.DumbBell')),
 ('barra', 's_idle_barbell*', dict(R='Base.BarBell')), ('motosserra-arvore', 's_chainsawcuttree*', dict(R='Base.Chainsaw', objetos=['arvore'])), ('martelar', 's_hammer', dict(R='Base.Hammer')),
 ('cavar', 's_dig', dict(R='Base.Shovel')), ('ordenhar', 's_milk', dict(quem=['S', 'vaca'])), ('tosquiar', 's_shear', dict(quem=['S', 'ovelha'])),
 ('acariciar', 's_petcow*', dict(quem=['S', 'vaca'])), ('aquecer', 's_sitground_warmhands', dict(objetos=['fogueira'])),
 ('golpe-1mao', 's_attack1h', dict(R=MACHADINHA)), ('golpe-pesada', 's_attack2h', dict(R=MARRETA)), ('golpe-lanca', 's_attackspear*', dict(R='Base.SpearCrafted')), ('golpe-faca', 's_attackknife*', dict(R=FACA)),
 ('motosserra', 's_attackchainsaw*', dict(R='Base.Chainsaw')), ('tiro-pistola', 's_shoothg', dict(R=PISTOLA)), ('tiro-longa', 's_attackrifle*', dict(R='Base.Shotgun')),
]


def test_casos():
    falhas = []
    for nome, (rid, nivel, ruim, bom) in CASOS.items():
        if (nivel, rid) not in ids(*ruim): falhas.append(f'{nome}: o ruim passou ({ids(*ruim)})')
        outros = [x for x in ids(*bom) if x[1] == rid or x[0] == 'ERRO']
        if outros: falhas.append(f'{nome}: o bom foi pego {outros}')
    assert not falhas, '\n'.join(falhas)


def test_exigencias_simples():
    import fnmatch
    falhas = []
    for rid, padrao, bom in SIMPLES:
        r = next(x for x in q.regras()['acoes'] + q.regras()['armas'] if x['id'] == rid)
        cl = next((c for c in q.fluidez() if fnmatch.fnmatchcase(c, padrao) and q.casa(r, c)), None)
        if not cl: falhas.append(f'{rid}: nenhum clipe do acervo em {padrao}'); continue
        if ('ERRO', rid) not in ids(T(ac(cl))): falhas.append(f'{rid}: {cl} sem o necessário passou')
        if bom and ('ERRO', rid) in ids(T(ac(cl), **bom)): falhas.append(f'{rid}: {cl} com {bom} foi pego')
    assert not falhas, '\n'.join(falhas)


def test_zumbis_nao_encadeiam_postura():  # cada ator tem o seu corpo
    assert not ids(T(ac('z_death', de=Z), ac('z_walk4', de='zumbi.09'), ac('s_walk')))


def test_regra_bem_escrita_e_com_teste():  # regra sem clipe do acervo, grupo inexistente, sem fonte ou sem teste
    R, F = q.regras(), q.fluidez(); est = {e for r in R['acoes'] for e in r.get('produz', [])} | {'morto'}
    com_teste = {c[0] for c in CASOS.values()} | {s[0] for s in SIMPLES}
    for r in R['acoes'] + R['armas']:
        assert r.get('fonte'), r['id']
        assert r.get('chaves') in q.acoes_jogo() if r.get('chaves') else any(q.casa(r, c) for c in F), r['id'] + ': nenhum clipe'
        if r.get('nivel') == 'ERRO': assert r['id'] in com_teste, r['id'] + ': sem teste'
        for e in [e for a in r.get('exige', []) for e in a] + r.get('proibe', []):
            t, _, n = e.partition(':')
            assert n in est if t == 'estado' else (n == '*' or n in R['grupos']) if n else e in ('zumbi_solto', 'dia', 'escuro', 'alvo_morto'), (r['id'], e)
    P = R['passagens']
    for f in P['familias']: assert f['entra'] in F and f['sai'] in F, f
    for par, L in P['kit'].items():
        for s in [{'chao': '', 'senta': '', 'levanta': ''}, *P['sufixo'].values()]: assert any(n.format(**s) in F for n in L), (par, s)


def test_emenda():
    assert q.emenda('s_idle', 's_lootlow')['quadros'] >= q.MIN_MISTURA
    assert q.emenda('s_idle', 's_sitground')['ponte'] == 's_sitground_in'
    assert q.emenda('s_pushup_loop', 's_idle')['ponte'] == 's_pushup_out'
    assert any('muda de arma' in x for x in q.emenda('s_attackbat', 's_shoothg')['avisos'])
    assert any('sem ficha' in x for x in q.emenda('s_naoexiste', 's_idle')['avisos'])


def test_depois_so_da_mesma_arma():
    L = [b for _, b, _, _ in q.depois('s_attackbat', None, 40)]
    assert 's_walkbwdaimbat' in L and all(not q.arma_do_clipe(b) or '2handed' in q.arma_do_clipe(b) for b in L)
    assert not any(q.arma_do_clipe(b) for _, b, _, _ in q.depois('s_lootlow', None, 60))


def test_publicados_sem_erro():  # EP60 e EP61 aprovados: ERRO aqui = regra errada
    for nn in ('60', '61'):
        TD, est = q.tomadas(nn); assert TD
        L = [x for x in q.valida(TD, est) if x[1] == 'ERRO']; assert not L, L


def test_portao_so_reprova_do_63_em_diante():
    for nn, quer in (('61', 'A'), ('62', 'A'), ('63', 'E')):
        v = []; q.no_portao([T(ac('s_attackbat'))], nn, '', lambda i, m: v.append(('E', m)), lambda i, m: v.append(('A', m)))
        assert v and v[0][0] == quer and v[0][1].startswith('SEQUÊNCIA SEM LÓGICA: '), v


if __name__ == '__main__':
    if hasattr(sys.stdout, 'reconfigure'): sys.stdout.reconfigure(encoding='utf-8')
    ruim = 0
    for n, f in list(globals().items()):
        if n.startswith('test_'):
            try: f(); print('ok   ', n)
            except AssertionError as x: ruim += 1; print('FALHA', n, x)
    sys.exit(1 if ruim else 0)
