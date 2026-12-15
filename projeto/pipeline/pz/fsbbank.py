"""
Leitor dos bancos FMOD do jogo (media/sound/banks/*.bank) — só o necessário para trazer som e música originais.

O B42 guarda quase todo som em bancos FMOD: dos 3595 eventos de `scripts/generated/sounds`, 3593 apontam para
`fmod:<caminho>` e só 1 para arquivo solto. O `.bank` é um RIFF ("FEV ") com um bloco "SND " por FSB5; dentro do
FSB5 cada amostra tem o NOME ORIGINAL do arquivo de áudio (ex.: `zombie_vocal_B_aggro_V2_01`), a frequência, os
canais e o total de amostras. Este módulo:

  - acha os FSB5 andando pelos blocos do RIFF (sem ler o arquivo inteiro: os bancos têm 670–735 MB);
  - lista as amostras lendo só cabeçalho + tabela de nomes;
  - extrai as escolhidas como .ogg, sem recodificar: o pacote Vorbis é o do jogo, só ganha o cabeçalho Ogg de volta
    (biblioteca `fsb5` + libvorbis/libogg: `pip install fsb5 PyOgg`).

O que o banco NÃO dá: a ligação evento → amostra (fica no grafo de eventos do FMOD, fora do FSB5). Por isso os scripts
escolhem pelo nome da amostra, que segue o nome do evento (Zombie/Voice → `zombie_vocal_*`, Object/WoodDoor →
`object_door_wood_*`...).

Uso direto (lista):  python -X utf8 pipeline/pz/fsbbank.py "<media>" [ZomboidSound|ZomboidMusic|ZomboidSoundMP|radio] [filtro regex]
"""
import os
import re
import struct
import sys

FREQ = {1: 8000, 2: 11000, 3: 11025, 4: 16000, 5: 22050, 6: 24000, 7: 32000, 8: 44100, 9: 48000, 10: 96000}
CANAIS = {0: 1, 1: 2, 2: 6, 3: 8}
MODO = {1: 'pcm8', 2: 'pcm16', 3: 'pcm24', 4: 'pcm32', 5: 'pcmfloat', 7: 'imaadpcm', 11: 'mpeg', 15: 'vorbis'}


def bits(v, ini, n):
    return (v >> ini) & ((1 << n) - 1)


def achar_fsb(fh):
    """Posições dos FSB5 no .bank, pelos blocos 'SND ' do RIFF (nível de cima e dentro de LIST)."""
    fh.seek(0, 2)
    fim_arq = fh.tell()
    fh.seek(0)
    cab = fh.read(12)
    if cab[:4] != b'RIFF':
        raise ValueError('não é um banco FMOD (RIFF)')
    achados = []

    def andar(ini, fim):
        p = ini
        while p + 8 <= fim:
            fh.seek(p)
            tag, tam = struct.unpack('<4sI', fh.read(8))
            if tag == b'SND ':
                trecho = fh.read(min(tam, 256))   # o FSB5 vem alinhado: uns bytes de enchimento antes
                k = trecho.find(b'FSB5')
                if k >= 0:
                    achados.append(p + 8 + k)
            elif tag == b'LIST':
                andar(p + 12, min(p + 8 + tam, fim))
            p += 8 + tam + (tam & 1)

    andar(12, fim_arq)
    return achados


def ler_fsb(fh, base):
    """Cabeçalho de um FSB5: {modo, amostras: [{nome, freq, canais, n, dur, off, tam, meta}], dados}. Não lê o áudio."""
    fh.seek(base)
    magic, ver, n, tam_cab, tam_nomes, tam_dados, modo = struct.unpack('<4s6I', fh.read(28))
    assert magic == b'FSB5', magic
    tam_h = 60 if ver == 1 else 64
    fh.seek(base + tam_h)
    cab = fh.read(tam_cab)
    nomes = fh.read(tam_nomes)
    dados = base + tam_h + tam_cab + tam_nomes
    am, p = [], 0
    for i in range(n):
        raw, = struct.unpack_from('<Q', cab, p)
        p += 8
        mais = bits(raw, 0, 1)
        freq = FREQ.get(bits(raw, 1, 4))
        canais = CANAIS[bits(raw, 5, 2)]
        off = bits(raw, 7, 27) * 32
        total = bits(raw, 34, 30)
        meta = {}
        while mais:
            r, = struct.unpack_from('<I', cab, p)
            p += 4
            mais, tc, tipo = bits(r, 0, 1), bits(r, 1, 24), bits(r, 25, 7)
            meta[tipo] = cab[p:p + tc]
            p += tc
        if 1 in meta:
            canais = meta[1][0]
        if 2 in meta:
            freq, = struct.unpack('<I', meta[2][:4])
        am.append({'i': i, 'nome': '%04d' % i, 'freq': freq, 'canais': canais, 'n': total, 'off': off, 'meta': meta,
                   'dur': round(total / freq, 2) if freq else None})
    if tam_nomes:
        for i in range(n):
            o, = struct.unpack_from('<I', nomes, i * 4)
            am[i]['nome'] = nomes[o:nomes.index(b'\0', o)].decode('utf-8', 'replace')
    for i, a in enumerate(am):
        a['tam'] = (am[i + 1]['off'] if i + 1 < n else tam_dados) - a['off']
    return {'modo': MODO.get(modo, str(modo)), 'amostras': am, 'dados': dados}


