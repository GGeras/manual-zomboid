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
    def test_conta_do_youtube(self): self.assertEqual(post.tam_tags(['ab', 'c d']), 2 + 5 + 1)
    def test_episodios_prontos_continuam_gerando(self):
        for f in glob.glob(os.path.join(RAIZ, 'projeto', 'ep*.ep.json')):
            with open(f, encoding='utf-8') as a: m = json.load(a)
            n = re.search(r'ep([^\\/]+)\.ep\.json$', f).group(1)
            if 'post' in m and not (n.isdigit() and int(n) >= 64):
                with self.subTest(ep=n): self.assertEqual(post.textos(n, m)[1], [])

if __name__ == '__main__': unittest.main()
