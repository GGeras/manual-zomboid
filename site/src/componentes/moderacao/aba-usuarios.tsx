'use client'
// Abas Usuários (lista + ficha com notas, advertência, suspensão e limpeza) e Conteúdo (tudo, qualquer estado, com ação em lote).
import { useEffect, useState } from 'react'
import Link from 'next/link'
import type { AcaoModeracao } from '@/lib/comunidade/cliente-real'
import { cx, tempoRelativo } from '@/lib/util'
import { COR_ESTADO } from './aba-moderacao'
import { dataHora, Estado, painel, real, useDados } from './comum'
import { Bloco, num, Numero, Tabela } from './graficos'
import { Tags } from '@/componentes/comunidade/perfil-social'

const ORDENS = { recentes: 'Mais novas', ativos: 'Mais ativas', ultima: 'Última atividade', denunciados: 'Mais denunciadas', brabos: 'Mais Brabos' } as const

export function AbaUsuarios({ avisar, aberto, abrir }: { avisar: (m: string) => void; aberto: string | null; abrir: (u: string | null) => void }) {
  const [busca, setBusca] = useState('')
  const [q, setQ] = useState('')
  const [ordem, setOrdem] = useState<keyof typeof ORDENS>('recentes')
  const [pagina, setPagina] = useState(0)
  const lista = useDados(async () => (await painel()).usuariosAdmin(q, ordem, 50, pagina * 50), [q, ordem, pagina])
  useEffect(() => { const t = setTimeout(() => { setQ(busca.trim()); setPagina(0) }, 350); return () => clearTimeout(t) }, [busca])

  if (aberto) return <Ficha usuario={aberto} voltar={() => { abrir(null); lista.recarregar() }} avisar={avisar} abrirOutro={(u) => abrir(u)} />
  const total = lista.dados?.total ?? 0
  return (
    <Bloco titulo={`Contas${lista.dados ? ` (${num(total)})` : ''}`}>
      <div className="flex flex-wrap gap-2">
        <input value={busca} onChange={(e) => setBusca(e.target.value)} type="search" placeholder="Buscar por usuário ou nome" aria-label="Buscar conta" className="campo !py-2 min-w-0 flex-1 text-sm" />
        <select value={ordem} onChange={(e) => { setOrdem(e.target.value as keyof typeof ORDENS); setPagina(0) }} aria-label="Ordem" className="campo !w-auto !py-2 text-sm">
          {Object.entries(ORDENS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
      </div>
      <div className="mt-3">
        {!lista.dados ? <Estado erro={lista.erro} carregando /> : (
          <Tabela vazio="Nenhuma conta." cab={['Conta', 'Papel', 'Criada', 'Última atividade', { t: 'Tópicos', num: true }, { t: 'Respostas', num: true }, { t: 'Chat', num: true }, { t: 'Votos', num: true }, { t: 'Brabos', num: true }, { t: 'Denunciada', num: true }, { t: 'Notas', num: true }]}
            linhas={lista.dados.itens.map((u) => [
              u.usuario ? <button key="u" type="button" onClick={() => abrir(u.usuario)} className="font-semibold text-osso hover:underline">@{u.usuario}</button> : <span className="text-apagado">(sem nome)</span>,
              <span key="p" className={cx(u.papel !== 'usuario' && 'text-vivo')}>{u.papel}{u.suspenso_ate && new Date(u.suspenso_ate) > new Date() ? <span className="ml-1 text-sangue">suspensa</span> : null}</span>,
              tempoRelativo(u.criado_em), u.ultima ? tempoRelativo(u.ultima) : u.ultimo_login ? `login ${tempoRelativo(u.ultimo_login)}` : '—',
              num(u.topicos), num(u.respostas), num(u.chat ?? 0), num(u.votos), num(u.brabos),
              <span key="d" className={cx(u.denunciado > 0 && 'text-sangue')}>{num(u.denunciado)}</span>, num(u.notas),
            ])} />
        )}
      </div>
      {total > 50 && (
        <div className="mt-3 flex items-center gap-3 text-xs">
          <button type="button" disabled={pagina === 0} onClick={() => setPagina(pagina - 1)} className="botao botao-fantasma !min-h-8 text-xs">← Anterior</button>
          <span className="text-apagado">{pagina * 50 + 1}–{Math.min(total, (pagina + 1) * 50)} de {num(total)}</span>
          <button type="button" disabled={(pagina + 1) * 50 >= total} onClick={() => setPagina(pagina + 1)} className="botao botao-fantasma !min-h-8 text-xs">Próxima →</button>
        </div>
      )}
    </Bloco>
  )
}

function Ficha({ usuario, voltar, avisar, abrirOutro }: { usuario: string; voltar: () => void; avisar: (m: string) => void; abrirOutro: (u: string) => void }) {
  const f = useDados(async () => (await painel()).usuarioDetalhe(usuario), [usuario])
  const [nota, setNota] = useState('')
  const [adv, setAdv] = useState('')
  const feito = (p: Promise<unknown>, ok = 'Feito.') => p.then(() => { avisar(ok); f.recarregar() }).catch((x: Error) => avisar(x.message))
  if (!f.dados) return <><button type="button" onClick={voltar} className="text-sm font-semibold text-alerta hover:underline">← Contas</button><Estado erro={f.erro} carregando /></>
  const u = f.dados, n = u.numeros
  const suspensa = u.suspenso_ate && new Date(u.suspenso_ate) > new Date()
  function suspender(dias: number) {
    const motivo = dias === 0 ? '' : prompt('Motivo (fica no log):')
    if (motivo === null) return
    feito(real().then((r) => r.suspender(usuario, dias, motivo || undefined)))
  }
  function limpar(acao: 'ocultar' | 'apagar') {
    const motivo = prompt(`${acao === 'ocultar' ? 'Ocultar' : 'Apagar'} TUDO o que @${usuario} escreveu. Motivo (fica no log):`)
    if (motivo === null) return
    painel().then((p) => p.limparUsuario(usuario, acao, motivo || undefined)).then((k) => { avisar(`${k} post(s) ${acao === 'ocultar' ? 'ocultados' : 'apagados'}.`); f.recarregar() }).catch((x: Error) => avisar(x.message))
  }
  const agir = (alvo: string, acao: AcaoModeracao) => feito(real().then((r) => r.moderar(alvo, acao)))

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={voltar} className="text-sm font-semibold text-alerta hover:underline">← Contas</button>
        <h2 className="text-xl font-extrabold">@{u.usuario}</h2>
        <span className={cx('chip text-xs', u.papel !== 'usuario' ? 'border-vivo/50 text-vivo' : 'border-white/15 text-osso-2')}>{u.papel}</span>
        {suspensa && <span className="chip border-sangue/50 text-xs text-sangue">suspensa até {new Date(u.suspenso_ate!).getFullYear() > 2100 ? 'sempre' : dataHora(u.suspenso_ate)}</span>}
        <Link href={`/comunidade/u/${u.usuario}`} target="_blank" className="ml-auto text-sm font-semibold text-alerta hover:underline">Perfil público ↗</Link>
      </div>
      <p className="text-xs text-apagado">Conta criada {dataHora(u.criado_em)} · entra por {u.login} · último login {u.ultimo_login ? tempoRelativo(u.ultimo_login) : '—'}{u.nome && u.nome !== u.usuario ? ` · nome: ${u.nome}` : ''}</p>
      {u.bio && <p className="rounded-lg bg-white/[.03] p-3 text-sm text-osso-2">{u.bio}</p>}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
        <Numero rotulo="Tópicos" valor={num(n.topicos)} /><Numero rotulo="Respostas" valor={num(n.respostas)} /><Numero rotulo="Coment. tierlist" valor={num(n.coment_tier)} />
        <Numero rotulo="Brabos dados" valor={num(n.brabos_dados)} /><Numero rotulo="Votos tierlist" valor={num(n.votos_tier)} />
        <Numero rotulo="Brabos recebidos" valor={num(n.brabos_recebidos)} /><Numero rotulo="Denúncias feitas" valor={num(n.denuncias_feitas)} /><Numero rotulo="Mensagens no chat" valor={num(n.chat ?? 0)} />
      </div>

      {u.papel === 'usuario' && (
        <div className="grid gap-4 lg:grid-cols-3">
          <Bloco titulo="Advertir" extra="chega no sino da pessoa">
            <form onSubmit={(e) => { e.preventDefault(); feito(painel().then((p) => p.advertir(usuario, adv)).then(() => setAdv('')), 'Advertência enviada.') }} className="grid gap-2">
              <textarea value={adv} onChange={(e) => setAdv(e.target.value)} rows={3} maxLength={500} required minLength={3} aria-label="Texto da advertência" placeholder="Ex.: Sem ofensas, por favor. Próxima vez a conta fica suspensa." className="campo text-sm" />
              <button className="botao botao-contorno !min-h-9 text-sm">Enviar aviso</button>
            </form>
          </Bloco>
          <Bloco titulo="Suspender">
            <div className="flex flex-wrap gap-2">
              {[[1, '1 dia'], [3, '3 dias'], [7, '7 dias'], [30, '30 dias'], [3650, 'Para sempre']].map(([d, t]) => <button key={d} type="button" onClick={() => suspender(d as number)} className="botao botao-fantasma !min-h-9 text-xs text-sangue">{t}</button>)}
              {suspensa && <button type="button" onClick={() => suspender(0)} className="botao botao-contorno !min-h-9 text-xs">Liberar agora</button>}
            </div>
          </Bloco>
          <Bloco titulo="Limpar a conta" extra="spam ou ataque">
            <p className="text-xs text-apagado">Esconde ou apaga de uma vez tudo o que a conta escreveu (tópicos, respostas, comentários de tierlist e chat).</p>
            <div className="mt-2 flex gap-2">
              <button type="button" onClick={() => limpar('ocultar')} className="botao botao-fantasma !min-h-9 text-xs text-alerta">Ocultar tudo</button>
              <button type="button" onClick={() => limpar('apagar')} className="botao botao-fantasma !min-h-9 text-xs text-sangue">Apagar tudo</button>
            </div>
          </Bloco>
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <Bloco titulo={`Notas da equipe (${u.notas.length})`} extra="só a equipe vê">
          <form onSubmit={(e) => { e.preventDefault(); if (nota.trim()) feito(painel().then((p) => p.anotar(usuario, nota)).then(() => setNota('')), 'Nota salva.') }} className="flex gap-2">
            <input value={nota} onChange={(e) => setNota(e.target.value)} maxLength={1000} aria-label="Nova nota" placeholder="Ex.: já avisado no Discord em 15/12" className="campo !py-2 text-sm" />
            <button className="botao botao-contorno !min-h-9 shrink-0 text-sm">Anotar</button>
          </form>
          <ul className="mt-3 grid gap-2">
            {u.notas.map((x, k) => <li key={k} className="rounded-lg bg-white/[.03] p-2.5 text-sm"><p className="whitespace-pre-line text-osso">{x.texto}</p><p className="mt-1 text-xs text-apagado">@{x.autor ?? '—'} · {tempoRelativo(x.criado_em)}</p></li>)}
          </ul>
        </Bloco>
        <Bloco titulo="Histórico na moderação">
          <Tabela vazio="Nada." cab={['Quando', 'Quem', 'Ação', 'Motivo']} linhas={u.historico.map((h) => [tempoRelativo(h.quando), h.quem ?? '—', <span key="a" className="font-mono text-alerta">{h.acao}</span>, h.motivo ?? ''])} />
          {u.denuncias.length > 0 && <>
            <h4 className="mt-4 text-xs font-extrabold text-osso-2">Denúncias recebidas ({u.denuncias.length})</h4>
            <Tabela cab={['Quando', 'Motivo', 'Estado', 'Por']} linhas={u.denuncias.map((x) => [tempoRelativo(x.criado_em), x.motivo, x.estado, x.por ? `@${x.por}` : '—'])} />
          </>}
        </Bloco>
      </div>

      <AvaliacoesFicha usuario={usuario} avisar={avisar} abrir={abrirOutro} />

      <Bloco titulo={`O que escreveu (${u.conteudo.length})`} extra="todos os estados">
        <ListaConteudo itens={u.conteudo.map((c) => ({ ...c, autor: u.usuario, titulo: null, denuncias: 0 }))} agir={agir} />
      </Bloco>
    </div>
  )
}

type ItemC = { alvo: string; tipo: string; titulo: string | null; texto: string; estado: string; votos: number; criado_em: string; link: string; autor: string | null; denuncias: number; fixado?: boolean | null; travado?: boolean | null }
function ListaConteudo({ itens, agir, marcados, marcar }: { itens: ItemC[]; agir: (alvo: string, a: AcaoModeracao) => void; marcados?: Set<string>; marcar?: (alvo: string) => void }) {
  if (!itens.length) return <p className="py-4 text-center text-xs text-apagado">Nada.</p>
  return (
    <ul className="grid gap-2">
      {itens.map((c) => (
        <li key={c.alvo} className="rounded-lg border border-white/[.05] bg-[#141416] p-3">
          <p className="flex flex-wrap items-center gap-x-2 text-xs text-apagado">
            {marcar && <input type="checkbox" checked={marcados?.has(c.alvo) ?? false} onChange={() => marcar(c.alvo)} aria-label="Marcar" className="size-4 accent-[#8fe04a]" />}
            <span className="font-mono font-extrabold uppercase text-osso-2">{c.tipo}</span>
            <span className={cx('font-mono font-extrabold uppercase', COR_ESTADO[c.estado])}>{c.estado}</span>
            {c.autor && <span>· @{c.autor}</span>}<span>· {tempoRelativo(c.criado_em)}</span><span>· {num(c.votos)} 👊</span>
            {c.denuncias > 0 && <span className="text-sangue">· {c.denuncias} denúncia(s)</span>}
            {c.fixado && <span className="text-vivo">· fixado</span>}{c.travado && <span className="text-alerta">· travado</span>}
            <Link href={c.link} target="_blank" className="ml-auto font-semibold text-alerta hover:underline">Abrir ↗</Link>
          </p>
          {c.titulo && <p className="mt-1.5 text-xs text-apagado">em: {c.titulo}</p>}
          <p className="mt-1 line-clamp-4 whitespace-pre-line break-words text-sm text-osso">{c.texto}</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {c.estado !== 'publicado' && <button type="button" onClick={() => agir(c.alvo, 'publicar')} className="botao botao-contorno !min-h-8 text-xs">Publicar</button>}
            {c.estado !== 'oculto' && <button type="button" onClick={() => agir(c.alvo, 'ocultar')} className="botao botao-fantasma !min-h-8 text-xs text-alerta">Ocultar</button>}
            {c.estado !== 'apagado' && <button type="button" onClick={() => agir(c.alvo, 'apagar')} className="botao botao-fantasma !min-h-8 text-xs text-sangue">Apagar</button>}
            {c.alvo.startsWith('t:') && c.fixado != null && <>
              <button type="button" onClick={() => agir(c.alvo, c.fixado ? 'desafixar' : 'fixar')} className="botao botao-fantasma !min-h-8 text-xs">{c.fixado ? 'Desafixar' : 'Fixar'}</button>
              <button type="button" onClick={() => agir(c.alvo, c.travado ? 'destravar' : 'travar')} className="botao botao-fantasma !min-h-8 text-xs">{c.travado ? 'Destravar' : 'Travar'}</button>
            </>}
          </div>
        </li>
      ))}
    </ul>
  )
}

const TIPOS = { todos: 'Tudo', t: 'Tópicos', c: 'Respostas', tc: 'Comentários em tierlist', m: 'Chat' } as const
const ESTADOS = { todos: 'Qualquer estado', publicado: 'Publicado', revisao: 'Em revisão', oculto: 'Oculto', apagado: 'Apagado' } as const

export function AbaConteudo({ avisar }: { avisar: (m: string) => void }) {
  const [tipo, setTipo] = useState<keyof typeof TIPOS>('todos')
  const [estado, setEstado] = useState<keyof typeof ESTADOS>('todos')
  const [busca, setBusca] = useState('')
  const [q, setQ] = useState('')
  const [marcados, setMarcados] = useState<Set<string>>(new Set())
  const lista = useDados(async () => (await painel()).conteudoAdmin(tipo, estado, q, 100), [tipo, estado, q])
  useEffect(() => { const t = setTimeout(() => setQ(busca.trim()), 350); return () => clearTimeout(t) }, [busca])

  function agir(alvo: string, acao: AcaoModeracao) {
    const motivo = acao === 'publicar' ? '' : prompt('Motivo (fica no log):')
    if (motivo === null) return
    real().then((r) => r.moderar(alvo, acao, motivo || undefined)).then(() => { avisar('Feito.'); lista.recarregar() }).catch((x: Error) => avisar(x.message))
  }
  async function lote(acao: 'publicar' | 'ocultar' | 'apagar') {
    const motivo = acao === 'publicar' ? '' : prompt(`Motivo para ${acao} ${marcados.size} item(ns):`)
    if (motivo === null) return
    const r = await real()
    let ok = 0
    for (const a of marcados) { try { await r.moderar(a, acao, motivo || undefined); ok++ } catch {} }
    avisar(`${ok} de ${marcados.size} feito(s).`); setMarcados(new Set()); lista.recarregar()
  }
  const marcar = (a: string) => setMarcados((m) => { const n = new Set(m); if (n.has(a)) n.delete(a); else n.add(a); return n })

  return (
    <Bloco titulo={`Todo o conteúdo${lista.dados ? ` (${lista.dados.length}${lista.dados.length === 100 ? '+' : ''})` : ''}`} extra="mais novos primeiro">
      <div className="flex flex-wrap gap-2">
        <input value={busca} onChange={(e) => setBusca(e.target.value)} type="search" placeholder="Buscar no texto, título ou autor (sem acento vale)" aria-label="Buscar conteúdo" className="campo !py-2 min-w-0 flex-1 text-sm" />
        <select value={tipo} onChange={(e) => setTipo(e.target.value as keyof typeof TIPOS)} aria-label="Tipo" className="campo !w-auto !py-2 text-sm">{Object.entries(TIPOS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
        <select value={estado} onChange={(e) => setEstado(e.target.value as keyof typeof ESTADOS)} aria-label="Estado" className="campo !w-auto !py-2 text-sm">{Object.entries(ESTADOS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
      </div>
      {marcados.size > 0 && (
        <div className="sticky top-16 z-10 mt-3 flex flex-wrap items-center gap-2 rounded-lg border border-borda bg-[#141416] p-2 text-xs">
          <span className="font-semibold">{marcados.size} marcado(s)</span>
          <button type="button" onClick={() => lote('publicar')} className="botao botao-contorno !min-h-8 text-xs">Publicar</button>
          <button type="button" onClick={() => lote('ocultar')} className="botao botao-fantasma !min-h-8 text-xs text-alerta">Ocultar</button>
          <button type="button" onClick={() => lote('apagar')} className="botao botao-fantasma !min-h-8 text-xs text-sangue">Apagar</button>
          <button type="button" onClick={() => setMarcados(new Set())} className="ml-auto text-apagado hover:text-osso">Desmarcar</button>
        </div>
      )}
      <div className="mt-3">
        {!lista.dados ? <Estado erro={lista.erro} carregando /> : <ListaConteudo itens={lista.dados.map((c) => ({ ...c }))} agir={agir} marcados={marcados} marcar={marcar} />}
      </div>
    </Bloco>
  )
}

/** avaliações recebidas e feitas; a equipe apaga avaliação abusiva (vingança, combinada, conta falsa) */
function AvaliacoesFicha({ usuario, avisar, abrir }: { usuario: string; avisar: (m: string) => void; abrir: (u: string) => void }) {
  const a = useDados(async () => (await painel()).avaliacoesAdmin(usuario), [usuario])
  if (!a.dados) return <Estado erro={a.erro} carregando />
  const { resumo, recebidas, feitas } = a.dados
  function apagar(de: string, para: string) {
    const motivo = prompt(`Apagar a avaliação de @${de} para @${para}. Motivo (fica no log):`)
    if (motivo === null) return
    painel().then((p) => p.apagarAvaliacao(de, para, motivo || undefined)).then(() => { avisar('Avaliação apagada.'); a.recarregar() }).catch((x: Error) => avisar(x.message))
  }
  const linha = (x: { usuario: string; nota: number; marcas: string[]; em: string; conta_criada?: string }, de: string, para: string) => [
    <button key="u" type="button" onClick={() => abrir(x.usuario)} className="font-semibold text-osso hover:underline">@{x.usuario}</button>,
    <span key="n" className="text-alerta">{'★'.repeat(x.nota)}</span>,
    <span key="m" className={cx(x.marcas.includes('negativo') && 'text-sangue')}>{x.marcas.join(', ') || '—'}</span>,
    <span key="e" title={x.conta_criada ? `conta criada ${dataHora(x.conta_criada)}` : undefined}>{tempoRelativo(x.em)}</span>,
    <button key="a" type="button" onClick={() => apagar(de, para)} className="text-xs font-semibold text-sangue hover:underline">Apagar</button>,
  ]
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Bloco titulo={`Avaliações recebidas (${recebidas.length})`} extra={resumo.media != null ? `média ${String(resumo.media).replace('.', ',')}` : undefined}>
        <Tags tags={resumo.tags} />
        <div className="mt-2"><Tabela vazio="Ninguém avaliou." cab={['De', 'Nota', 'Marcas', 'Quando', '']} linhas={recebidas.map((x) => linha(x, x.usuario, usuario))} /></div>
      </Bloco>
      <Bloco titulo={`Avaliações feitas (${feitas.length})`} extra="avaliou quem">
        <Tabela vazio="Não avaliou ninguém." cab={['Para', 'Nota', 'Marcas', 'Quando', '']} linhas={feitas.map((x) => linha(x, usuario, x.usuario))} />
      </Bloco>
    </div>
  )
}
