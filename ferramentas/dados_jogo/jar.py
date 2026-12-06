"""Lê o projectzomboid.jar sem descompilador: lista classes, métodos e o bytecode com números e chamadas resolvidos.

Uso (raiz do repo):
  python ferramentas/dados_jogo/jar.py --classes BodyDamage            # classes cujo caminho contém o texto
  python ferramentas/dados_jogo/jar.py zombie/characters/BodyDamage/BodyDamage            # métodos e campos da classe
  python ferramentas/dados_jogo/jar.py zombie/characters/BodyDamage/BodyDamage UpdateIllness   # bytecode do método
  python ferramentas/dados_jogo/jar.py --grep "getSicknessFromCorpsesRate"   # onde um nome/texto aparece (todas as classes)

Leitura do bytecode: ldc/bipush/sipush = número usado; getfield/invokevirtual = o que é lido/chamado;
if*/goto = desvios (alvo em offset). Basta para achar limiares, multiplicadores e a ordem das contas.
"""
import os, struct, sys, zipfile

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

JARS = [r'C:/Program Files (x86)/Steam/steamapps/common/ProjectZomboid/projectzomboid.jar',
        r'D:/SteamLibrary/steamapps/common/ProjectZomboid/projectzomboid.jar']
for L in 'CDEFGH':
    for p in ('SteamLibrary', 'Steam', 'Games/Steam'):
        JARS.append(f'{L}:/{p}/steamapps/common/ProjectZomboid/projectzomboid.jar')
JAR = os.environ.get('PZ_JAR') or next((j for j in JARS if os.path.exists(j)), None)

# opcode: (nome, tamanho dos operandos ou tipo especial)
OPS = {}
_tab = """00 nop 0|01 aconst_null 0|02 iconst_m1 0|03 iconst_0 0|04 iconst_1 0|05 iconst_2 0|06 iconst_3 0|07 iconst_4 0|08 iconst_5 0
09 lconst_0 0|0a lconst_1 0|0b fconst_0 0|0c fconst_1 0|0d fconst_2 0|0e dconst_0 0|0f dconst_1 0|10 bipush b|11 sipush s|12 ldc c1
13 ldc_w c2|14 ldc2_w c2|15 iload 1|16 lload 1|17 fload 1|18 dload 1|19 aload 1|1a iload_0 0|1b iload_1 0|1c iload_2 0|1d iload_3 0
1e lload_0 0|1f lload_1 0|20 lload_2 0|21 lload_3 0|22 fload_0 0|23 fload_1 0|24 fload_2 0|25 fload_3 0|26 dload_0 0|27 dload_1 0
28 dload_2 0|29 dload_3 0|2a aload_0 0|2b aload_1 0|2c aload_2 0|2d aload_3 0|2e iaload 0|2f laload 0|30 faload 0|31 daload 0
32 aaload 0|33 baload 0|34 caload 0|35 saload 0|36 istore 1|37 lstore 1|38 fstore 1|39 dstore 1|3a astore 1|3b istore_0 0
3c istore_1 0|3d istore_2 0|3e istore_3 0|3f lstore_0 0|40 lstore_1 0|41 lstore_2 0|42 lstore_3 0|43 fstore_0 0|44 fstore_1 0
45 fstore_2 0|46 fstore_3 0|47 dstore_0 0|48 dstore_1 0|49 dstore_2 0|4a dstore_3 0|4b astore_0 0|4c astore_1 0|4d astore_2 0
4e astore_3 0|4f iastore 0|50 lastore 0|51 fastore 0|52 dastore 0|53 aastore 0|54 bastore 0|55 castore 0|56 sastore 0|57 pop 0
58 pop2 0|59 dup 0|5a dup_x1 0|5b dup_x2 0|5c dup2 0|5d dup2_x1 0|5e dup2_x2 0|5f swap 0|60 iadd 0|61 ladd 0|62 fadd 0|63 dadd 0
64 isub 0|65 lsub 0|66 fsub 0|67 dsub 0|68 imul 0|69 lmul 0|6a fmul 0|6b dmul 0|6c idiv 0|6d ldiv 0|6e fdiv 0|6f ddiv 0|70 irem 0
71 lrem 0|72 frem 0|73 drem 0|74 ineg 0|75 lneg 0|76 fneg 0|77 dneg 0|78 ishl 0|79 lshl 0|7a ishr 0|7b lshr 0|7c iushr 0|7d lushr 0
7e iand 0|7f land 0|80 ior 0|81 lor 0|82 ixor 0|83 lxor 0|84 iinc ii|85 i2l 0|86 i2f 0|87 i2d 0|88 l2i 0|89 l2f 0|8a l2d 0|8b f2i 0
8c f2l 0|8d f2d 0|8e d2i 0|8f d2l 0|90 d2f 0|91 i2b 0|92 i2c 0|93 i2s 0|94 lcmp 0|95 fcmpl 0|96 fcmpg 0|97 dcmpl 0|98 dcmpg 0
99 ifeq j|9a ifne j|9b iflt j|9c ifge j|9d ifgt j|9e ifle j|9f if_icmpeq j|a0 if_icmpne j|a1 if_icmplt j|a2 if_icmpge j
a3 if_icmpgt j|a4 if_icmple j|a5 if_acmpeq j|a6 if_acmpne j|a7 goto j|a8 jsr j|a9 ret 1|aa tableswitch T|ab lookupswitch L
ac ireturn 0|ad lreturn 0|ae freturn 0|af dreturn 0|b0 areturn 0|b1 return 0|b2 getstatic c2|b3 putstatic c2|b4 getfield c2
b5 putfield c2|b6 invokevirtual c2|b7 invokespecial c2|b8 invokestatic c2|b9 invokeinterface c4|ba invokedynamic c4|bb new c2
bc newarray 1|bd anewarray c2|be arraylength 0|bf athrow 0|c0 checkcast c2|c1 instanceof c2|c2 monitorenter 0|c3 monitorexit 0
c4 wide W|c5 multianewarray c3|c6 ifnull j|c7 ifnonnull j|c8 goto_w J|c9 jsr_w J"""
for parte in _tab.replace('\n', '|').split('|'):
    c, nome, t = parte.split()
    OPS[int(c, 16)] = (nome, t)


