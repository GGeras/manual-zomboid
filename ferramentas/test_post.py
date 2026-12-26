"""Testes do pipeline/post.py (textos de publicação). Uso: python ferramentas/test_post.py"""
import copy, glob, json, os, re, sys, unittest
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(RAIZ, 'projeto', 'pipeline'))
import post
M = {'nome': 'Teste', 'roteiro': '[sério] Narração secreta.', 'post': {'titulo': 'Título', 'sem_sufixo': True, 'gancho': 'Gancho.', 'pontos': ['um', 'dois'],
     'pergunta': 'E você?', 'tags': ['pzdicas'], 'youtube': {'resumo': 'Resumo do vídeo com as palavras da busca. ' * 3,
     'tags': ['cogumelo venenoso', 'coleta', 'revista', 'herbalista', 'baga venenosa', 'Project Zomboid'], 'hashtags': ['cogumelo']}}}

class Post(unittest.TestCase):
    def erros(self, ep='64', **y):
        m = copy.deepcopy(M); m['post']['youtube'].update(y); return post.textos(ep, m)[1]
    def test_txt_so_com_o_necessario(self):
        t, e, _ = post.textos('64', M); self.assertEqual(e, [])
        for fora in ('ELEVENLABS', 'ROTEIRO', 'Narração secreta', 'Tygas'): self.assertNotIn(fora, t)
        for tem in ('TÍTULO:\nTítulo\n', 'TAGS', '#projectzomboid #cogumelo #shorts', 'https://projectzomboid.com', 'INSTAGRAM', 'TIKTOK'): self.assertIn(tem, t)
    def test_tags_sem_repetir_e_do_video_primeiro(self):
        l = re.search(r'TAGS.*\n(.+)', post.textos('64', M)[0]).group(1).split(', ')
        self.assertEqual(l[0], 'cogumelo venenoso'); self.assertEqual(len(l), len({x.lower() for x in l})); self.assertIn('manual zomboid', l)
    def test_64_exige_youtube_e_63_nao(self):
        m = copy.deepcopy(M); del m['post']['youtube']
        self.assertTrue(post.textos('64', m)[1]); t, e, _ = post.textos('63', m); self.assertEqual(e, []); self.assertNotIn('TAGS', t)
    def test_limites(self):
        self.assertTrue(self.erros(resumo='curto')); self.assertTrue(self.erros(tags=['a', 'b'])); self.assertTrue(self.erros(tags=['#a', 'b', 'c', 'd', 'e']))
        self.assertTrue(self.erros(tags=[f'{i} ' + 'x' * 40 for i in range(12)])); self.assertTrue(self.erros(hashtags=['duas palavras'])); self.assertTrue(self.erros(hashtags=[]))
    def test_67_texto_por_rede(self):
        m = copy.deepcopy(M); self.assertTrue(any('post.redes' in x for x in post.textos('67', m)[1])); self.assertEqual(post.textos('66', m)[1], [])
        m['post']['titulo'] = 'Vaca sem leite no Project Zomboid (B42)'
        m['post']['redes'] = {'proximo': 'o galo certo', 'fixado': 'Vaca ou galinha?', 'instagram': {'abre': 'Project Zomboid: vaca sem leite.', 'envio': 'Manda pra quem deixou a vaca com sede.', 'hashtags': ['pzdicas', 'build42', 'fazenda']},
                              'tiktok': {'busca': 'Project Zomboid: por que a vaca não dá leite.', 'hashtags': ['fazenda', 'vaca']}}
        t, e, _ = post.textos('67', m); self.assertEqual(e, []); yt, resto = t.split('INSTAGRAM REELS'); ig, tk = resto.split('= TIKTOK =')
        for bloco in (ig, tk):
            self.assertEqual(len(re.findall(r'#\w+', bloco)), 5)
            for fixa in ('#projectzomboid ', '#projectzomboidbrasil', '#zomboidbr'): self.assertIn(fixa, bloco)
        self.assertNotIn('manualzomboid.site', tk); self.assertNotIn('#shorts', tk); self.assertIn('no próximo, o galo certo', yt); self.assertIn('no próximo, o galo certo', ig)
        m['post']['redes']['instagram']['hashtags'].append('gamerbr'); self.assertEqual(len(post.textos('67', m)[1]), 2)
        m['post']['titulo'] = 'Vaca sem leite'; self.assertTrue(any('sem "Project Zomboid"' in x for x in post.textos('67', m)[1]))
        m['post']['titulo'] = 'x' * 71; self.assertTrue(any('máx. 70' in x for x in post.textos('67', m)[1]))
    def test_67_hashtags_de_nicho(self):
        m = copy.deepcopy(M); m['post']['titulo'] = 'Horta no Project Zomboid (B42)'; m['post']['youtube']['hashtags'] = ['horta', 'jogosdefazenda']
        m['post']['redes'] = {'proximo': 'x', 'fixado': 'y?', 'instagram': {'abre': 'Project Zomboid: horta.', 'envio': 'Manda pra quem planta.', 'hashtags': ['horta', 'jogosdefazenda', 'projectzomboidbuild42']},
                              'tiktok': {'busca': 'Project Zomboid: horta seca.', 'hashtags': ['jogosdefazenda', 'projectzomboidbuild42']}}
        t, e, a = post.textos('67', m); self.assertEqual(e, [])
        self.assertNotIn('#shorts', t); self.assertIn('#projectzomboid #projectzomboidbrasil #jogosdefazenda #horta', t)   # nicho antes do mundo real
        ig = t.split('INSTAGRAM REELS')[1].split('= TIKTOK =')[0]; self.assertNotIn('#horta', ig); self.assertEqual(len(re.findall(r'#\w+', ig)), 5)
        self.assertTrue(any('mundo real' in x for x in a)); self.assertTrue(any('fica de fora #horta' in x for x in a))
        self.assertIn('#shorts', post.textos('66', m)[0])   # EP ≤ 66 não muda
    def test_conta_do_youtube(self): self.assertEqual(post.tam_tags(['ab', 'c d']), 2 + 5 + 1)
    def test_episodios_prontos_continuam_gerando(self):
        for f in glob.glob(os.path.join(RAIZ, 'projeto', 'ep*.ep.json')):
            with open(f, encoding='utf-8') as a: m = json.load(a)
            n = re.search(r'ep([^\\/]+)\.ep\.json$', f).group(1)
            if 'post' in m and not (n.isdigit() and int(n) >= 64):
                with self.subTest(ep=n): self.assertEqual(post.textos(n, m)[1], [])

if __name__ == '__main__': unittest.main()
