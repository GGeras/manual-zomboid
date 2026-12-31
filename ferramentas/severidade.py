"""O que BARRA um episódio (Klistro, 31/12: muita regra, lenta e sem efeito). Só cinco coisas reprovam: DADO do jogo, VOZ, CORTE (algo
cortado do quadro), ATRAVESSAR e SOM; mais o que impede montar (decupagem incompleta, erro da página, portão quebrado). Todo o resto vira
AVISO: continua no relatório, para conferir nos quadros, mas não barra prévia nem final. Regra nova que deva barrar entra em BARRA."""
import re

BARRA = [
    # dado do jogo
    r'N[ÚU]MERO SEM FATO', r'N[ÚU]MERO N[ÃA]O FALADO', r'PALAVRA DA (MODAL|FICHA) N[ÃA]O EST[ÁA]', r'TERMO PROIBIDO', r'TRA[ÇC]O SEM PONTOS',
    r'FATO N[ÃA]O VALIDADO',
    # voz (e o mínimo de 1 minuto do TikTok, medido na voz)
    r'\bVOZ\b', r'TEMPOS DO CFG', r'DURA[ÇC][ÃA]O FORA',
    # cortado do quadro
    r'(?<!DE FUNDO )CORTAD[OA] (NA BORDA|OU SOB)', r'ALVO CORTADO', r'SPRITE CORTADO', r'FORA DO QUADRO', r'CABE[ÇC]A.*T[ÍI]TULO',
    r'FORA DA TELA', r'ESTOURA A TELA', r'TEXTO VAZANDO', r'TEXTO FORA DA CAIXA',
    # atravessar
    r'ATRAVESSANDO', r'DENTRO D[EO] (OBJETO|BICHO|ALVO)', r'(PERSONAGEM|BICHO) NA CERCA', r'(OBJETO|ITEM) NA PAREDE', r'OBJETO NO CAMINHO',
    r'AFUNDANDO', r'PLANTA NO (PERSONAGEM|BICHO(?! DE FUNDO))', r'PISA NO CORPO', r'M[ÓO]VEL SOBRE O CORPO',
    # som
    r'\bSOM\b', r'\bSONS\b',
    # impede montar ou invalida a medida
    r'DECUPAGEM INCOMPLETA', r'ERRO decupagem', r'[Ee]rro na p[áa]gina|ERRO NA P[ÁA]GINA|^ERRO p[áa]gina', r'ERRO roteiro: port[õo]es cedo n[ãa]o rodaram',
    r'DADOS DA P[ÁA]GINA', r'^ERRO\s+(Uncaught )?\w*Error\b',   # exceção da página (casa.mjs, vivo.mjs)
]
_BARRA = re.compile('|'.join(BARRA))
_ERRO = re.compile(r'ERRO\b|\s+[\d.]+ s · pose')   # a mesma conta do revisar.py (o saltos.mjs lista pose sem "ERRO")

def barra(linha):
    return bool(_BARRA.search(linha.split('  [aceito')[0]))

def aplica(portao, erros, texto, extras=()):
    """(erros, texto) só com o que barra; o resto vira AVISO. `extras` = linhas que barram sempre (ex.: validar.py).
    Portão quebrado (erros contados sem nenhuma linha ERRO) e portão de voz continuam como estão."""
    if erros <= 0 or portao == 'voz': return erros, texto
    linhas = texto.split('\n')
    todas = [l for l in linhas if _ERRO.match(l)]
    if not todas: return erros, texto
    ficam = 0
    for i, l in enumerate(linhas):
        if not _ERRO.match(l): continue
        if barra(l) or l in extras: ficam += 1
        else: linhas[i] = 'AVISO ' + re.sub(r'^ERRO\s*', '', l.strip())
    return ficam + max(0, erros - len(todas)), '\n'.join(linhas)
