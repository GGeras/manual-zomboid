'use client'
// Perfil (só a própria pessoa vê): editar nome e bio, sair e apagar a conta (LGPD: posts viram "[conta apagada]").
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { comunidadeAtiva } from '@/config/publico'
import { mudar, sairLocal, useConta } from '@/lib/comunidade/local'
import { EscolherFoto } from './perfil-social'
import { EscolherTags } from './escolher-tags'
import { SeloDia1 } from './selo-dia1'

const real = () => import('@/lib/comunidade/cliente-real')
const CHAVE_PREVIA = 'mz-comunidade-v1'

export function MinhaConta({ usuario }: { usuario: string }) {
  const conta = useConta()
  const router = useRouter()
  const [nome, setNome] = useState<string | null>(null)
  const [bio, setBio] = useState<string | null>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const [apagando, setApagando] = useState(false)
  const [confirma, setConfirma] = useState('')
  if (!conta || conta.usuario !== usuario) return null
  const n = nome ?? conta.nome, b = bio ?? conta.bio

  async function salvar(e: React.FormEvent) {
    e.preventDefault(); setMsg(null)
    try {
      if (comunidadeAtiva) await (await real()).editarPerfil(n.trim(), b.trim())
      mudar((s) => ({ ...s, conta: s.conta && { ...s.conta, nome: n.trim(), bio: b.trim().slice(0, 280) } }))
      setMsg('Salvo.')
      if (comunidadeAtiva) router.refresh() // só os dados do servidor, sem baixar a página de novo
    } catch (x) { setMsg((x as Error).message) }
  }
  async function sair() {
    if (comunidadeAtiva) await (await real()).sair()
    sairLocal(); location.href = '/comunidade'
  }
  async function apagarConta() {
    if (confirma !== usuario) return setMsg('Digite seu nome de usuário para confirmar.')
    try {
      if (comunidadeAtiva) await (await real()).apagarConta()
      else localStorage.removeItem(CHAVE_PREVIA)
      sairLocal(); location.href = '/comunidade'
    } catch (x) { setMsg((x as Error).message) }
  }

  return (
    <section id="conta" aria-labelledby="conta-titulo" className="mt-8 rounded-2xl border border-borda bg-chao p-5">
      <h2 id="conta-titulo" className="text-lg font-extrabold">Sua conta</h2>
      <div className="mt-4"><EscolherFoto /></div>
      <form onSubmit={salvar} className="mt-4 grid gap-3">
        <label className="grid gap-1.5 text-sm font-semibold text-osso-2">Nome de exibição
          <input value={n} maxLength={40} onChange={(e) => setNome(e.target.value)} className="campo !py-2.5" autoComplete="nickname" />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold text-osso-2">
          <span className="flex justify-between">Bio <span className="font-mono text-xs text-apagado">{b.length}/280</span></span>
          <textarea value={b} maxLength={280} rows={2} onChange={(e) => setBio(e.target.value)} placeholder="Ex.: Sempre morro no dia 3." className="campo resize-none" />
        </label>
        <div className="flex flex-wrap items-center gap-2">
          <button className="botao botao-sangue !min-h-10 text-sm">Salvar</button>
          <button type="button" onClick={sair} className="botao botao-fantasma !min-h-10 text-sm">Sair</button>
          <p aria-live="polite" className="text-sm text-vivo">{msg}</p>
        </div>
      </form>
      <EscolherTags usuario={usuario} />
      <details className="mt-6 rounded-xl border border-sangue/25 bg-sangue/[.03] p-4" open={apagando} onToggle={(e) => setApagando((e.target as HTMLDetailsElement).open)}>
        <summary className="cursor-pointer text-sm font-bold text-sangue">Apagar minha conta</summary>
        <p className="mt-2 text-sm text-osso-2">Apaga seu login, perfil, votos e avisos. Seus tópicos e respostas ficam, mas sem seu nome (“[conta apagada]”). Não tem volta.</p>
        <label className="mt-3 grid gap-1.5 text-sm text-osso-2">Digite <strong className="font-mono text-osso">{usuario}</strong> para confirmar
          <input value={confirma} onChange={(e) => setConfirma(e.target.value)} autoComplete="off" spellCheck={false} className="campo !py-2.5 font-mono" />
        </label>
        <button type="button" onClick={apagarConta} disabled={confirma !== usuario} className="botao mt-3 !min-h-10 border border-sangue bg-transparent text-sm text-sangue hover:bg-sangue/10 disabled:opacity-40">Apagar conta para sempre</button>
      </details>
    </section>
  )
}

/** Selos do perfil (site.md §4 v2) */
export function Selos({ selos }: { selos: { id: string; nome: string; dica: string; n?: number }[] }) {
  if (!selos.length) return null
  const COR: Record<string, string> = { sobrevivente: '#8FE04A', veterano: '#FFB020', resolveu: '#6FB7FF' }
  return (
    <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Selos">
      {selos.map((s) => s.id === 'dia1' ? <li key={s.id} className="flex"><SeloDia1 n={s.n} grande /></li> : (
        <li key={s.id} title={s.dica} className="rounded-md px-2 py-0.5 font-mono text-[.7rem] font-extrabold uppercase tracking-wide" style={{ color: COR[s.id], background: `${COR[s.id]}14`, boxShadow: `inset 0 0 0 1px ${COR[s.id]}40` }}>{s.nome}</li>
      ))}
    </ul>
  )
}
