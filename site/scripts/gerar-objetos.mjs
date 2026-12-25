// Pacote leve dos objetos 3D da tela inicial: recorta do catálogo (projeto/assets/pz/itens, models.js, tex.js: malhas e
// texturas ORIGINAIS do jogo, as mesmas dos vídeos) só os objetos que a página usa e grava public/jogo/objetos.json.
// Cada objeto é a identidade de um caminho do site (o mesmo objeto na abertura e na seção): escopeta serrada = Tierlists, Spiffo =
// Comunidade, rádio militar = Discord, livro = Guias, fita VHS = Shorts, revólver = temas, rádio = atualizações do jogo.
// Texturas viram WebP dentro do JSON (um pedido só). As do jogo são pequenas (128 a 256 px): sobem para 512 px com lanczos e
// um leve realce, para não borrar quando o objeto aparece grande na tela. Números arredondados: o pacote fica em ~200 KB.
// Chamado pelo copiar-assets.mjs (antes do dev e do build). Sem os arquivos do LFS: pula e a página fica com os ícones 2D.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import sharp from 'sharp'

// nome do objeto no catálogo (objeto.<nome> / modelo.<nome>) -> arquivo de onde sai a malha e a textura.
// Escolha pela resolução: onde o catálogo tem versão com mais detalhe (textura 256 e malha de 700+ triângulos), ela ganha
// (escopeta no lugar do machado, cuja textura é 32x64; rádio militar no lugar do walkie-talkie). A escopeta é a serrada:
// mesma textura 256 e malha, mas curta, ocupa o quadro quadrado (a inteira ficava um risco fino).
export const OBJETOS = {
  shotgunsawnoff: 'itens/Weapon.js',
  spiffoplushie: 'itens/Raccoon.js',
  manpackradio_ground: 'itens/Communications.js',
  bookfancyclosed: 'itens/Junk.js',
  vhs: 'itens/Avulso.js',
  revolver: 'itens/Weapon.js',
  radio_black: 'models.js',
}
/** arquivos do LFS que o deploy precisa baixar (site.yml lê assets.json "modelos"; manter os dois em sincronia) */
export const ARQUIVOS = [...new Set(Object.values(OBJETOS)), 'tex.js'].map((f) => `projeto/assets/pz/${f}`)

const r3 = (a) => a.map((n) => Math.round(n * 1e3) / 1e3)
const r4 = (a) => a.map((n) => Math.round(n * 1e4) / 1e4)

export async function gerarObjetos(raiz, saida) {
  const arq = (f) => path.join(raiz, 'projeto/assets/pz', f)
  const lfs = (p) => fs.existsSync(p) && !(fs.statSync(p).size < 200 && fs.readFileSync(p, 'utf8').startsWith('version https://git-lfs'))
  const faltam = ARQUIVOS.filter((f) => !lfs(path.join(raiz, f)))
  if (faltam.length) return { ok: false, motivo: `sem os arquivos do LFS (git lfs pull): ${faltam.join(', ')}` }
  const destino = path.join(saida, 'objetos.json')
  const origemMs = Math.max(fs.statSync(new URL(import.meta.url)).mtimeMs, ...ARQUIVOS.map((f) => fs.statSync(path.join(raiz, f)).mtimeMs))
  if (fs.existsSync(destino) && fs.statSync(destino).mtimeMs > origemMs) return { ok: true, kb: Math.round(fs.statSync(destino).size / 1024), cache: true }

  const modulos = {}
  const ler = async (f) => (modulos[f] ??= (await import(pathToFileURL(arq(f)).href)).default)
  const TEX = await ler('tex.js')
  const obj = {}
  for (const [nome, f] of Object.entries(OBJETOS)) {
    const M = await ler(f)
    const m = M.mesh?.[nome]; if (!m) throw new Error(`gerar-objetos: malha ausente ${nome} em ${f}`)
    const chave = m.tex || nome
    const src = M.tex?.[chave] ?? TEX[chave]; if (!src) throw new Error(`gerar-objetos: textura ausente ${chave}`)
    const png = Buffer.from(String(src).split(',')[1], 'base64')
    const webp = await sharp(png).resize({ width: 512, height: 512, fit: 'inside', kernel: 'lanczos3' }).sharpen({ sigma: 0.6 }).webp({ quality: 86, alphaQuality: 92 }).toBuffer()
    obj[nome] = {
      pos: r3(m.pos), uv: r4(m.uv), idx: typeof m.idx === 'number' ? m.idx : m.idx,
      nrm: m.nrm ? m.nrm.map((n) => Math.round(n * 100) / 100) : undefined,
      tex: 'data:image/webp;base64,' + webp.toString('base64'),
    }
  }
  fs.mkdirSync(saida, { recursive: true })
  fs.writeFileSync(destino, JSON.stringify({ obj }))
  return { ok: true, kb: Math.round(fs.statSync(destino).size / 1024) }
}
