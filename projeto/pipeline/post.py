#!/usr/bin/env python3
"""Textos de publicação por rede (instrucoes.txt) e legendas.pt_BR.srt. Uso: python3 pipeline/post.py NN "pasta de saída"
       python3 pipeline/post.py NN --conferir     só confere os textos, sem gravar (o build.py chama antes do render final)
Lê "post" do epNN.ep.json: titulo, gancho, pontos (lista), pergunta, tags (hashtags do Instagram e do TikTok, sem #) e, do EP64 em diante,
"redes" (EP67+): {"proximo", "fixado", "instagram": {"abre", "envio", "hashtags": 2 do tema}, "tiktok": {"busca", "hashtags": 2 do tema}};
"youtube": {"resumo": 2 ou 3 frases com as palavras da busca, "tags": [termos de busca do vídeo], "hashtags": [1 a 3 do tema, sem #]}.
O txt leva só o que se cola ou marca ao postar: narração fica no legendas.pt_BR.srt e no roteiro; o texto do ElevenLabs, no ep.json ("roteiro")."""
import sys, os, json, re
REDES_DESDE = 67   # Bruno, 25/12: texto próprio por rede (canal/regras-conteudo-redes.md §1), do EP67 em diante
YT_DESDE = 64   # Bruno, 24/12: descrição nova e tags do YouTube a partir do EP64
# 25/12 (EP67+), "público nichado, as melhores do público pequeno": conjuntos e volumes em canal/regras-conteudo-redes.md §7
HASH_FIXAS = ['projectzomboid', 'projectzomboidbrasil', 'zomboidbr']   # TikTok e Reels
HASH_YT = ['projectzomboid', 'projectzomboidbrasil']   # Shorts; sem #shorts: vertical de até 3 min já é Short
# palavra do mundo real: a 1ª página da hashtag no YouTube quase não tem jogo, então traz outro público
HASH_MUNDO_REAL = set('horta fazenda fazendinha plantacao horticultura agricultura comida cozinha culinaria ensopado carne freezer '
                      'conserva coleta cogumelo couro pesca pescaria armadilha armadilhas caca animais galinha vaca coelho ovos pintinho '
                      'criacaodeanimais base mochila loot saude medicina primeirossocorros combate horda sobrevivencia'.split())
nicho_antes = lambda l: sorted(l, key=lambda x: x.lower() in HASH_MUNDO_REAL)   # estável: a ordem do ep.json se mantém
TAGS_CANAL = ['project zomboid', 'project zomboid brasil', 'project zomboid build 42', 'project zomboid dicas', 'projeto zomboid', 'manual zomboid']
h = lambda l: ' '.join('#' + t for t in l)
sem_repetir = lambda l: list({t.strip().lower(): t.strip() for t in reversed(l)}.values())[::-1]
def tam_tags(l):   # conta do YouTube: vírgula entre tags conta, e tag com espaço vale com 2 aspas (limite de 500)
    return sum(len(t) + (2 if ' ' in t else 0) for t in l) + max(0, len(l) - 1)