class Classe:
    def __init__(self, dados):
        self.d = dados
        self.p = 8
        n = self.u2()
        self.cp = [None] * n
        i = 1
        while i < n:
            tag = self.u1()
            if tag == 1:
                ln = self.u2()
                self.cp[i] = ('utf8', self.d[self.p:self.p + ln].decode('utf-8', 'replace'))
                self.p += ln
            elif tag in (3, 4):
                raw = self.d[self.p:self.p + 4]
                self.p += 4
                self.cp[i] = ('int', struct.unpack('>i', raw)[0]) if tag == 3 else ('float', struct.unpack('>f', raw)[0])
            elif tag in (5, 6):
                raw = self.d[self.p:self.p + 8]
                self.p += 8
                self.cp[i] = ('long', struct.unpack('>q', raw)[0]) if tag == 5 else ('double', struct.unpack('>d', raw)[0])
                i += 1
            elif tag in (7, 8, 16, 19, 20):
                self.cp[i] = ({7: 'class', 8: 'string', 16: 'mtype', 19: 'module', 20: 'package'}[tag], self.u2())
            elif tag in (9, 10, 11, 12, 18, 17):
                self.cp[i] = ({9: 'field', 10: 'method', 11: 'imethod', 12: 'nat', 18: 'indy', 17: 'dyn'}[tag], self.u2(), self.u2())
            elif tag == 15:
                self.cp[i] = ('mhandle', self.u1(), self.u2())
            else:
                raise ValueError(f'tag {tag}')
            i += 1
        self.acc, self.this, self.sup = self.u2(), self.u2(), self.u2()
        ni = self.u2()
        self.p += 2 * ni
        self.campos = [self.membro() for _ in range(self.u2())]
        self.metodos = [self.membro() for _ in range(self.u2())]

    def u1(self):
        self.p += 1
        return self.d[self.p - 1]

    def u2(self):
        self.p += 2
        return struct.unpack('>H', self.d[self.p - 2:self.p])[0]

    def u4(self):
        self.p += 4
        return struct.unpack('>I', self.d[self.p - 4:self.p])[0]

    def membro(self):
        acc, nome, desc = self.u2(), self.u2(), self.u2()
        attrs = {}
        for _ in range(self.u2()):
            an, ln = self.u2(), self.u4()
            attrs[self.utf(an)] = self.d[self.p:self.p + ln]
            self.p += ln
        return {'acc': acc, 'nome': self.utf(nome), 'desc': self.utf(desc), 'attrs': attrs}

    def utf(self, i):
        return self.cp[i][1]

    def nome(self):
        return self.utf(self.cp[self.this][1])

    def c(self, i):
        e = self.cp[i]
        if e is None:
            return '?'
        t = e[0]
        if t == 'utf8':
            return e[1]
        if t in ('int', 'long'):
            return str(e[1])
        if t in ('float', 'double'):
            return repr(round(e[1], 7))
        if t == 'string':
            return '"' + self.utf(e[1]) + '"'
        if t == 'class':
            return self.utf(e[1]).split('/')[-1]
        if t in ('field', 'method', 'imethod'):
            cl = self.utf(self.cp[e[1]][1]).split('/')[-1]
            nat = self.cp[e[2]]
            return f'{cl}.{self.utf(nat[1])}' + ('' if t == 'field' else '()')
        if t in ('indy', 'dyn'):
            nat = self.cp[e[2]]
            return f'indy:{self.utf(nat[1])}'
        return t

    def const_campo(self, m):
        a = m['attrs'].get('ConstantValue')
        return self.c(struct.unpack('>H', a)[0]) if a else None

    def bytecode(self, m):
        code = m['attrs'].get('Code')
        if not code:
            return ['  (sem código)']
        ln = struct.unpack('>I', code[4:8])[0]
        b = code[8:8 + ln]
        out, pc = [], 0
        while pc < len(b):
            op = b[pc]
            nome, t = OPS.get(op, (f'op{op:02x}', '0'))
            arg, tam = '', 1
            if t == '0':
                pass
            elif t == '1':
                arg, tam = str(b[pc + 1]), 2
            elif t == 'b':
                arg, tam = str(struct.unpack('>b', b[pc + 1:pc + 2])[0]), 2
            elif t == 's':
                arg, tam = str(struct.unpack('>h', b[pc + 1:pc + 3])[0]), 3
            elif t == 'c1':
                arg, tam = self.c(b[pc + 1]), 2
            elif t in ('c2', 'c3', 'c4'):
                arg = self.c(struct.unpack('>H', b[pc + 1:pc + 3])[0])
                tam = {'c2': 3, 'c3': 4, 'c4': 5}[t]
            elif t == 'ii':
                arg, tam = f'{b[pc + 1]} += {struct.unpack(">b", b[pc + 2:pc + 3])[0]}', 3
            elif t == 'j':
                arg, tam = '-> ' + str(pc + struct.unpack('>h', b[pc + 1:pc + 3])[0]), 3
            elif t == 'J':
                arg, tam = '-> ' + str(pc + struct.unpack('>i', b[pc + 1:pc + 5])[0]), 5
            elif t in ('T', 'L'):
                q = pc + 1
                q += (4 - q % 4) % 4
                dflt = struct.unpack('>i', b[q:q + 4])[0]
                if t == 'T':
                    lo, hi = struct.unpack('>ii', b[q + 4:q + 12])
                    alvos = [struct.unpack('>i', b[q + 12 + 4 * k:q + 16 + 4 * k])[0] for k in range(hi - lo + 1)]
                    arg = f'{lo}..{hi} -> ' + ','.join(str(pc + a) for a in alvos) + f' default {pc + dflt}'
                    tam = q + 12 + 4 * (hi - lo + 1) - pc
                else:
                    npar = struct.unpack('>i', b[q + 4:q + 8])[0]
                    pares = [struct.unpack('>ii', b[q + 8 + 8 * k:q + 16 + 8 * k]) for k in range(npar)]
                    arg = ' '.join(f'{k}->{pc + a}' for k, a in pares) + f' default {pc + dflt}'
                    tam = q + 8 + 8 * npar - pc
            elif t == 'W':
                op2 = b[pc + 1]
                nome = 'wide ' + OPS[op2][0]
                if op2 == 0x84:
                    arg, tam = f'{struct.unpack(">H", b[pc + 2:pc + 4])[0]} += {struct.unpack(">h", b[pc + 4:pc + 6])[0]}', 6
                else:
                    arg, tam = str(struct.unpack('>H', b[pc + 2:pc + 4])[0]), 4
            out.append(f'  {pc:5}: {nome} {arg}'.rstrip())
            pc += tam
        return out


