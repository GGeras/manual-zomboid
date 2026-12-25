'use client'
// Lista "Procurando parceiro" (sala Jogar junto, #parceiros): quem se cadastrou com dias e horário para jogar.
// Filtros por dia e versão; "Chamar" avisa o dono no sino. O meu cadastro aparece primeiro, com Editar e Sair da lista.
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useConta } from '@/lib/comunidade/local'
import { DIAS, VERSOES, hojeBrasilia, nomeEstilo, nomeMods, nomeModo, nomeVersao, type Anuncio, type Versao } from '@/lib/comunidade/jogar'
import { cx } from '@/lib/util'
import { Avatar } from '../avatar'
import { Denunciar } from './pecas'
import { CadastroJogar, textoQuando } from './jogar-cadastro'

const EntrarModal = dynamic(() => import('../entrar-modal').then((m) => m.EntrarModal), { ssr: false })
const api = () => import('@/lib/comunidade/jogar')

/** dia da semana de uma data AAAA-MM-DD */
const diaDe = (data: string) => new Date(`${data}T12:00:00`).getDay()
const joga = (a: Anuncio, dia: number) => (a.quando === 'semana' ? a.dias.includes(dia) : a.data !== null && diaDe(a.data) === dia)

export function Parceiros() {
  const conta = useConta()
  const [lista, setLista] = useState<Anuncio[] | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const [dia, setDia] = useState<number | null>(null)
  const [versao, setVersao] = useState<Versao | ''>('')
  const [cadastro, setCadastro] = useState(false)
  const [entrar, setEntrar] = useState<string | null>(null)
  const [chamados, setChamados] = useState<Record<number, boolean>>({})
  const hoje = hojeBrasilia().dia

  const ler = useCallback(() => { api().then((j) => j.anuncios(Boolean(conta))).then((l) => { setLista(l); setErro(null) }).catch(() => setErro('Não deu para carregar a lista. Recarregue a página.')) }, [conta])
  useEffect(() => { ler() }, [ler])

  const meu = lista?.find((a) => a.meu) ?? null
  const filtrada = useMemo(() => (lista ?? []).filter((a) => !a.meu && (dia === null || joga(a, dia)) && (!versao || a.versao === versao || a.versao === 'qualquer')), [lista, dia, versao])

  function abrirCadastro() { if (!conta) return setEntrar('Para entrar na lista, entre ou crie sua conta.'); setCadastro(true) }
  async function chamar(a: Anuncio) {
    if (!conta) return setEntrar('Para chamar alguém, entre ou crie sua conta.')
    setMsg(null)
    try { await (await api()).chamarAnuncio(a.id); setChamados((c) => ({ ...c, [a.id]: true })); setMsg(`@${a.autor.usuario} recebeu o aviso no sino.`) }
    catch (x) { setMsg((x as Error).message) }
  }
  async function sair() {
    if (!confirm('Tirar seu cadastro da lista?')) return
    try { await (await api()).apagarAnuncio(); setMsg('Você saiu da lista.'); ler() } catch (x) { setMsg((x as Error).message) }
  }

  return (
    <section id="parceiros" aria-labelledby="parceiros-titulo" className="mt-8 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="parceiros-titulo" className="text-xl font-extrabold">Procurando parceiro</h2>
          <p className="text-sm text-osso-2">Quem tem rotina para jogar. Horários de Brasília.</p>
        </div>
        {!meu && <button type="button" onClick={abrirCadastro} className="botao botao-vivo !min-h-11 text-sm">Entrar na lista</button>}
      </div>

      {meu && (
        <div className="mt-4 rounded-2xl border border-vivo/30 bg-vivo/[.04] p-3">
          <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wide text-vivo">Seu cadastro{meu.estado === 'revisao' && ' · em revisão da equipe'}</p>
          <Cartao a={meu} />
          <div className="mt-2 flex gap-2 px-1">
            <button type="button" onClick={() => setCadastro(true)} className="botao botao-fantasma !min-h-10 text-sm">Editar</button>
            <button type="button" onClick={sair} className="min-h-10 rounded-full px-3 text-sm font-semibold text-sangue hover:bg-sangue/10">Sair da lista</button>
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Filtrar por dia" className="trilho -mx-1 flex gap-1 overflow-x-auto px-1">
          {[{ id: null, nome: 'Todos' }, { id: hoje, nome: 'Hoje' }, ...DIAS.map((nome, id) => ({ id, nome }))].map((o) => {
            const on = dia === o.id
            return (
              <button key={o.nome} type="button" aria-pressed={on} onClick={() => setDia(o.id)}
                className={cx('min-h-10 shrink-0 rounded-full border px-3 text-xs font-bold', on ? 'border-vivo/60 bg-vivo/10 text-vivo' : 'border-white/10 text-osso-2 hover:border-white/25')}>
                {o.nome}
              </button>
            )
          })}
        </div>
        <label className="ml-auto flex items-center gap-2 text-xs font-semibold text-osso-2">Versão
          <select value={versao} onChange={(e) => setVersao(e.target.value as Versao | '')} className="campo !w-auto !py-2 text-sm">
            <option value="">Todas</option>
            {VERSOES.filter((v) => v.id !== 'qualquer').map((v) => <option key={v.id} value={v.id}>{v.nome}</option>)}
          </select>
        </label>
      </div>

      <p role="status" className="mt-3 text-sm text-alerta empty:hidden">{msg}</p>
      {erro && <p className="mt-3 text-sm text-sangue">{erro}</p>}
      {!lista && !erro && <p className="mt-4 text-sm text-apagado">Carregando…</p>}
      {lista && filtrada.length === 0 && (
        <p className="mt-4 rounded-xl border border-dashed border-white/10 p-6 text-center text-sm text-osso-2">
          {lista.length - (meu ? 1 : 0) === 0 ? 'Ninguém na lista ainda. Entre e seja o primeiro a ser achado.' : 'Ninguém nesse filtro. Tente outro dia.'}
        </p>
      )}
      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {filtrada.map((a) => (
          <li key={a.id} className="flex flex-col">
            <Cartao a={a} />
            <div className="mt-1.5 flex items-center gap-1 px-1">
              <button type="button" onClick={() => chamar(a)} disabled={chamados[a.id]} className="min-h-10 rounded-full bg-vivo px-4 text-xs font-bold text-noite hover:brightness-110 disabled:opacity-50">
                {chamados[a.id] ? '✓ Chamado' : 'Chamar pra jogar'}
              </button>
              <span className="flex-1" />
              <Denunciar alvo={`j:${a.id}`} />
            </div>
          </li>
        ))}
      </ul>
      {cadastro && <CadastroJogar atual={meu} fechar={() => setCadastro(false)} salvo={(m) => { setCadastro(false); setMsg(m); ler() }} />}
      {entrar && <EntrarModal fechar={() => setEntrar(null)} motivo={entrar} />}
    </section>
  )
}

function Cartao({ a }: { a: Anuncio }) {
  return (
    <article className="h-full rounded-xl border border-borda bg-chao p-3.5">
      <div className="flex items-center gap-2.5">
        <Link href={`/comunidade/u/${a.autor.usuario}`} aria-label={`Perfil de ${a.autor.usuario}`}><Avatar perfil={a.autor} tamanho={36} /></Link>
        <div className="min-w-0">
          <Link href={`/comunidade/u/${a.autor.usuario}`} className="block truncate font-bold hover:underline">{a.autor.usuario}</Link>
          <p className="text-sm font-semibold text-vivo">{textoQuando(a)}</p>
        </div>
      </div>
      <p className="mt-2.5 flex flex-wrap gap-1 text-[.72rem] font-bold text-osso-2">
        {[nomeVersao(a.versao), nomeModo(a.modo), nomeMods(a.mods)].map((t) => <span key={t} className="rounded-md bg-white/[.06] px-1.5 py-0.5">{t}</span>)}
        {a.estilo.map((e) => <span key={e} className="rounded-md bg-alerta/10 px-1.5 py-0.5 text-alerta">{nomeEstilo(e)}</span>)}
      </p>
      {a.mods === 'com_mods' && a.mods_texto && <p className="mt-2 break-words text-xs text-osso-2"><strong className="text-apagado">Mods:</strong> {a.mods_texto}</p>}
      {a.sobre && <p className="mt-2 whitespace-pre-wrap break-words text-sm text-osso-2">{a.sobre}</p>}
      {a.contato && <p className="mt-2 break-words text-xs text-osso-2"><strong className="text-apagado">Contato:</strong> <span className="font-mono">{a.contato}</span></p>}
    </article>
  )
}