def listar(banco):
    """[(fsb, amostra)] de todos os FSB5 de um .bank."""
    saida = []
    with open(banco, 'rb') as fh:
        for base in achar_fsb(fh):
            f = ler_fsb(fh, base)
            saida += [(f, a) for a in f['amostras']]
    return saida


def _vorbis():
    """fsb5.vorbis com libvorbis/libogg. No Windows o fsb5 procura `vorbis.dll` no PATH e não acha: usa as DLLs do PyOgg."""
    import ctypes
    import fsb5.utils as U
    try:
        import pyogg
        pasta = os.path.dirname(pyogg.__file__)
    except ImportError:
        pasta = None
    if pasta and os.path.exists(os.path.join(pasta, 'libvorbis.dll')):
        if hasattr(os, 'add_dll_directory'):
            os.add_dll_directory(pasta)
        os.environ['PATH'] = pasta + os.pathsep + os.environ.get('PATH', '')
        ctypes.CDLL(os.path.join(pasta, 'libogg.dll'))
        original = U.load_lib

        def load_lib(*nomes):
            for n in nomes:
                arq = os.path.join(pasta, 'lib%s.dll' % n)
                if os.path.exists(arq):
                    return ctypes.CDLL(arq)
            return original(*nomes)
        U.load_lib = load_lib
    from fsb5 import vorbis
    return vorbis


def extrair(banco, fsb, a):
    """Bytes do .ogg (Vorbis) ou .wav (PCM16) da amostra, com o áudio do jogo intacto."""
    with open(banco, 'rb') as fh:
        fh.seek(fsb['dados'] + a['off'])
        dados = fh.read(a['tam'])
    if fsb['modo'] == 'vorbis':
        import fsb5
        vorbis = _vorbis()
        crc, = struct.unpack('<I', a['meta'][11][:4])
        s = fsb5.Sample(name=a['nome'], frequency=a['freq'], channels=a['canais'], dataOffset=a['off'], samples=a['n'],
                        metadata={fsb5.MetadataChunkType.VORBISDATA: fsb5.VorbisData(crc32=crc, unknown=a['meta'][11][4:])}, data=dados)
        return bytes(vorbis.rebuild(s)), 'ogg'
    if fsb['modo'] == 'pcm16':
        import io
        import wave
        b = io.BytesIO()
        with wave.open(b, 'wb') as w:
            w.setnchannels(a['canais'])
            w.setsampwidth(2)
            w.setframerate(a['freq'])
            w.writeframes(dados[:a['n'] * 2 * a['canais']])
        return b.getvalue(), 'wav'
    raise NotImplementedError('formato %s (amostra %s)' % (fsb['modo'], a['nome']))


def caminho(media, nome):
    return os.path.join(media, 'sound', 'banks', nome + '.bank')


if __name__ == '__main__':
    media = sys.argv[1]
    nome = sys.argv[2] if len(sys.argv) > 2 else 'ZomboidSound'
    filtro = re.compile(sys.argv[3], re.I) if len(sys.argv) > 3 else None
    tudo = listar(caminho(media, nome))
    for f, a in tudo:
        if not filtro or filtro.search(a['nome']):
            print('%s\t%s\t%dHz\t%dch\t%ss\t%d' % (a['nome'], f['modo'], a['freq'] or 0, a['canais'], a['dur'], a['tam']))
    print('%d amostras em %s' % (len(tudo), nome), file=sys.stderr)