def abre():
    if not JAR:
        sys.exit('projectzomboid.jar não encontrado (defina PZ_JAR).')
    return zipfile.ZipFile(JAR)


def carrega(z, caminho):
    nome = caminho if caminho.endswith('.class') else caminho + '.class'
    return Classe(z.read(nome))


def main():
    a = sys.argv[1:]
    if not a:
        print(__doc__)
        return
    z = abre()
    if a[0] == '--classes':
        q = a[1].lower()
        for n in z.namelist():
            if n.endswith('.class') and q in n.lower():
                print(n[:-6])
        return
    if a[0] == '--grep':
        q = a[1]
        for n in z.namelist():
            if not n.endswith('.class'):
                continue
            d = z.read(n)
            if q.split('.')[-1].rstrip('()').encode() not in d:
                continue
            try:
                c = Classe(d)
            except Exception:  # noqa: BLE001
                print(n, '(ilegível)')
                continue
            for m in c.metodos:
                if any(q in s for s in c.bytecode(m)) or q in m['nome']:
                    print(f"{n[:-6]}.{m['nome']}")
        return
    c = carrega(z, a[0])
    if len(a) == 1:
        print(f'classe {c.nome()}  (super {c.c(c.sup)})')
        for f in c.campos:
            v = c.const_campo(f)
            print(f"  campo {f['nome']} {f['desc']}" + (f' = {v}' if v is not None else ''))
        for m in c.metodos:
            print(f"  método {m['nome']}{m['desc']}")
        return
    for m in c.metodos:
        if m['nome'] == a[1]:
            print(f"\n{c.nome()}.{m['nome']}{m['desc']}")
            print('\n'.join(c.bytecode(m)))


main()
