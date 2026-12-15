'use client'
// Imagens dos posts: o navegador comprime ANTES de enviar (site.md §4): WebP, no máx. 2048 px. Recodificar no canvas apaga o EXIF
// (inclusive localização). Só jpeg/png/webp/gif, até 8 MB antes de comprimir.
export const TIPOS_OK = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
export const MAX_BYTES = 8 * 1024 * 1024
/** limite do servidor depois de comprimir (bucket "imagens" e /api/imagens: só WebP, até 4 MB) */
export const MAX_ENVIO = 4 * 1024 * 1024

export interface ImagemPronta {
  blob: Blob; previa: string; w: number; h: number; alt: string; nome: string
  /** já subiu (numa tentativa anterior): reenviar o post não sobe de novo */
  subida?: import('./tipos').Imagem
}

/** "Screenshot_2026-11-20 base-na-escola.png" -> "base na escola" (sugestão de texto alternativo; a pessoa corrige). */
export function altDoNome(nome: string) {
  const base = nome.replace(/\.[a-z0-9]+$/i, '').replace(/[_-]+/g, ' ').replace(/\b(screenshot|captura de tela|img|image|imagem|ss|steam|\d{4,}[\d\s.:]*)\b/gi, ' ').replace(/\s+/g, ' ').trim()
  return base.length >= 3 ? base.charAt(0).toUpperCase() + base.slice(1) : ''
}

export async function comprimir(arquivo: File, max = 2048, qualidade = 0.82): Promise<ImagemPronta> {
  if (!TIPOS_OK.includes(arquivo.type)) throw new Error('Só imagem: JPG, PNG, WebP ou GIF.')
  if (arquivo.size > MAX_BYTES) throw new Error('Imagem acima de 8 MB. Tente um print menor.')
  const bmp = await createImageBitmap(arquivo)
  const canvas = document.createElement('canvas')
  // o servidor só aceita WebP até 4 MB: se passar, tenta qualidade menor e depois tamanho menor
  let lado = max, q = qualidade, blob: Blob | null = null, w = 0, h = 0
  try {
    for (let tentativa = 0; tentativa < 6; tentativa++) {
      const k = Math.min(1, lado / Math.max(bmp.width, bmp.height))
      w = Math.round(bmp.width * k); h = Math.round(bmp.height * k)
      canvas.width = w; canvas.height = h
      canvas.getContext('2d')!.drawImage(bmp, 0, 0, w, h)
      blob = await new Promise<Blob>((ok, erro) => canvas.toBlob((b) => (b ? ok(b) : erro(new Error('Não deu para ler essa imagem.'))), 'image/webp', q))
      // navegador antigo (Safari < 14) ignora o pedido de WebP e devolve PNG: o servidor recusaria
      if (blob.type !== 'image/webp') throw new Error('Seu navegador não gera WebP, e o site só aceita WebP. Atualize o navegador ou use outro.')
      if (blob.size <= MAX_ENVIO) break
      if (q > 0.62) q -= 0.1
      else lado = Math.round(lado * 0.8)
    }
  } finally { bmp.close() }
  if (!blob || blob.size > MAX_ENVIO) throw new Error('Imagem pesada demais mesmo comprimida. Tente um print menor.')
  const previa = await new Promise<string>((ok) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.readAsDataURL(blob) })
  return { blob, previa, w, h, alt: altDoNome(arquivo.name), nome: arquivo.name }
}

/** Sobe as imagens uma por vez, avisando "k/n". As que já subiram numa tentativa anterior não sobem de novo. */
export async function subirTodas(
  imagens: ImagemPronta[],
  subir: (blob: Blob, alt: string, w: number, h: number) => Promise<import('./tipos').Imagem>,
  altPadrao: string,
  aoSubir: (img: ImagemPronta, subida: import('./tipos').Imagem) => void,
  progresso: (k: number, n: number) => void,
) {
  const prontas: import('./tipos').Imagem[] = []
  for (let i = 0; i < imagens.length; i++) {
    const img = imagens[i]
    const alt = img.alt.trim() || altPadrao
    progresso(i + 1, imagens.length)
    const s = img.subida ?? (await subir(img.blob, alt, img.w, img.h))
    if (!img.subida) aoSubir(img, s)
    prontas.push({ ...s, alt }) // texto alternativo pode ter mudado depois de subir
  }
  return prontas
}

/** Pega imagens de um evento de colar (Ctrl+V de print). */
export const imagensDoColar = (e: ClipboardEvent | React.ClipboardEvent) =>
  [...(e.clipboardData?.items ?? [])].filter((i) => i.kind === 'file' && i.type.startsWith('image/')).map((i) => i.getAsFile()).filter(Boolean) as File[]
