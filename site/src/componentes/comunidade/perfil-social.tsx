'use client'
// Perfil social: tags (calculadas pelo banco), avaliação entre sobreviventes (nota 1 a 5 + marcas) e escolha da foto.
// Migração 20261215130000_perfil_avaliacao_tags.sql. As regras (quem avalia, limites, quando a tag aparece) ficam no banco.
import { useEffect, useState } from 'react'
import { comunidadeAtiva } from '@/config/publico'
import { mudar, useConta } from '@/lib/comunidade/local'
import { AVATARES, avatarPadrao } from '@/lib/comunidade/avatares'
import { TIPOS_OK, MAX_BYTES } from '@/lib/comunidade/imagens'
import type { AvaliacaoPerfil, Marca } from '@/lib/comunidade/cliente-real'
import { rpcPublico } from '@/lib/medidor'
import { cx } from '@/lib/util'
import { Avatar } from '../avatar'

const real = () => import('@/lib/comunidade/cliente-real')

export const TAGS: Record<string, { nome: string; cor: string; dica: string }> = {
  equipe: { nome: 'Equipe', cor: '#8fe04a', dica: 'Modera a Comunidade' },
  pioneiro: { nome: 'Pioneiro', cor: '#ffb020', dica: 'Uma das 100 primeiras contas da Comunidade' },
  ativo: { nome: 'Mais ativo', cor: '#ff8a3d', dica: 'Top 10 em atividade nos últimos 30 dias' },
  bem_avaliado: { nome: 'Bem avaliado', cor: '#ffd84a', dica: 'Média 4,5 ou mais, com 5 avaliações ou mais' },
  respeitoso: { nome: 'Respeitoso', cor: '#3dd6c6', dica: 'A maioria de quem avaliou marcou como respeitoso' },
  inteligente: { nome: 'Inteligente', cor: '#6fb7ff', dica: 'A maioria de quem avaliou marcou como inteligente' },
  prestativo: { nome: 'Prestativo', cor: '#c59bff', dica: 'A maioria de quem avaliou marcou como prestativo' },
  negativo: { nome: 'Negativo', cor: '#ff3d55', dica: 'Muitos sobreviventes marcaram como negativo' },
}
const MARCAS: { id: Marca; nome: string }[] = [
  { id: 'respeitoso', nome: 'Respeitoso' }, { id: 'inteligente', nome: 'Inteligente' }, { id: 'prestativo', nome: 'Prestativo' }, { id: 'negativo', nome: 'Negativo' },
]

export function Tags({ tags }: { tags: string[] }) {
  if (!tags.length) return null
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tags">
      {tags.filter((t) => TAGS[t]).map((t) => {
        const { nome, cor, dica } = TAGS[t]
        return <li key={t} title={dica} className="rounded-md px-2 py-0.5 font-mono text-[.7rem] font-extrabold uppercase tracking-wide" style={{ color: cor, background: `${cor}14`, boxShadow: `inset 0 0 0 1px ${cor}40` }}>{nome}</li>
      })}
    </ul>
  )
}

function Estrelas({ valor, tamanho = 'text-base' }: { valor: number; tamanho?: string }) {
  return (
    <span aria-hidden className={cx('inline-flex tracking-tight', tamanho)}>
      {[1, 2, 3, 4, 5].map((n) => <span key={n} className={n <= Math.round(valor) ? 'text-alerta' : 'text-white/15'}>★</span>)}
    </span>
  )
}