def por_rede(p, y, pts, desc, titulo, erros, avisos):
    """EP67+: cada rede com o seu texto. Instagram = envio; TikTok = busca e conversa; YouTube = inscrição e próximo vídeo."""
    r = p.get('redes') or {}; i, t = r.get('instagram') or {}, r.get('tiktok') or {}
    falta = [k for k, v in (('proximo', r.get('proximo')), ('fixado', r.get('fixado')), ('instagram.abre', i.get('abre')), ('instagram.envio', i.get('envio')), ('tiktok.busca', t.get('busca'))) if not str(v or '').strip()]
    if falta: erros.append('falta post.redes no ep.json: ' + ', '.join(falta) + ' (modelo em canal/modelo-descricoes.md)')
    hi, ht = i.get('hashtags', []), t.get('hashtags', []); PROX, FIX = r.get('proximo', ''), r.get('fixado', '')
    for nome, l in (('instagram', hi), ('tiktok', ht)):
        if not 2 <= len(l) <= 3: erros.append(f'{nome}.hashtags com {len(l)} (2 do tema; com as 3 fixas dá 5, o limite da rede)')
        elif len(l) == 3: avisos.append(f'{nome}.hashtags: só entram 2 do tema; fica de fora #{nicho_antes(l)[2]}')
        if any(not re.fullmatch(r'\w+', x) for x in l): erros.append(f'{nome}.hashtags: só letras e números, sem # nem espaço')
        if {x.lower() for x in l} & {'gamerbr', 'survivalgame', 'shorts', 'projectzomboidbr', *HASH_FIXAS}: erros.append(f'{nome}.hashtags: genérica ou repetida das fixas')
    if 'project zomboid' not in i.get('abre', '').lower() or len(i.get('abre', '')) > 125: erros.append('instagram.abre: 1ª linha com "Project Zomboid" e o tema, até 125 caracteres')
    if not t.get('busca', '').lower().startswith('project zomboid:') or len(t.get('busca', '') + p['pergunta']) > 149: erros.append('tiktok.busca: começa com "Project Zomboid: " e, com a pergunta, até 150 caracteres')
    if not re.match(r'(manda|envia)\b', i.get('envio', ''), re.I) or 'joga com você' in i.get('envio', ''): erros.append('instagram.envio: "Manda pra quem…" com a situação deste vídeo (não o texto padrão)')
    if len(titulo) > 70: erros.append(f'título do YouTube com {len(titulo)} caracteres (máx. 70, tema primeiro)')
    if 'project zomboid' not in titulo.lower(): erros.append('título do YouTube sem "Project Zomboid" (é o que as pessoas buscam; tema primeiro, nome do jogo depois)')
    ig = '\n\n'.join([i.get('abre', ''), '\n'.join('▪ ' + x for x in pts), f"{i.get('envio', '')} 📩\n{p['pergunta']}", f"Segue o @manualzomboid: no próximo, {PROX}.\nGuias e tierlists: link na bio. Canal de fã, não oficial.",
                       h(sem_repetir(HASH_FIXAS + nicho_antes(hi)[:2]))])
    tk = f"{t.get('busca', '')} {p['pergunta']}\n{h(sem_repetir(HASH_FIXAS + nicho_antes(ht)[:2]))}"
    desc = desc.replace('Inscreva-se no Manual Zomboid para mais dicas de Project Zomboid.', f"{p['pergunta']}\nInscreva-se no Manual Zomboid: no próximo, {PROX}.")
    depois = f"""
==================== DEPOIS DE POSTAR ====================
COMENTÁRIO PARA FIXAR (nas 3 redes):
{FIX}

PLAYLIST (YouTube e TikTok): {r.get('playlist', 'a da série')}
VÍDEO RELACIONADO (YouTube): {r.get('relacionado', 'o vídeo longo do tema; sem ele, o anterior da série')}
Responder os comentários do primeiro dia; no TikTok, o melhor deles com vídeo.
"""
    return ig, tk, desc, depois

