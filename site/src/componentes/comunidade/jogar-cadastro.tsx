'use client'
// Cadastro "Procurando parceiro", por etapas (uma pergunta por tela). Obrigatório: quando (dias da semana ou uma data) e o
// horário (de Brasília). O resto é opcional e tem "Pular". Última etapa: conferir e publicar. Regras no banco (20261217230000_jogar_junto.sql).
import { useEffect, useRef, useState } from 'react'
import {
  DIAS, ESTILOS, MAX_ESTILO, MODOS, MODS, VERSOES, hojeBrasilia, nomeEstilo, nomeMods, nomeModo, nomeVersao,
  type Anuncio, type DadosAnuncio,
} from '@/lib/comunidade/jogar'
import { cx } from '@/lib/util'
import { Modal } from '../modal'
import { Escolha, Varios } from './jogar-pecas'

const api = () => import('@/lib/comunidade/jogar')
const PERIODOS = [
  { nome: 'Manhã', ini: '08:00', fim: '12:00' }, { nome: 'Tarde', ini: '13:00', fim: '18:00' },
  { nome: 'Noite', ini: '19:00', fim: '23:00' }, { nome: 'Madrugada', ini: '23:00', fim: '03:00' },
]
const ETAPAS = ['Quando', 'Horário', 'Jogo', 'Estilo', 'Mais', 'Conferir'] as const
const VAZIO: DadosAnuncio = { quando: 'semana', dias: [], data: null, hora_ini: '', hora_fim: '', versao: 'qualquer', modo: 'qualquer', mods: 'tanto_faz', mods_texto: '', estilo: [], contato: '', sobre: '' }

/** "Sex e Sáb · 20:00–02:00" ou "qui., 19/12 · 14:00–18:00" */
export function textoQuando(a: Pick<DadosAnuncio, 'quando' | 'dias' | 'data' | 'hora_ini' | 'hora_fim'>) {
  const dia = a.quando === 'data' && a.data
    ? new Date(`${a.data}T12:00:00`).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' })
    : a.dias.length === 7 ? 'Todo dia' : [...a.dias].sort().map((d) => DIAS[d]).join(', ').replace(/, ([^,]*)$/, ' e $1')
  return `${dia} · ${a.hora_ini}–${a.hora_fim}`
}

