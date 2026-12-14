'use client'
// Editar e apagar (autor) e moderar (moderador/admin) um tópico ou uma resposta.
// Modo prévia: só o que a pessoa criou neste navegador. Modo real: o banco confere quem pode (editar_topico, apagar, moderar).
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { comunidadeAtiva } from '@/config/publico'
import { mudar, useConta } from '@/lib/comunidade/local'
import type { Comentario, Topico } from '@/lib/comunidade/tipos'
import { cx } from '@/lib/util'
import { CampoTexto } from './campo-texto'

const real = () => import('@/lib/comunidade/cliente-real')
const ehLocal = (id: string) => id.startsWith('local-')

function Menu({ itens, rotulo }: { itens: { texto: string; acao: () => void; perigo?: boolean }[]; rotulo: string }) {
  const [aberto, setAberto] = useState(false)
  if (!itens.length) return null
  return (
    <div className="relative">
      <button type="button" onClick={() => setAberto((a) => !a)} aria-expanded={aberto} aria-haspopup="menu" aria-label={rotulo}
        className="inline-flex h-8 items-center rounded-full px-2.5 text-sm font-extrabold tracking-widest text-apagado hover:bg-white/[.06] hover:text-osso">···</button>
      {aberto && (
        <div role="menu" className="absolute bottom-10 right-0 z-20 w-52 rounded-xl border border-borda bg-[#141416] p-1.5 shadow-2xl shadow-black/60">
          {itens.map((i) => (
            <button key={i.texto} role="menuitem" type="button" onClick={() => { setAberto(false); i.acao() }}
              className={cx('block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold hover:bg-white/5', i.perigo && 'text-sangue')}>{i.texto}</button>
          ))}
        </div>
      )}
    </div>
  )
}

async function moderarComMotivo(alvo: string, acao: import('@/lib/comunidade/cliente-real').AcaoModeracao, perguntar = true) {
  const motivo = perguntar ? prompt('Motivo (fica no log de moderação):') : null
  if (perguntar && motivo === null) return false
  await (await real()).moderar(alvo, acao, motivo || undefined)
  return true
}

/** Menu "···" do tópico + editor no lugar. */
export function AcoesTopico({ t }: { t: Topico }) {
  const conta = useConta()
  const router = useRouter()
  const [editando, setEditando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)
  if (!conta) return null
  const meu = !t.canal && conta.usuario === t.autor.usuario && (comunidadeAtiva || ehLocal(t.id))
  const mod = comunidadeAtiva && conta.papel !== 'usuario'
  if (!meu && !mod) return null

  async function apagar() {
    if (!confirm('Apagar este tópico? As respostas somem junto da lista.')) return
    try {
      if (ehLocal(t.id)) mudar((s) => ({ ...s, topicos: s.topicos.filter((x) => x.id !== t.id) }))
      else await (await real()).apagar(`t:${t.id}`)
      router.push('/comunidade'); router.refresh()
    } catch (x) { setErro((x as Error).message) }
  }
  async function mod_(acao: import('@/lib/comunidade/cliente-real').AcaoModeracao) {
    try { if (await moderarComMotivo(`t:${t.id}`, acao, acao === 'ocultar')) location.reload() } catch (x) { setErro((x as Error).message) }
  }
  const itens = [
    ...(meu && !t.travado ? [{ texto: 'Editar', acao: () => setEditando(true) }] : []),
    ...(mod ? [
      { texto: t.fixado ? 'Desafixar' : 'Fixar no topo', acao: () => mod_(t.fixado ? 'desafixar' : 'fixar') },
      { texto: t.travado ? 'Destravar respostas' : 'Travar respostas', acao: () => mod_(t.travado ? 'destravar' : 'travar') },
      ...(!meu ? [{ texto: 'Ocultar (moderação)', acao: () => mod_('ocultar'), perigo: true }] : []),
    ] : []),
    ...(meu || mod ? [{ texto: 'Apagar', acao: apagar, perigo: true }] : []),
  ]
  return (
    <>
      <Menu itens={itens} rotulo="Mais ações do tópico" />
      {editando && <EditarTopico t={t} fechar={() => setEditando(false)} />}
      {erro && <p role="alert" className="w-full text-sm text-sangue">{erro}</p>}
    </>
  )
}

