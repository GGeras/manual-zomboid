'use client'
// Aba Moderação: fila (revisão, ocultos por denúncia, denúncias abertas), números de denúncia e da equipe, suspender, papéis, palavras e log.
import { useState } from 'react'
import Link from 'next/link'
import type { AcaoModeracao } from '@/lib/comunidade/cliente-real'
import { cx, tempoRelativo } from '@/lib/util'
import { dataHora, Estado, painel, real, useDados } from './comum'
import { Barras, Bloco, num, Numero, Tabela } from './graficos'

export const COR_ESTADO: Record<string, string> = { revisao: 'text-alerta', oculto: 'text-sangue', publicado: 'text-vivo', apagado: 'text-apagado' }
const ROTULO_ACAO: Record<string, string> = {
  publicar: 'publicou', ocultar: 'ocultou', apagar: 'apagou', ignorar: 'denúncia sem razão', fixar: 'fixou', desafixar: 'desafixou', travar: 'travou',
  destravar: 'destravou', suspender: 'suspendeu', papel: 'mudou papel', advertir: 'advertiu', limpar: 'limpou conta', ajuste: 'ajuste',
}

export function AbaModeracao({ dias, admin, avisar, abrirUsuario }: { dias: number; admin: boolean; avisar: (m: string) => void; abrirUsuario: (u: string) => void }) {
  const fila = useDados(async () => (await real()).filaModeracao(), [])
  const log = useDados(async () => (await real()).logModeracao(), [])
  const palavras = useDados(async () => (await real()).palavrasBloqueadas(), [])
  const m = useDados(async () => (await painel()).painelModeracao(dias), [dias])
  const tudo = () => { fila.recarregar(); log.recarregar(); palavras.recarregar(); m.recarregar() }
  const feito = (p: Promise<unknown>) => p.then(() => { avisar('Feito.'); tudo() }).catch((x: Error) => avisar(x.message))

  function agir(alvo: string, acao: AcaoModeracao) {
    const motivo = acao === 'publicar' || acao === 'ignorar' ? '' : prompt('Motivo (fica no log):')
    if (motivo === null) return
    feito(real().then((r) => r.moderar(alvo, acao, motivo || undefined)))
  }
  function suspender(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    feito(real().then((r) => r.suspender(String(d.get('usuario')).trim(), Number(d.get('dias')), String(d.get('motivo') || '') || undefined)))
  }
  function papel(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    feito(real().then((r) => r.definirPapel(String(d.get('usuario')).trim(), d.get('papel') as 'usuario' | 'moderador' | 'admin')))
  }
  function palavra(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = e.currentTarget, termo = String(new FormData(f).get('termo')).trim().toLowerCase()
    if (!termo) return
    feito(real().then((r) => r.mudarPalavra(termo, true)).then(() => f.reset()))
  }
  const quem = (u: string | null) => (u ? <button type="button" onClick={() => abrirUsuario(u)} className="font-semibold text-osso hover:underline">@{u}</button> : <span className="text-apagado">[conta apagada]</span>)
  const d = m.dados

  return (
    <div className="grid gap-4">
      {d && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          <Numero rotulo="Denúncias no período" valor={num(d.denuncias_periodo)} sub={Object.entries(d.por_estado).map(([k, n]) => `${n} ${k}`).join(' · ') || '—'} />
          <Numero rotulo="Tempo para resolver" valor={d.resolucao_horas == null ? '—' : `${String(d.resolucao_horas).replace('.', ',')} h`} sub="média" />
          <Numero rotulo="Aberta mais antiga" valor={d.aberta_mais_antiga ? tempoRelativo(d.aberta_mais_antiga) : '—'} tom={d.aberta_mais_antiga ? 'sangue' : undefined} />
          <Numero rotulo="Em revisão" valor={num(Object.values(d.revisao).reduce((a, b) => a + b, 0))} sub={`${d.revisao.topicos} tóp · ${d.revisao.respostas} resp · ${d.revisao.comentarios_tierlist} tierlist · ${d.revisao.sugestoes} sugest. · ${d.revisao.chat ?? 0} chat`} />
          <Numero rotulo="Ocultos" valor={num(d.ocultos)} sub="podem voltar (Publicar)" />
          <Numero rotulo="Suspensos agora" valor={num(d.suspensos.length)} />
        </div>
      )}

      <Bloco titulo={`Fila${fila.dados ? ` (${fila.dados.length})` : ''}`} extra={<button type="button" onClick={tudo} className="font-semibold text-alerta hover:underline">Atualizar</button>}>
        {!fila.dados ? <Estado erro={fila.erro} carregando /> : fila.dados.length === 0 ? (
          <p className="rounded-xl border border-dashed border-white/10 p-8 text-center text-sm text-osso-2">Fila limpa. Knox County em paz (por enquanto).</p>
        ) : (
          <ul className="grid gap-3">
            {fila.dados.map((i) => (
              <li key={i.alvo} className="rounded-xl border border-borda bg-[#141416] p-4">
                <p className="flex flex-wrap items-center gap-x-2 text-xs text-apagado">
                  <span className="font-mono font-extrabold uppercase text-osso-2">{i.tipo}</span>
                  <span className={cx('font-mono font-extrabold uppercase', COR_ESTADO[i.estado])}>{i.estado}</span>
                  <span>· {quem(i.autor)}{i.suspenso && ' (suspenso)'}</span>
                  <span>· {tempoRelativo(i.criado_em)}</span>
                  <Link href={i.link} target="_blank" className="ml-auto font-semibold text-alerta hover:underline">Abrir ↗</Link>
                </p>
                <p className="mt-2 whitespace-pre-line break-words text-sm text-osso">{i.texto}</p>
                {i.denuncias.length > 0 && <p className="mt-2 text-xs text-sangue">{i.denuncias.length} denúncia(s): {[...new Set(i.denuncias)].join(' · ')}</p>}
                <div className="mt-3 flex flex-wrap gap-2">
                  {i.estado !== 'publicado' && <button type="button" onClick={() => agir(i.alvo, 'publicar')} className="botao botao-contorno !min-h-9 text-xs">Publicar</button>}
                  {i.estado === 'publicado' && i.denuncias.length > 0 && <button type="button" onClick={() => agir(i.alvo, 'ignorar')} className="botao botao-contorno !min-h-9 text-xs">Denúncia sem razão</button>}
                  {i.estado !== 'oculto' && <button type="button" onClick={() => agir(i.alvo, 'ocultar')} className="botao botao-fantasma !min-h-9 text-xs text-alerta">Ocultar</button>}
                  <button type="button" onClick={() => agir(i.alvo, 'apagar')} className="botao botao-fantasma !min-h-9 text-xs text-sangue">Apagar</button>
                  {i.alvo.startsWith('t:') && <>
                    <button type="button" onClick={() => agir(i.alvo, i.fixado ? 'desafixar' : 'fixar')} className="botao botao-fantasma !min-h-9 text-xs">{i.fixado ? 'Desafixar' : 'Fixar'}</button>
                    <button type="button" onClick={() => agir(i.alvo, i.travado ? 'destravar' : 'travar')} className="botao botao-fantasma !min-h-9 text-xs">{i.travado ? 'Destravar' : 'Travar'}</button>
                  </>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </Bloco>

      {d && (
        <>
          <div className="grid gap-4 lg:grid-cols-3">
            <Bloco titulo="Motivos das denúncias"><Barras itens={d.por_motivo} /></Bloco>
            <Bloco titulo="Contas mais denunciadas">
              <Tabela vazio="Nenhuma." cab={['Conta', { t: 'Denúncias', num: true }, { t: 'Procedentes', num: true }]}
                linhas={d.mais_denunciados.map((u) => [<span key="q">{quem(u.usuario)}{u.suspenso_ate && new Date(u.suspenso_ate) > new Date() ? <span className="ml-1 text-sangue">suspenso</span> : null}</span>, num(u.n), num(u.procedentes)])} />
            </Bloco>
            <Bloco titulo="Quem mais denuncia" extra="improcedente = denúncia sem razão">
              <Tabela vazio="Nenhuma." cab={['Conta', { t: 'Denúncias', num: true }, { t: 'Sem razão', num: true }]} linhas={d.denunciantes.map((u) => [quem(u.usuario), num(u.n), num(u.improcedentes)])} />
            </Bloco>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <Bloco titulo="Ações da equipe" extra="no período">
              <Tabela vazio="Nenhuma ação ainda." cab={['Quem', { t: 'Total', num: true }, 'O quê']}
                linhas={d.acoes_moderador.map((a) => [a.quem, num(a.total), Object.entries(a.acoes).map(([k, n]) => `${n} ${ROTULO_ACAO[k] ?? k}`).join(' · ')])} />
            </Bloco>
            <Bloco titulo="Contas novas para olhar" extra="< 3 dias: muita ação, link ou denúncia">
              <Tabela vazio="Nada estranho." cab={['Conta', { t: 'Ações', num: true }, { t: 'Com link', num: true }, { t: 'Denúncias', num: true }]}
                linhas={d.suspeitas.map((u) => [quem(u.usuario), num(u.acoes), num(u.com_link), num(u.denuncias)])} />
            </Bloco>
            <Bloco titulo="Suspensos">
              <Tabela vazio="Ninguém." cab={['Conta', 'Até', 'Motivo']} linhas={d.suspensos.map((u) => [quem(u.usuario), new Date(u.suspenso_ate).getFullYear() > 2100 ? 'para sempre' : dataHora(u.suspenso_ate), u.motivo ?? '—'])} />
            </Bloco>
          </div>
        </>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <form onSubmit={suspender} className="rounded-xl border border-borda bg-chao grid content-start gap-2.5 p-4">
          <h3 className="text-sm font-extrabold">Suspender (ou liberar)</h3>
          <input name="usuario" required placeholder="usuario" aria-label="Usuário" className="campo !py-2 font-mono text-sm" />
          <select name="dias" aria-label="Por quanto tempo" className="campo !py-2 text-sm" defaultValue="7"><option value="1">1 dia</option><option value="3">3 dias</option><option value="7">7 dias</option><option value="30">30 dias</option><option value="3650">Para sempre</option><option value="0">Liberar agora</option></select>
          <input name="motivo" placeholder="motivo (fica no log)" aria-label="Motivo" className="campo !py-2 text-sm" />
          <button className="botao botao-sangue !min-h-9 text-sm">Aplicar</button>
        </form>
        {admin ? (
          <form onSubmit={papel} className="rounded-xl border border-borda bg-chao grid content-start gap-2.5 p-4">
            <h3 className="text-sm font-extrabold">Papel (só admin)</h3>
            <input name="usuario" required placeholder="usuario" aria-label="Usuário" className="campo !py-2 font-mono text-sm" />
            <select name="papel" aria-label="Papel" className="campo !py-2 text-sm" defaultValue="moderador"><option value="moderador">Moderador</option><option value="usuario">Usuário</option><option value="admin">Admin (canal)</option></select>
            <button className="botao botao-contorno !min-h-9 text-sm">Definir</button>
            {d && <p className="text-xs text-apagado">Equipe: {d.equipe.map((e) => `@${e.usuario} (${e.papel})`).join(' · ') || '—'}</p>}
          </form>
        ) : d && (
          <div className="rounded-xl border border-borda bg-chao p-4"><h3 className="text-sm font-extrabold">Equipe</h3><p className="mt-2 text-xs text-osso-2">{d.equipe.map((e) => `@${e.usuario} (${e.papel})`).join(' · ')}</p></div>
        )}
        <div className="rounded-xl border border-borda bg-chao p-4">
          <h3 className="text-sm font-extrabold">Palavras que mandam para revisão</h3>
          <p className="mt-1 text-xs text-apagado">Post com o trecho vai para a fila em vez de publicar direto. Cuidado com trechos curtos (pegam palavras inocentes).</p>
          <form onSubmit={palavra} className="mt-2.5 flex gap-2"><input name="termo" placeholder="palavra ou trecho" aria-label="Palavra ou trecho" className="campo !py-2 text-sm" /><button className="botao botao-contorno !min-h-9 shrink-0 text-sm">Adicionar</button></form>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {(palavras.dados ?? []).map((p) => {
              const usos = d?.palavras.find((x) => x.termo === p)?.n
              return <li key={p}><button type="button" onClick={() => feito(real().then((r) => r.mudarPalavra(p, false)))} title="Tirar" className="chip border-white/15 text-xs text-osso-2 hover:border-sangue hover:text-sangue">{p}{usos ? ` · ${usos}` : ''} ×</button></li>
            })}
            {palavras.dados?.length === 0 && <li className="text-xs text-apagado">Nenhuma ainda.</li>}
          </ul>
        </div>
      </div>

      <Bloco titulo="Log da moderação" extra="últimas 50 ações">
        <Tabela vazio="Nada ainda." cab={['Quando', 'Quem', 'Ação', 'Alvo', 'Motivo']} linhas={(log.dados ?? []).map((l) => [
          tempoRelativo(l.quando), l.quem ?? '—', <span key="a" className="font-mono text-alerta">{l.acao}</span>,
          l.alvo.startsWith('u:') ? quem(l.alvo.slice(2)) : <span key="v" className="font-mono text-apagado">{l.alvo}</span>, l.motivo ?? '',
        ])} />
      </Bloco>
    </div>
  )
}