export function CadastroJogar({ atual, fechar, salvo }: { atual: Anuncio | null; fechar: () => void; salvo: (msg: string) => void }) {
  const [d, setD] = useState<DadosAnuncio>(() => (atual ? { ...VAZIO, ...atual, contato: atual.contato ?? '' } : VAZIO))
  const [etapa, setEtapa] = useState(0)
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  const titulo = useRef<HTMLHeadingElement>(null)
  const muda = (p: Partial<DadosAnuncio>) => { setD((x) => ({ ...x, ...p })); setErro(null) }
  const hoje = hojeBrasilia().data

  // a cada etapa, o foco vai para a pergunta (leitor de tela anuncia)
  useEffect(() => { titulo.current?.focus() }, [etapa])

  function conferir(i: number): string | null {
    if (i === 0) {
      if (d.quando === 'semana' && !d.dias.length) return 'Escolha pelo menos um dia.'
      if (d.quando === 'data' && (!d.data || d.data < hoje)) return 'Escolha uma data de hoje em diante.'
    }
    if (i === 1) {
      if (!d.hora_ini || !d.hora_fim) return 'Escolha o horário de início e de fim.'
      if (d.hora_ini === d.hora_fim) return 'O início e o fim não podem ser iguais.'
    }
    return null
  }
  function avancar() {
    const e = conferir(etapa)
    if (e) return setErro(e)
    setErro(null); setEtapa((n) => Math.min(n + 1, ETAPAS.length - 1))
  }
  async function publicar() {
    const e = conferir(0) ?? conferir(1)
    if (e) { setErro(e); setEtapa(conferir(0) ? 0 : 1); return }
    setEnviando(true); setErro(null)
    try {
      const r = await (await api()).salvarAnuncio({
        quando: d.quando, dias: d.dias, data: d.quando === 'data' ? d.data : null, hora_ini: d.hora_ini, hora_fim: d.hora_fim, versao: d.versao, modo: d.modo, mods: d.mods,
        mods_texto: d.mods === 'com_mods' ? d.mods_texto.trim() : '', estilo: d.estilo, contato: d.contato.trim(), sobre: d.sobre.trim(),
      })
      salvo(r.estado === 'revisao' ? 'Salvo. Seu cadastro foi para a revisão da equipe antes de aparecer na lista.' : r.estado === 'oculto' ? 'Salvo, mas seu cadastro está escondido pela moderação.' : 'Pronto! Você está na lista de quem procura parceiro.')
    } catch (x) { setErro((x as Error).message) } finally { setEnviando(false) }
  }

  const opcional = etapa >= 2 && etapa <= 4
  return (
    <Modal aberto fechar={fechar} titulo={atual ? 'Editar meu cadastro' : 'Cadastro para jogar junto'} largura="max-w-lg">
      <form onSubmit={(e) => { e.preventDefault(); if (etapa === ETAPAS.length - 1) publicar(); else avancar() }} className="flex min-h-[26rem] flex-col p-5 pt-6">
        <div className="pr-10">
          <p className="text-xs font-semibold text-apagado">Etapa {etapa + 1} de {ETAPAS.length}{opcional && ' · opcional'}</p>
          <div className="mt-2 flex gap-1" aria-hidden>
            {ETAPAS.map((n, i) => <span key={n} className={cx('h-1.5 flex-1 rounded-full', i <= etapa ? 'bg-vivo' : 'bg-white/10')} />)}
          </div>
        </div>

        <div className="mt-5 flex-1">
          {etapa === 0 && <>
            <Pergunta r={titulo} t="Quando você quer jogar?" s="Toda semana nos mesmos dias, ou num dia só." />
            <Escolha rotulo="Frequência" opcoes={[{ id: 'semana', nome: 'Toda semana' }, { id: 'data', nome: 'Num dia específico' }]} valor={d.quando} mudar={(q) => muda({ quando: q })} />
            <div className="mt-4">
              {d.quando === 'semana'
                ? <Varios rotulo="Dias" opcoes={DIAS.map((nome, id) => ({ id, nome }))} valor={d.dias} mudar={(dias) => muda({ dias })} />
                : <label className="grid gap-1.5 text-sm font-semibold text-osso-2">Data
                    <input type="date" min={hoje} value={d.data ?? ''} onChange={(e) => muda({ data: e.target.value || null })} className="campo !py-2.5" required />
                  </label>}
            </div>
          </>}

          {etapa === 1 && <>
            <Pergunta r={titulo} t="Que horas?" s="Horário de Brasília. Pode passar da meia-noite (ex.: 22:00 até 02:00)." />
            <div role="group" aria-label="Atalhos de horário" className="flex flex-wrap gap-2">
              {PERIODOS.map((p) => {
                const on = d.hora_ini === p.ini && d.hora_fim === p.fim
                return <button key={p.nome} type="button" aria-pressed={on} onClick={() => muda({ hora_ini: p.ini, hora_fim: p.fim })}
                  className={cx('min-h-11 rounded-full border px-3.5 text-sm font-semibold sm:min-h-10', on ? 'border-vivo/60 bg-vivo/10 text-vivo' : 'border-white/10 text-osso-2 hover:border-white/25')}>
                  {p.nome} <span className="font-mono text-xs opacity-70">{p.ini}–{p.fim}</span></button>
              })}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <label className="grid gap-1.5 text-sm font-semibold text-osso-2">Começo
                <input type="time" value={d.hora_ini} onChange={(e) => muda({ hora_ini: e.target.value })} className="campo !py-2.5" required />
              </label>
              <label className="grid gap-1.5 text-sm font-semibold text-osso-2">Fim
                <input type="time" value={d.hora_fim} onChange={(e) => muda({ hora_fim: e.target.value })} className="campo !py-2.5" required />
              </label>
            </div>
          </>}

          {etapa === 2 && <>
            <Pergunta r={titulo} t="Como você joga?" s="Ajuda a achar quem combina. Se não liga, deixe “Tanto faz”." />
            <div className="grid gap-4">
              <Escolha rotulo="Versão" opcoes={VERSOES} valor={d.versao} mudar={(versao) => muda({ versao })} />
              <Escolha rotulo="Modo" opcoes={MODOS} valor={d.modo} mudar={(modo) => muda({ modo })} />
              <Escolha rotulo="Mods" opcoes={MODS} valor={d.mods} mudar={(mods) => muda({ mods })} />
              {d.mods === 'com_mods' && (
                <label className="grid gap-1.5 text-sm font-semibold text-osso-2">
                  <span className="flex justify-between">Quais mods? <span className="font-mono text-xs text-apagado">{d.mods_texto.length}/300</span></span>
                  <textarea value={d.mods_texto} onChange={(e) => muda({ mods_texto: e.target.value })} maxLength={300} rows={2} placeholder="Ex.: Brita's, Autotsar Trailers" className="campo resize-none" />
                </label>
              )}
            </div>
          </>}

          {etapa === 3 && <>
            <Pergunta r={titulo} t="Qual o seu estilo?" s={`Até ${MAX_ESTILO}. Mostra o que você curte e como gosta de jogar.`} />
            <Varios rotulo="Gostos e jeito de jogar" opcoes={ESTILOS} valor={d.estilo} mudar={(estilo) => muda({ estilo })} max={MAX_ESTILO} />
          </>}

          {etapa === 4 && <>
            <Pergunta r={titulo} t="Quer dizer mais alguma coisa?" s="Tudo opcional." />
            <div className="grid gap-4">
              <label className="grid gap-1.5 text-sm font-semibold text-osso-2">Contato (Discord ou Steam)
                <input value={d.contato} onChange={(e) => muda({ contato: e.target.value })} maxLength={60} placeholder="Ex.: sobrevivente#1234" className="campo !py-2.5" autoComplete="off" />
                <span className="text-xs font-normal text-apagado">Só quem tem conta vê. Nada de telefone ou endereço.</span>
              </label>
              <label className="grid gap-1.5 text-sm font-semibold text-osso-2">
                <span className="flex justify-between">Sobre você <span className="font-mono text-xs text-apagado">{d.sobre.length}/300</span></span>
                <textarea value={d.sobre} onChange={(e) => muda({ sobre: e.target.value })} maxLength={300} rows={3} placeholder="Ex.: Jogo há 2 anos, curto base em Rosewood e sobreviver o máximo possível." className="campo resize-none" />
              </label>
            </div>
          </>}

          {etapa === 5 && <>
            <Pergunta r={titulo} t="Confira e publique" s="Você aparece na lista de quem procura parceiro. Dá para editar ou sair a qualquer hora." />
            <dl className="grid gap-2 text-sm">
              <Linha nome="Quando" ir={() => setEtapa(0)}>{textoQuando(d)} <span className="text-apagado">(Brasília)</span></Linha>
              <Linha nome="Jogo" ir={() => setEtapa(2)}>{[nomeVersao(d.versao), nomeModo(d.modo), nomeMods(d.mods)].join(' · ')}{d.mods === 'com_mods' && d.mods_texto.trim() && <> — {d.mods_texto.trim()}</>}</Linha>
              <Linha nome="Estilo" ir={() => setEtapa(3)}>{d.estilo.length ? d.estilo.map(nomeEstilo).join(', ') : <span className="text-apagado">nenhum</span>}</Linha>
              <Linha nome="Contato" ir={() => setEtapa(4)}>{d.contato.trim() || <span className="text-apagado">nenhum</span>}</Linha>
              <Linha nome="Sobre" ir={() => setEtapa(4)}>{d.sobre.trim() || <span className="text-apagado">nada</span>}</Linha>
            </dl>
            <p className="mt-3 text-xs text-apagado">{d.quando === 'semana' ? 'Fica na lista por 30 dias (salvar de novo renova).' : 'Sai da lista depois do dia marcado.'}</p>
          </>}
        </div>

        {erro && <p role="alert" className="mt-3 text-sm text-sangue">{erro}</p>}
        <div className="mt-5 flex items-center gap-2">
          {etapa > 0 && <button type="button" onClick={() => { setErro(null); setEtapa((n) => n - 1) }} className="botao botao-fantasma !min-h-11 text-sm">← Voltar</button>}
          <span className="flex-1" />
          {opcional && <button type="button" onClick={() => setEtapa((n) => n + 1)} className="min-h-11 rounded-full px-3 text-sm font-semibold text-apagado hover:text-osso">Pular</button>}
          {etapa < ETAPAS.length - 1
            ? <button className="botao botao-vivo !min-h-11 text-sm">Continuar →</button>
            : <button disabled={enviando} className="botao botao-vivo !min-h-11 text-sm disabled:opacity-60">{enviando ? 'Publicando…' : atual ? 'Salvar' : 'Publicar'}</button>}
        </div>
      </form>
    </Modal>
  )
}

function Pergunta({ r, t, s }: { r: React.RefObject<HTMLHeadingElement | null>; t: string; s: string }) {
  return (
    <div className="mb-4">
      <h2 ref={r} tabIndex={-1} className="text-xl font-black tracking-tight outline-none">{t}</h2>
      <p className="mt-1 text-sm text-osso-2">{s}</p>
    </div>
  )
}

function Linha({ nome, ir, children }: { nome: string; ir: () => void; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-borda bg-chao px-3 py-2.5">
      <dt className="w-16 shrink-0 font-semibold text-apagado">{nome}</dt>
      <dd className="min-w-0 flex-1 break-words text-osso">{children}</dd>
      <button type="button" onClick={ir} className="shrink-0 text-xs font-semibold text-osso-2 underline-offset-2 hover:underline" aria-label={`Editar ${nome.toLowerCase()}`}>Editar</button>
    </div>
  )
}