def textos(ep, M):
    """(txt, erros, avisos): erro barra o final; aviso só aparece no terminal."""
    p = M['post']; y = p.get('youtube') or {}; pts = p.get('pontos', []); erros, avisos = [], []
    n = int(ep) if str(ep).isdigit() else 0
    tags = sem_repetir(['projectzomboid', 'zomboid'] + p.get('tags', []))
    titulo = p['titulo'] if p.get('sem_sufixo') else f"{p['titulo']} | Project Zomboid"
    resumo, do_video, hs = y.get('resumo', '').strip(), y.get('tags', []), y.get('hashtags', [])
    yt_tags = sem_repetir(do_video + TAGS_CANAL) if y else []
    if n >= REDES_DESDE: yt_h = sem_repetir(HASH_YT + nicho_antes(hs))
    else: yt_h = sem_repetir(['projectzomboid'] + hs + ['shorts']) if y else tags[:4] + ['shorts']
    desc = '\n\n'.join(x for x in [
        p['gancho'] + ('\n' + resumo if resumo else ''),
        '\n'.join(f'{i + 1}. {x}' for i, x in enumerate(pts)),
        'Inscreva-se no Manual Zomboid para mais dicas de Project Zomboid.\nGuias, tierlists e comunidade: https://manualzomboid.site\n'
        'Jogo: https://projectzomboid.com\nCanal de fã, sem ligação com a The Indie Stone.',
        h(yt_h)] if x)
    ig = f"""{p['gancho']}

{chr(10).join('▪ ' + x for x in pts)}

{p['pergunta']} Comenta aí 👇
Salva pra não esquecer e manda pra quem joga com você.

🧟 Tierlists e Comunidade no nosso site: link na bio.

Canal de fã, não oficial.
.
{h(sem_repetir(tags[:6] + ['jogosdesobrevivencia', 'gamerbr']))}"""
    tk = f"""{p['gancho']} {p['pergunta']}
🧟 Tierlists e Comunidade: manualzomboid.site
{h(sem_repetir(tags[:3] + ['jogosdesobrevivencia', 'gamerbr']))}"""

    depois = ''
    if n >= REDES_DESDE:
        ig, tk, desc, depois = por_rede(p, y, pts, desc, titulo, erros, avisos)
        r = p.get('redes') or {}
        usadas = hs + (r.get('instagram') or {}).get('hashtags', []) + (r.get('tiktok') or {}).get('hashtags', [])
        reais = sem_repetir([x for x in usadas if x.lower() in HASH_MUNDO_REAL])
        if reais: avisos.append(f'hashtag de mundo real ({h(reais)}) não traz público de jogo: usar a tabela de tema (regras-conteudo-redes.md §7)')
    if len(titulo) > 100: (erros if n >= YT_DESDE else avisos).append(f'título do YouTube com {len(titulo)} caracteres (máx. 100)')
    if n >= YT_DESDE and not y: erros.append('falta post.youtube no ep.json (resumo, tags e hashtags; modelo em canal/modelo-descricoes.md)')
    if y:
        if not 80 <= len(resumo) <= 400: erros.append(f'youtube.resumo com {len(resumo)} caracteres (de 80 a 400)')
        if not 5 <= len(sem_repetir(do_video)) <= 15: erros.append(f'youtube.tags com {len(sem_repetir(do_video))} termos do vídeo (de 5 a 15; as do canal entram sozinhas)')
        if any(re.search(r'[#,<>"\n]', t) or not t.strip() for t in do_video): erros.append('youtube.tags: termo vazio ou com # , < > ou aspas')
        if tam_tags(yt_tags) > 500: erros.append(f'tags do YouTube somam {tam_tags(yt_tags)} caracteres (máx. 500)')
        if not 1 <= len(hs) <= 3: erros.append(f'youtube.hashtags com {len(hs)} (de 1 a 3 do tema; as fixas entram sozinhas)')
        if any(not re.fullmatch(r'\w+', t) for t in hs): erros.append('youtube.hashtags: só letras e números, sem # nem espaço')
        if re.search('[<>]', titulo + desc): erros.append('título ou descrição do YouTube com < ou >')
    if len(p['gancho']) > 125: avisos.append('gancho passa de 125 caracteres (o Instagram corta)')
    if len(tk.split('\n')[0]) > 150: avisos.append('legenda do TikTok passa de 150 caracteres')

    bloco_tags = f"\nTAGS (Mostrar mais > Tags):\n{', '.join(yt_tags)}\n" if yt_tags else ''
    return f"""VÍDEO {ep} — {M['nome']}
Nas 3 redes, no mesmo horário (12h ou 18h30): video.mp4 + capa.jpg

==================== YOUTUBE SHORTS ====================
TÍTULO:
{titulo}

DESCRIÇÃO:
{desc}
{bloco_tags}
MARCAR: categoria Jogos | idioma português (Brasil) | não é para crianças | legenda: legendas.pt_BR.srt

==================== INSTAGRAM REELS ====================
LEGENDA:
{ig}

==================== TIKTOK ====================
LEGENDA:
{tk}
{depois}""", erros, avisos

def legendas(ep, M, out):
    # nome com idioma_PAÍS antes do .srt (Klistro, 29/12: a rede recusou legendas.srt)
    # legendas (.srt) para subir no YouTube/TikTok: acessibilidade e busca, sem poluir a tela
    ns = M['vo'].replace('audio/n', 'audio/ns').rsplit('.', 1)[0] + '.json'
    if os.path.exists(ns):
        fr = json.load(open(ns, encoding='utf-8')); cfg = open(f'ep{ep}.cfg.js', encoding='utf-8').read()
        T = json.loads(re.search(r'T: (\[[^\]]*\])', cfg).group(1)); END = float(re.search(r'END: ([\d.]+)', cfg).group(1))
        ts = lambda x: f'{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(round(x % 1 * 1000)) % 1000:03d}'
        _off = re.search(r'\bOFF: ([\d.]+)', cfg); OFF = float(_off.group(1)) if _off else 1.3   # mesmo da voz no build.py
        blocks = []
        for i, t in enumerate(T):
            a, b = t + OFF, (T[i + 1] if i + 1 < len(T) else END) + OFF - .05
            blocks.append(f'{i + 1}\n{ts(a)} --> {ts(b)}\n{fr[i] if i < len(fr) else ""}\n')
        open(os.path.join(out, 'legendas.pt_BR.srt'), 'w', encoding='utf-8').write('\n'.join(blocks))
        print('legendas:', os.path.join(out, 'legendas.pt_BR.srt'))

def main():
    os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    ep, out = sys.argv[1], sys.argv[2]; M = json.load(open(f'ep{ep}.ep.json', encoding='utf-8'))
    txt, erros, avisos = textos(ep, M)
    for a in avisos: print('AVISO post:', a)
    for e in erros: print('ERRO post:', e)
    if erros: sys.exit(1)
    if out == '--conferir': print(f'post EP{ep}: textos de publicação OK'); return
    f = os.path.join(out, 'instrucoes.txt'); open(f, 'w', encoding='utf-8-sig', newline='\r\n').write(txt); print('post:', f)
    legendas(ep, M, out)

if __name__ == '__main__': main()
