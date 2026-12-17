'use client'
// "Bora jogar agora" na sala Jogar junto: chamar no chat para jogar na hora. O chamado vira mensagem na sala e um cartão
// no topo até a hora escolhida; quem topa clica "Tô dentro" e o autor recebe aviso no sino. Regras no banco (20261217230000_jogar_junto.sql).
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { useCallback, useEffect, useState } from 'react'
import { useConta } from '@/lib/comunidade/local'
import { MODOS, MODS, VERSOES, nomeMods, nomeModo, nomeVersao, type Chamado, type Modo, type Mods, type Versao } from '@/lib/comunidade/jogar'
import { cx } from '@/lib/util'
import { Avatar } from '../avatar'
import { Modal } from '../modal'
import { Escolha } from './jogar-pecas'

const EntrarModal = dynamic(() => import('../entrar-modal').then((m) => m.EntrarModal), { ssr: false })
const api = () => import('@/lib/comunidade/jogar')
const DURACOES = [{ min: 30, nome: '30 min' }, { min: 60, nome: '1 hora' }, { min: 120, nome: '2 horas' }, { min: 240, nome: '4 horas' }]
const hora = (iso: string) => new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

/** `aviso` = mudou algo na sala (mensagem nova com 🎮): lê os chamados de novo */
export function ChamadosAgora({ aviso }: { aviso: number }) {
  const conta = useConta()
  const [lista, setLista] = useState<Chamado[] | null>(null)
  const [form, setForm] = useState(false)
  const [entrar, setEntrar] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)

  const ler = useCallback(() => { api().then((j) => j.chamados(Boolean(conta))).then(setLista).catch(() => setLista((l) => l ?? [])) }, [conta])
  useEffect(() => { ler(); const t = setInterval(ler, 45_000); return () => clearInterval(t) }, [ler, aviso])

  async function topar(c: Chamado) {
    if (!conta) return setEntrar(true)
    setMsg(null)
    try { await (await api()).entrarChamado(c.id, !c.eu_dentro); if (!c.eu_dentro) setMsg(`@${c.autor.usuario} recebeu o aviso. Combine na conversa abaixo.`); ler() }
    catch (x) { setMsg((x as Error).message); ler() }
  }
  async function encerrar(c: Chamado) {
    try { await (await api()).fecharChamado(c.id); ler() } catch (x) { setMsg((x as Error).message) }
  }

  return (
    <section aria-labelledby="agora-titulo" className="mt-4 rounded-2xl border border-vivo/25 bg-vivo/[.04] p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 id="agora-titulo" className="text-base font-extrabold">Jogar agora</h2>
          <p className="text-xs text-osso-2">{lista?.length ? `${lista.length} ${lista.length === 1 ? 'chamado aberto' : 'chamados abertos'}` : 'Ninguém chamando agora. Seja o primeiro.'}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href="#parceiros" className="botao botao-fantasma !min-h-10 text-sm">Marcar horário</a>
          <button type="button" onClick={() => (conta ? setForm(true) : setEntrar(true))} className="botao botao-vivo !min-h-10 text-sm">🎮 Chamar pra jogar</button>
        </div>
      </div>
      {lista && lista.length > 0 && (
        <ul className="trilho -mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1" aria-label="Chamados abertos">
          {lista.map((c) => {
            const cheio = c.dentro.length >= c.vagas
            return (
              <li key={c.id} className="flex w-64 shrink-0 flex-col rounded-xl border border-borda bg-chao p-3">
                <div className="flex items-center gap-2">
                  <Link href={`/comunidade/u/${c.autor.usuario}`} aria-label={`Perfil de ${c.autor.usuario}`}><Avatar perfil={c.autor} tamanho={28} /></Link>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">{c.autor.usuario}</p>
                    <p className="text-xs text-apagado">até {hora(c.ate)}</p>
                  </div>
                </div>
                <p className="mt-2 flex flex-wrap gap-1 text-[.7rem] font-bold text-osso-2">
                  {[nomeVersao(c.versao), nomeModo(c.modo), nomeMods(c.mods)].map((t) => <span key={t} className="rounded-md bg-white/[.06] px-1.5 py-0.5">{t}</span>)}
                </p>
                <p className="mt-2 text-xs text-osso-2">
                  <strong className="text-osso">{c.dentro.length}/{c.vagas}</strong> {c.vagas === 1 ? 'vaga' : 'vagas'}{c.dentro.length > 0 && <> · {c.dentro.map((u) => `@${u}`).join(', ')}</>}
                </p>
                <div className="mt-auto pt-3">
                  {c.meu ? (
                    <button type="button" onClick={() => encerrar(c)} className="min-h-10 w-full rounded-full border border-white/10 text-xs font-bold text-osso-2 hover:border-white/25 hover:text-osso">Encerrar meu chamado</button>
                  ) : (
                    <button type="button" onClick={() => topar(c)} disabled={cheio && !c.eu_dentro} aria-pressed={c.eu_dentro}
                      className={cx('min-h-10 w-full rounded-full text-xs font-bold disabled:opacity-50', c.eu_dentro ? 'border border-vivo/50 text-vivo' : 'bg-vivo text-noite hover:brightness-110')}>
                      {c.eu_dentro ? '✓ Tô dentro (sair)' : cheio ? 'Vagas cheias' : 'Tô dentro'}
                    </button>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}
      <p role="status" className="mt-2 text-sm text-alerta empty:hidden">{msg}</p>
      {form && <FormChamado fechar={() => setForm(false)} pronto={(m) => { setForm(false); setMsg(m); ler() }} />}
      {entrar && <EntrarModal fechar={() => setEntrar(false)} motivo="Para chamar ou topar uma partida, entre ou crie sua conta." />}
    </section>
  )
}

function FormChamado({ fechar, pronto }: { fechar: () => void; pronto: (msg: string) => void }) {
  const [versao, setVersao] = useState<Versao>('b42')
  const [modo, setModo] = useState<Modo>('coop')
  const [mods, setMods] = useState<Mods>('tanto_faz')
  const [vagas, setVagas] = useState(3)
  const [minutos, setMinutos] = useState(60)
  const [texto, setTexto] = useState('')
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState<string | null>(null)

  async function enviar(e: React.FormEvent) {
    e.preventDefault(); setEnviando(true); setErro(null)
    try {
      const r = await (await api()).chamarParaJogar({ versao, modo, mods, vagas, minutos, texto: texto.trim() })
      pronto(r.estado === 'revisao' ? 'Seu chamado foi para a revisão da equipe antes de aparecer.' : 'Chamado no ar! Quem topar, você recebe aviso no sino.')
    } catch (x) { setErro((x as Error).message) } finally { setEnviando(false) }
  }

  return (
    <Modal aberto fechar={fechar} titulo="Chamar pra jogar agora" largura="max-w-lg">
      <form onSubmit={enviar} className="grid gap-4 p-5 pt-6">
        <div>
          <h2 className="text-xl font-black">🎮 Chamar pra jogar agora</h2>
          <p className="mt-1 text-sm text-osso-2">Vira uma mensagem no chat e um cartão no topo da sala. Tudo já vem marcado; mude só o que quiser.</p>
        </div>
        <Escolha rotulo="Versão" opcoes={VERSOES} valor={versao} mudar={setVersao} />
        <Escolha rotulo="Modo" opcoes={MODOS} valor={modo} mudar={setModo} />
        <Escolha rotulo="Mods" opcoes={MODS} valor={mods} mudar={setMods} />
        <div className="grid grid-cols-2 gap-3">
          <label className="grid gap-1.5 text-sm font-semibold text-osso-2">Vagas
            <select value={vagas} onChange={(e) => setVagas(Number(e.target.value))} className="campo !py-2.5">
              {Array.from({ length: 15 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} {n === 1 ? 'pessoa' : 'pessoas'}</option>)}
            </select>
          </label>
          <label className="grid gap-1.5 text-sm font-semibold text-osso-2">Fica aberto por
            <select value={minutos} onChange={(e) => setMinutos(Number(e.target.value))} className="campo !py-2.5">
              {DURACOES.map((d) => <option key={d.min} value={d.min}>{d.nome}</option>)}
            </select>
          </label>
        </div>
        <label className="grid gap-1.5 text-sm font-semibold text-osso-2">
          <span className="flex justify-between">Recado (opcional) <span className="font-mono text-xs text-apagado">{texto.length}/200</span></span>
          <textarea value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={200} rows={2} placeholder="Ex.: Começando em Riverside, voz no Discord." className="campo resize-none" />
        </label>
        {erro && <p role="alert" className="text-sm text-sangue">{erro}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={fechar} className="botao botao-fantasma !min-h-11 text-sm">Cancelar</button>
          <button disabled={enviando} className="botao botao-vivo !min-h-11 text-sm disabled:opacity-60">{enviando ? 'Chamando…' : 'Chamar agora'}</button>
        </div>
      </form>
    </Modal>
  )
}