/** Tags + nota do perfil + "Avaliar" (com conta, de outra pessoa). */
export function AvaliacaoSobrevivente({ usuario }: { usuario: string }) {
  const conta = useConta()
  const [a, setA] = useState<AvaliacaoPerfil | null>(null)
  const [nota, setNota] = useState(0)
  const [marcas, setMarcas] = useState<Marca[]>([])
  const [msg, setMsg] = useState<string | null>(null)
  const [aberto, setAberto] = useState(false)
  const [versao, setVersao] = useState(0)

  useEffect(() => {
    if (!comunidadeAtiva) return
    const pedir = conta ? real().then((r) => r.avaliacaoPerfil(usuario)) : rpcPublico<AvaliacaoPerfil>('avaliacao_perfil', { p_usuario: usuario })
    pedir.then((d) => { setA(d); if (d?.minha) { setNota(d.minha.nota); setMarcas(d.minha.marcas) } }).catch(() => {})
  }, [usuario, conta, versao])

  function marcar(m: Marca) {
    setMarcas((atual) => {
      if (atual.includes(m)) return atual.filter((x) => x !== m)
      let novo = [...atual, m]
      if (m === 'negativo') novo = novo.filter((x) => x !== 'respeitoso' && x !== 'prestativo')
      if (m === 'respeitoso' || m === 'prestativo') novo = novo.filter((x) => x !== 'negativo')
      return novo.slice(-3)
    })
  }
  async function salvar(e: React.FormEvent) {
    e.preventDefault()
    if (!nota) return setMsg('Escolha de 1 a 5 estrelas.')
    setMsg(null)
    try { await (await real()).avaliar(usuario, nota, marcas); setMsg('Avaliação salva.'); setVersao((v) => v + 1) }
    catch (x) { setMsg((x as Error).message) }
  }
  async function tirar() {
    try { await (await real()).tirarAvaliacao(usuario); setNota(0); setMarcas([]); setMsg('Avaliação tirada.'); setVersao((v) => v + 1) }
    catch (x) { setMsg((x as Error).message) }
  }

  if (!a) return null
  const outro = conta && conta.usuario !== usuario
  return (
    <section id="avaliacao" aria-labelledby="avaliacao-titulo" className="mt-4 rounded-2xl border border-borda bg-chao p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="avaliacao-titulo" className="text-lg font-extrabold">Avaliação dos sobreviventes</h2>
        {outro && !aberto && <button type="button" onClick={() => setAberto(true)} className="botao botao-contorno !min-h-9 text-sm">{a.minha ? 'Mudar minha avaliação' : `Avaliar @${usuario}`}</button>}
      </div>
      <Tags tags={a.tags} />
      {a.total > 0 ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-[auto_1fr]">
          <div className="text-center sm:pr-4">
            <p className="font-mono text-4xl font-extrabold">{String(a.media ?? 0).replace('.', ',')}</p>
            <Estrelas valor={a.media ?? 0} />
            <p className="text-xs text-apagado">{a.total} {a.total === 1 ? 'avaliação' : 'avaliações'}</p>
          </div>
          <div className="grid gap-3">
            <ul className="grid gap-1" aria-label="Notas">
              {(['5', '4', '3', '2', '1'] as const).map((n) => (
                <li key={n} className="flex items-center gap-2 text-xs">
                  <span className="w-3 font-mono text-apagado">{n}</span>
                  <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[.06]"><span className="block h-full rounded-full bg-alerta" style={{ width: `${(a.notas[n] / a.total) * 100}%` }} /></span>
                  <span className="w-6 text-right font-mono tabular-nums text-apagado">{a.notas[n]}</span>
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-osso-2" aria-label="Marcas recebidas">
              {MARCAS.map((m) => <li key={m.id}><span className="font-mono font-bold text-osso">{a.marcas[m.id]}</span> {m.nome.toLowerCase()}</li>)}
            </ul>
          </div>
        </div>
      ) : <p className="mt-3 text-sm text-apagado">Ninguém avaliou ainda.</p>}

      {outro && aberto && (
        <form onSubmit={salvar} className="mt-5 grid gap-3 border-t border-white/[.07] pt-4">
          <fieldset>
            <legend className="text-sm font-semibold text-osso-2">Sua nota para @{usuario}</legend>
            <div className="mt-1.5 flex gap-1" role="radiogroup" aria-label="Nota">
              {[1, 2, 3, 4, 5].map((n) => (
                <button key={n} type="button" role="radio" aria-checked={nota === n} aria-label={`${n} ${n === 1 ? 'estrela' : 'estrelas'}`} onClick={() => setNota(n)}
                  className={cx('text-3xl leading-none transition-transform hover:scale-110', n <= nota ? 'text-alerta' : 'text-white/20')}>★</button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="text-sm font-semibold text-osso-2">Marcas (até 3, opcional)</legend>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {MARCAS.map((m) => {
                const ligada = marcas.includes(m.id), cor = TAGS[m.id].cor
                return (
                  <button key={m.id} type="button" aria-pressed={ligada} onClick={() => marcar(m.id)}
                    className="rounded-full border px-3 py-1 text-xs font-bold transition-colors"
                    style={ligada ? { color: cor, borderColor: `${cor}80`, background: `${cor}1a` } : { color: '#9b968c', borderColor: 'rgba(255,255,255,.12)' }}>{m.nome}</button>
                )
              })}
            </div>
          </fieldset>
          <p className="text-xs text-apagado">Seja justo: avaliação vale pelo que a pessoa faz na Comunidade. A equipe vê quem avaliou e apaga avaliação de vingança ou combinada.</p>
          <div className="flex flex-wrap items-center gap-2">
            <button className="botao botao-sangue !min-h-10 text-sm">Salvar avaliação</button>
            {a.minha && <button type="button" onClick={tirar} className="botao botao-fantasma !min-h-10 text-sm">Tirar minha avaliação</button>}
            <button type="button" onClick={() => setAberto(false)} className="botao botao-fantasma !min-h-10 text-sm">Fechar</button>
          </div>
        </form>
      )}
      {msg && <p aria-live="polite" className="mt-2 text-sm text-alerta">{msg}</p>}
    </section>
  )
}

/** recorta o centro em quadrado de 256 px e grava em WebP (sem EXIF) */
async function quadrado(arquivo: File): Promise<Blob> {
  if (!TIPOS_OK.includes(arquivo.type)) throw new Error('Só imagem: JPG, PNG, WebP ou GIF.')
  if (arquivo.size > MAX_BYTES) throw new Error('Imagem acima de 8 MB.')
  const bmp = await createImageBitmap(arquivo)
  const lado = Math.min(bmp.width, bmp.height)
  const c = document.createElement('canvas')
  c.width = c.height = 256
  c.getContext('2d')!.drawImage(bmp, (bmp.width - lado) / 2, (bmp.height - lado) / 2, lado, lado, 0, 0, 256, 256)
  bmp.close()
  return new Promise<Blob>((ok, erro) => c.toBlob((b) => (b ? ok(b) : erro(new Error('Não deu para ler essa imagem.'))), 'image/webp', 0.86))
}

/** Foto do perfil: uma das profissões do jogo, a sorteada (padrão) ou uma imagem sua. */
export function EscolherFoto() {
  const conta = useConta()
  const [msg, setMsg] = useState<string | null>(null)
  const [ocupado, setOcupado] = useState(false)
  if (!conta) return null
  const atual = conta.avatar

  async function definir(url: string | null) {
    setOcupado(true); setMsg(null)
    try {
      if (comunidadeAtiva) await (await real()).definirAvatar(url)
      mudar((s) => ({ ...s, conta: s.conta && { ...s.conta, avatar: url } }))
      setMsg('Foto salva.')
    } catch (x) { setMsg((x as Error).message) } finally { setOcupado(false) }
  }
  async function enviar(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    setOcupado(true); setMsg('Enviando…')
    try {
      const blob = await quadrado(f)
      const r = await real()
      const img = await r.subirImagem(blob, `Foto de ${conta!.usuario}`, 256, 256)
      await definir(img.url)
    } catch (x) { setMsg((x as Error).message); setOcupado(false) }
  }

  return (
    <fieldset className="grid gap-2" disabled={ocupado}>
      <legend className="text-sm font-semibold text-osso-2">Foto do perfil</legend>
      <div className="flex items-center gap-3">
        <Avatar perfil={conta} tamanho={56} />
        <div className="flex flex-wrap gap-2">
          <label className="botao botao-contorno !min-h-9 cursor-pointer text-sm">
            Enviar uma foto
            <input type="file" accept={TIPOS_OK.join(',')} onChange={enviar} className="sr-only" />
          </label>
          {atual && <button type="button" onClick={() => definir(null)} className="botao botao-fantasma !min-h-9 text-sm">Voltar à sorteada</button>}
        </div>
      </div>
      <p className="text-xs text-apagado">Ou escolha uma profissão do jogo:</p>
      <ul className="grid grid-cols-6 gap-1.5 sm:grid-cols-12">
        {AVATARES.map((url, i) => {
          const escolhida = (atual ?? avatarPadrao(conta.usuario)) === url
          return (
            <li key={url}>
              <button type="button" onClick={() => definir(url)} aria-pressed={escolhida} aria-label={`Foto ${i + 1}${url === avatarPadrao(conta.usuario) ? ' (sorteada)' : ''}`}
                className={cx('grid aspect-square w-full place-items-center rounded-lg border bg-white/[.03] transition-colors hover:bg-white/[.08]', escolhida ? 'border-vivo bg-vivo/10' : 'border-white/10')}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt="" width={64} height={64} loading="lazy" className="size-4/5" style={{ imageRendering: 'pixelated' }} />
              </button>
            </li>
          )
        })}
      </ul>
      {msg && <p aria-live="polite" className="text-sm text-vivo">{msg}</p>}
    </fieldset>
  )
}

/** Destaques da Comunidade: mais ativos (30 dias) e mais bem avaliados. Some se ainda não tem ninguém. */
export function RankingSobreviventes() {
  type Linha = { usuario: string; avatar: string | null; pontos?: number; media?: number; total?: number }
  const [r, setR] = useState<{ ativos: Linha[]; avaliados: Linha[] } | null>(null)
  const [aba, setAba] = useState<'ativos' | 'avaliados'>('ativos')
  // fica na lateral, que só aparece em tela larga (lg): no celular não busca nada
  useEffect(() => {
    if (!comunidadeAtiva) return
    const mq = matchMedia('(min-width: 64rem)')
    let feito = false
    const buscar = () => {
      if (feito || !mq.matches) return
      feito = true
      rpcPublico<{ ativos: Linha[]; avaliados: Linha[] }>('ranking_sobreviventes', {}).then(setR).catch(() => {})
    }
    buscar()
    mq.addEventListener('change', buscar)
    return () => mq.removeEventListener('change', buscar)
  }, [])
  if (!r || (!r.ativos.length && !r.avaliados.length)) return null
  const lista = aba === 'ativos' && r.ativos.length ? r.ativos : r.avaliados.length ? r.avaliados : r.ativos
  const atual = lista === r.ativos ? 'ativos' : 'avaliados'
  return (
    <div className="cartao p-4">
      <p className="hud text-osso-2">Sobreviventes em destaque</p>
      <div className="mt-2 flex gap-1 text-xs font-bold">
        {(['ativos', 'avaliados'] as const).map((k) => (
          <button key={k} type="button" onClick={() => setAba(k)} aria-pressed={atual === k} className={cx('rounded-full px-2.5 py-1', atual === k ? 'bg-white/[.08] text-osso' : 'text-apagado hover:text-osso-2')}>
            {k === 'ativos' ? 'Mais ativos' : 'Mais bem avaliados'}
          </button>
        ))}
      </div>
      <ol className="mt-3 grid gap-1.5">
        {lista.map((l, i) => (
          <li key={l.usuario}>
            <a href={`/comunidade/u/${l.usuario}`} className="flex items-center gap-2.5 rounded-lg px-1.5 py-1 text-sm hover:bg-white/[.04]">
              <span className="w-4 font-mono text-xs font-extrabold text-apagado">{i + 1}</span>
              <Avatar perfil={{ usuario: l.usuario, avatar: l.avatar, papel: 'usuario' }} tamanho={24} />
              <span className="min-w-0 flex-1 truncate font-semibold">{l.usuario}</span>
              <span className="font-mono text-xs text-apagado">{atual === 'ativos' ? `${l.pontos} pts` : `★ ${String(l.media).replace('.', ',')}`}</span>
            </a>
          </li>
        ))}
      </ol>
    </div>
  )
}
