import { lerMarca, lerTag } from './catalogo-tags'
import type { ItemCatalogo, NotaCatalogo } from './tipos'

// .txt de uma revisão do catálogo: o revisor baixa e manda para o próprio Claude, que corrige,
// renderiza as prévias e sobe. Texto puro, em português, com as instruções no topo.

const seg = (t: number) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`
const quando = (s: string) => new Date(s).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })

export type DadosTxt = {
  revisor: string
  titulo: string             // "Revisão de 04/12/2026 10:02" ou "Anotações abertas"
  sessaoId?: string
  inicio?: string
  fim?: string | null
  notas: NotaCatalogo[]
  aprovados: { item_id: string; versao: number }[]
  itens: ItemCatalogo[]
}

export function nomeDoTxt(d: Pick<DadosTxt, 'revisor' | 'inicio'>, agora = new Date()) {
  const t = d.inicio ? new Date(d.inicio) : agora
  const p = (n: number) => String(n).padStart(2, '0')
  const r = d.revisor.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/\W+/g, '-')
  return `revisao-catalogo-${r}-${t.getFullYear()}-${p(t.getMonth() + 1)}-${p(t.getDate())}-${p(t.getHours())}${p(t.getMinutes())}.txt`
}

export function gerarTxt(d: DadosTxt): string {
  const porItem = new Map<string, NotaCatalogo[]>()
  for (const n of d.notas) porItem.set(n.item_id, [...(porItem.get(n.item_id) ?? []), n])
  const item = (id: string) => d.itens.find((i) => i.id === id)
  const ids = [...porItem.keys()].sort()
  const L: string[] = []

  L.push('MANUAL ZOMBOID · REVISÃO DO CATÁLOGO', '='.repeat(37))
  L.push(`Revisor: ${d.revisor}`)
  L.push(d.titulo + (d.inicio ? ` · ${quando(d.inicio)}${d.fim ? ` → ${quando(d.fim)}` : ' (em andamento)'}` : ''))
  if (d.sessaoId) L.push(`Sessão: ${d.sessaoId}`)
  L.push(`${d.notas.length} anotaç${d.notas.length === 1 ? 'ão' : 'ões'} em ${ids.length} ite${ids.length === 1 ? 'm' : 'ns'} · ${d.aprovados.length} aprovado(s)`, '')

  L.push('COMO USAR (para o Claude)', '-'.repeat(25))
  L.push('Leia CLAUDE.md e projeto/catalogo/README.md. Para cada item da lista:')
  L.push('1. Corrija no código indicado SÓ o que a anotação pede, fiel ao jogo (regras do CLAUDE.md).')
  L.push('   "Momento" = segundo do vídeo da prévia onde o problema aparece.')
  L.push('2. Gere as prévias só destes itens (comando no fim deste arquivo), pelo .bat.')
  L.push('3. Suba as prévias: python plataforma/scripts/catalogo_central.py --previas')
  L.push('4. Branch + PR no padrão do COLABORACAO.md (linha "Por quê:"), citando esta revisão.')
  L.push('Não marque nada como resolvido: as anotações vão sozinhas para "Para conferir" quando a')
  L.push('prévia nova subir, e quem revisou confere na Central.', '')

  // etiquetas usadas: onde mexer em cada tipo de ajuste (o Claude vai direto ao ponto)
  const tags = [...new Map(d.notas.map((n) => lerTag(n.nota).tag).filter((x) => x).map((x) => [x!.id, x!])).values()]
  if (tags.length) {
    L.push('ONDE CORRIGIR (pela etiqueta da anotação)', '-'.repeat(25))
    for (const x of tags) L.push(`[${x.nome}] → ${x.onde}`)
    L.push('')
  }

  if (ids.length) {
    L.push(`ITENS PARA AJUSTAR (${ids.length})`, '-'.repeat(25))
    ids.forEach((id, k) => {
      const i = item(id)
      const ns = porItem.get(id)!
      L.push(`[${k + 1}] ${id}${i ? ` — ${i.nome}` : ''}`)
      if (i) {
        L.push(`    código: ${i.arquivo}${i.parametros ? ` · uso: ${i.parametros}` : ''}`)
        L.push(`    versão revisada: v${ns[0].versao} (hash ${ns[0].hash}) · versão atual: v${i.versao}${i.episodios.length ? ` · episódios: ${i.episodios.join(', ')}` : ''}`)
      }
      for (const n of ns) {
        const extra = n.estado === 'anotada' ? '' : ` (já ${n.estado})`
        L.push(`    - ${n.tempo != null ? `[momento ${seg(n.tempo)}] ` : ''}${n.ponto ? `[no mapa: ladrilho (i, j) ≈ (${n.ponto.x.toFixed(1)}, ${n.ponto.z.toFixed(1)}) da função do lugar em cenarios.js] ` : ''}${n.nota.replace(/\s*\n\s*/g, ' / ')}${extra}`)
      }
      L.push('')
    })
  } else {
    L.push('Nenhuma anotação aberta nesta revisão.', '')
  }

  if (d.aprovados.length) {
    L.push(`APROVADOS NESTA REVISÃO (${d.aprovados.length}) — não mexer`, '-'.repeat(25))
    for (const a of [...d.aprovados].sort((x, y) => x.item_id.localeCompare(y.item_id))) L.push(`- ${a.item_id} (v${a.versao})`)
    L.push('')
  }

  if (ids.length) {
    L.push('RENDERIZAR SÓ ESTES ITENS', '-'.repeat(25))
    // duplicado/ruído não pedem prévia nova: só os itens com ajuste no código
    const render = ids.filter((id) => porItem.get(id)!.some((n) => !lerMarca(n.nota)))
    if (render.length) L.push(`ferramentas\\catalogo.bat ${render.join(' ')}`, '')
    else L.push('Nenhum: só há marcas de duplicado/ruído (limpar o catalogo.json).', '')
  }
  return L.join('\r\n')
}

export function baixarTxt(nome: string, texto: string) {
  const url = URL.createObjectURL(new Blob(['﻿' + texto], { type: 'text/plain;charset=utf-8' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: nome })
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