function EditarTopico({ t, fechar }: { t: Topico; fechar: () => void }) {
  const [titulo, setTitulo] = useState(t.titulo)
  const [corpo, setCorpo] = useState(t.corpo)
  const [erro, setErro] = useState<string | null>(null)
  const [salvando, setSalvando] = useState(false)
  async function salvar(e: React.FormEvent) {
    e.preventDefault()
    if (titulo.trim().length < 5) return setErro('Dê um título (pelo menos 5 letras).')
    setSalvando(true); setErro(null)
    try {
      if (ehLocal(t.id)) { mudar((s) => ({ ...s, topicos: s.topicos.map((x) => (x.id === t.id ? { ...x, titulo: titulo.trim(), corpo: corpo.trim(), editadoEm: new Date().toISOString() } : x)) })); fechar() }
      else { await (await real()).editarTopico(t.id, { titulo: titulo.trim(), corpo: corpo.trim() }); location.reload() }
    } catch (x) { setErro((x as Error).message); setSalvando(false) }
  }
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="editar-titulo" className="fixed inset-0 z-[60] grid place-items-center bg-black/70 p-3 backdrop-blur-sm" onClick={(e) => { if (e.target === e.currentTarget) fechar() }}>
      <form onSubmit={salvar} className="grid max-h-[92vh] w-[min(40rem,100%)] gap-4 overflow-y-auto rounded-2xl border border-borda bg-[#131315] p-5 sm:p-6">
        <h2 id="editar-titulo" className="text-lg font-extrabold">Editar tópico</h2>
        <label className="grid gap-1.5 text-sm font-bold">Título
          <input value={titulo} onChange={(e) => setTitulo(e.target.value.slice(0, 120))} className="campo text-base font-semibold" />
        </label>
        <CampoTexto id="editar-corpo" rotulo="Texto do tópico" valor={corpo} setValor={setCorpo} linhas={8} />
        <p className="text-xs text-apagado">As imagens continuam as mesmas. O tópico ganha a marca “editado”.</p>
        {erro && <p role="alert" className="text-sm text-sangue">{erro}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={fechar} className="botao botao-fantasma !min-h-10 text-sm">Cancelar</button>
          <button className="botao botao-sangue !min-h-10 text-sm" disabled={salvando}>{salvando ? 'Salvando…' : 'Salvar'}</button>
        </div>
      </form>
    </div>
  )
}

/** Menu "···" da resposta + edição no lugar. */
export function AcoesComentario({ c, editar }: { c: Comentario; editar: () => void }) {
  const conta = useConta()
  const [erro, setErro] = useState<string | null>(null)
  if (!conta) return null
  const meu = conta.usuario === c.autor.usuario && (comunidadeAtiva || ehLocal(c.id))
  const mod = comunidadeAtiva && conta.papel !== 'usuario'
  if (!meu && !mod) return null
  async function apagar() {
    if (!confirm('Apagar esta resposta?')) return
    try {
      if (ehLocal(c.id)) mudar((s) => ({ ...s, comentarios: s.comentarios.filter((x) => x.id !== c.id && x.pai !== c.id), topicos: s.topicos.map((t) => (t.id === c.topico ? { ...t, comentarios: Math.max(0, t.comentarios - 1) } : t)) }))
      else { await (await real()).apagar(`c:${c.id}`); location.reload() }
    } catch (x) { setErro((x as Error).message) }
  }
  async function ocultar() {
    try { if (await moderarComMotivo(`c:${c.id}`, 'ocultar')) location.reload() } catch (x) { setErro((x as Error).message) }
  }
  return (
    <>
      <Menu rotulo="Mais ações da resposta" itens={[
        ...(meu ? [{ texto: 'Editar', acao: editar }] : []),
        ...(mod && !meu ? [{ texto: 'Ocultar (moderação)', acao: ocultar, perigo: true }] : []),
        { texto: 'Apagar', acao: apagar, perigo: true },
      ]} />
      {erro && <p role="alert" className="text-xs text-sangue">{erro}</p>}
    </>
  )
}

export function EditarComentario({ c, fechar }: { c: Comentario; fechar: () => void }) {
  const [texto, setTexto] = useState(c.corpo)
  const [erro, setErro] = useState<string | null>(null)
  const [salvando, setSalvando] = useState(false)
  async function salvar(e: React.FormEvent) {
    e.preventDefault()
    if (!texto.trim() && !c.imagens.length) return setErro('Escreva alguma coisa.')
    setSalvando(true); setErro(null)
    try {
      if (ehLocal(c.id)) { mudar((s) => ({ ...s, comentarios: s.comentarios.map((x) => (x.id === c.id ? { ...x, corpo: texto.trim(), editadoEm: new Date().toISOString() } : x)) })); fechar() }
      else { await (await real()).editarComentario(c.id, texto.trim()); location.reload() }
    } catch (x) { setErro((x as Error).message); setSalvando(false) }
  }
  return (
    <form onSubmit={salvar} className="mt-2 grid gap-2">
      <CampoTexto id={`editar-${c.id}`} rotulo="Editar resposta" valor={texto} setValor={setTexto} linhas={3} max={5000} autoFoco />
      {erro && <p role="alert" className="text-sm text-sangue">{erro}</p>}
      <div className="flex justify-end gap-2">
        <button type="button" onClick={fechar} className="botao botao-fantasma !min-h-9 text-sm">Cancelar</button>
        <button className="botao botao-sangue !min-h-9 text-sm" disabled={salvando}>{salvando ? 'Salvando…' : 'Salvar'}</button>
      </div>
    </form>
  )
}
