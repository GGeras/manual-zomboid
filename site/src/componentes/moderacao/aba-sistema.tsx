'use client'
// Abas Sistema (banco, arquivos, tarefas agendadas, logins, erros do site) e Ajustes (só admin: pausar, cadastro, aviso, webhook do Discord).
import { useState } from 'react'
import { cx, tempoRelativo } from '@/lib/util'
import { Estado, painel, useDados } from './comum'
import { Bloco, bytes, num, Numero, Tabela } from './graficos'
import type { ChaveAjuste } from '@/lib/comunidade/painel'

const JOBS: Record<string, string> = { 'videos-do-canal': 'Shorts novos viram tópico', 'discord-em-alta': 'Em alta no Discord (22 h)', 'limpar-acessos': 'Apaga visitas com mais de 400 dias', 'limpar-chat-remocoes': 'Limpa avisos de mensagens tiradas do chat' }
const LIMITE_BANCO = 500 * 1024 ** 2 // plano grátis do Supabase
const LIMITE_ARQUIVOS = 1024 ** 3

export function AbaSistema() {
  const { dados: s, erro, recarregar } = useDados(async () => (await painel()).painelSistema(), [])
  if (!s) return <Estado erro={erro} carregando />
  const usoBanco = Math.round((100 * s.banco_bytes) / LIMITE_BANCO), usoArq = Math.round((100 * s.arquivos.bytes) / LIMITE_ARQUIVOS)
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Numero rotulo="Banco" valor={bytes(s.banco_bytes)} sub={`${usoBanco}% de 500 MB (grátis)`} tom={usoBanco > 80 ? 'sangue' : usoBanco > 60 ? 'alerta' : undefined} />
        <Numero rotulo="Imagens" valor={bytes(s.arquivos.bytes)} sub={`${num(s.arquivos.n)} arquivos · ${usoArq}% de 1 GB`} tom={usoArq > 80 ? 'sangue' : undefined} />
        <Numero rotulo="Contas por senha" valor={num(s.logins.senha)} sub={`outras formas: ${num(s.logins.outros)}`} />
        <Numero rotulo="Entraram 24 h" valor={num(s.logins.entraram_24h)} sub={`7 dias: ${num(s.logins.entraram_7d)}`} />
        <Numero rotulo="Último Short" valor={s.ultimo_video ? tempoRelativo(s.ultimo_video) : '—'} sub="virou tópico" />
        <Numero rotulo="Erros no site (7 d)" valor={num(s.erros.reduce((a, e) => a + e.n, 0))} tom={s.erros.length ? 'alerta' : undefined} sub="JS no navegador" />
      </div>
      <Bloco titulo="Tarefas automáticas" extra={<button type="button" onClick={recarregar} className="font-semibold text-alerta hover:underline">Atualizar</button>}>
        <Tabela cab={['Tarefa', 'Quando (UTC)', 'Última vez', 'Resultado', { t: 'Falhas 7 d', num: true }]} linhas={s.jobs.map((j) => [
          <span key="n"><span className="font-semibold">{JOBS[j.nome] ?? j.nome}</span> <span className="font-mono text-apagado">{j.nome}</span>{!j.ativo && <span className="ml-1 text-alerta">(desligada)</span>}</span>,
          <span key="q" className="font-mono">{j.quando}</span>, j.ultima ? tempoRelativo(j.ultima.inicio) : 'nunca rodou',
          j.ultima ? <span key="r" className={cx(j.ultima.status === 'succeeded' ? 'text-vivo' : 'text-sangue')} title={j.ultima.msg}>{j.ultima.status === 'succeeded' ? 'ok' : j.ultima.status} · {j.ultima.segundos}s</span> : '—',
          <span key="f" className={cx(j.falhas_7d > 0 && 'text-sangue')}>{num(j.falhas_7d)}</span>,
        ])} />
      </Bloco>
      <div className="grid gap-4 lg:grid-cols-2">
        <Bloco titulo="Erros de JavaScript no site" extra="últimos 7 dias">
          <Tabela vazio="Nenhum erro. 🎉" cab={['Erro', 'Página', { t: 'Vezes', num: true }, 'Último']} linhas={s.erros.map((e) => [<span key="m" className="break-all font-mono">{e.msg}</span>, e.caminho ?? '—', num(e.n), tempoRelativo(e.ultimo)])} />
        </Bloco>
        <Bloco titulo="Tabelas do banco">
          <div className="max-h-80 overflow-y-auto">
            <Tabela cab={['Tabela', { t: 'Linhas', num: true }, { t: 'Tamanho', num: true }]} linhas={s.tabelas.map((t) => [<span key="t" className="font-mono">{t.nome}</span>, num(t.linhas), bytes(t.bytes)])} />
          </div>
        </Bloco>
      </div>
    </div>
  )
}

export function AbaAjustes({ admin, avisar }: { admin: boolean; avisar: (m: string) => void }) {
  const { dados: s, erro, recarregar } = useDados(async () => (await painel()).painelSistema(), [])
  const [aviso, setAviso] = useState<string | null>(null)
  const [hook, setHook] = useState('')
  if (!s) return <Estado erro={erro} carregando />
  const a = s.ajustes
  const salvar = (chave: ChaveAjuste, valor: string, ok: string) =>
    painel().then((p) => p.definirAjuste(chave, valor)).then(() => { avisar(ok); recarregar() }).catch((x: Error) => avisar(x.message))
  const texto = aviso ?? a.aviso ?? ''
  return (
    <div className="grid gap-4">
      {!admin && <p className="rounded-lg border border-alerta/30 bg-alerta/[.06] p-3 text-sm text-alerta">Só admin muda os ajustes. Você vê como estão.</p>}
      <div className="grid gap-4 lg:grid-cols-2">
        <Chave titulo="Pausar a Comunidade" ligado={a.pausada} admin={admin}
          texto="Pausada: todo mundo lê, mas só a equipe posta, responde e vota. Use em ataque de spam ou crise. Aparece uma faixa no topo da Comunidade."
          mudar={(v) => { if (!v || confirm('Pausar a Comunidade agora? Ninguém de fora da equipe vai conseguir postar.')) salvar('comunidade_pausada', v ? 'sim' : '', v ? 'Comunidade pausada.' : 'Comunidade liberada.') }} />
        <Chave titulo="Fechar o cadastro" ligado={a.cadastro_fechado} admin={admin}
          texto="Fechado: ninguém cria conta nova (o banco recusa). Quem já tem conta continua entrando. Use em onda de contas falsas."
          mudar={(v) => salvar('cadastro_fechado', v ? 'sim' : '', v ? 'Cadastro fechado.' : 'Cadastro aberto.')} />
        <Chave titulo="Fechar o chat" ligado={a.chat_fechado} admin={admin}
          texto="Fechado: todo mundo lê o chat, mas só a equipe manda mensagem. Use em flood, briga ou ataque de spam."
          mudar={(v) => salvar('chat_fechado', v ? 'sim' : '', v ? 'Chat fechado.' : 'Chat aberto.')} />
        <div className="rounded-xl border border-borda bg-chao p-4">
          <h3 className="text-sm font-extrabold">Intervalo entre mensagens no chat</h3>
          <p className="mt-2 text-xs text-osso-2">Segundos que cada pessoa espera entre uma mensagem e outra (a equipe não espera). Aumente em flood; 0 tira a espera.</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[0, 3, 10, 30, 60].map((n) => (
              <button key={n} type="button" disabled={!admin} onClick={() => salvar('chat_intervalo', String(n), `Intervalo do chat: ${n} s.`)}
                className={cx('rounded-full border px-3 py-1 font-mono text-xs font-bold disabled:opacity-50', a.chat_intervalo === n ? 'border-vivo bg-vivo/10 text-vivo' : 'border-borda text-apagado hover:text-osso')}>{n} s</button>
            ))}
          </div>
        </div>
      </div>
      <Bloco titulo="Aviso no topo da Comunidade" extra={`${texto.length}/280`}>
        <form onSubmit={(e) => { e.preventDefault(); salvar('aviso_comunidade', texto.trim(), texto.trim() ? 'Aviso publicado.' : 'Aviso removido.').then(() => setAviso(null)) }} className="grid gap-2">
          <textarea value={texto} onChange={(e) => setAviso(e.target.value)} disabled={!admin} maxLength={280} rows={2} aria-label="Texto do aviso" placeholder="Ex.: Evento de construção no sábado, 20 h! Poste sua base com a categoria Bases." className="campo text-sm" />
          <div className="flex gap-2">
            <button disabled={!admin} className="botao botao-contorno !min-h-9 text-sm">Publicar aviso</button>
            {a.aviso && <button type="button" disabled={!admin} onClick={() => { setAviso(''); salvar('aviso_comunidade', '', 'Aviso removido.') }} className="botao botao-fantasma !min-h-9 text-sm text-sangue">Tirar aviso</button>}
          </div>
        </form>
      </Bloco>
      <Bloco titulo="Webhook do Discord (Em alta, todo dia às 22 h)" extra={a.webhook_discord ? <span className="text-vivo">configurado</span> : <span className="text-alerta">não configurado</span>}>
        <p className="text-xs text-apagado">No Discord: Configurações do canal › Integrações › Webhooks › Novo webhook › Copiar URL. O link fica só no banco e nunca volta para a tela.</p>
        <form onSubmit={(e) => { e.preventDefault(); salvar('discord_webhook', hook.trim(), 'Webhook salvo.').then(() => setHook('')) }} className="mt-2 flex flex-wrap gap-2">
          <input value={hook} onChange={(e) => setHook(e.target.value)} disabled={!admin} type="url" required autoComplete="off" spellCheck={false} aria-label="URL do webhook" placeholder="https://discord.com/api/webhooks/…" className="campo !py-2 min-w-0 flex-1 font-mono text-sm" />
          <button disabled={!admin} className="botao botao-contorno !min-h-9 text-sm">Salvar</button>
          {a.webhook_discord && <button type="button" disabled={!admin} onClick={() => { if (confirm('Remover o webhook? O "Em alta" para de ir ao Discord.')) salvar('discord_webhook', '', 'Webhook removido.') }} className="botao botao-fantasma !min-h-9 text-sm text-sangue">Remover</button>}
        </form>
      </Bloco>
      <p className="text-xs text-apagado">Toda mudança aqui fica no log da moderação.</p>
    </div>
  )
}

function Chave({ titulo, texto, ligado, admin, mudar }: { titulo: string; texto: string; ligado: boolean; admin: boolean; mudar: (v: boolean) => void }) {
  return (
    <div className={cx('rounded-xl border p-4', ligado ? 'border-alerta/50 bg-alerta/[.05]' : 'border-borda bg-chao')}>
      <div className="flex items-center gap-3">
        <h3 className="flex-1 text-sm font-extrabold">{titulo}</h3>
        <button type="button" role="switch" aria-checked={ligado} aria-label={titulo} disabled={!admin} onClick={() => mudar(!ligado)}
          className={cx('relative h-6 w-11 rounded-full transition-colors disabled:opacity-50', ligado ? 'bg-alerta' : 'bg-white/15')}>
          <span className={cx('absolute top-0.5 size-5 rounded-full bg-white transition-all', ligado ? 'left-[1.375rem]' : 'left-0.5')} />
        </button>
      </div>
      <p className="mt-2 text-xs text-osso-2">{texto}</p>
      <p className={cx('mt-2 text-xs font-semibold', ligado ? 'text-alerta' : 'text-apagado')}>{ligado ? 'LIGADO' : 'desligado'}</p>
    </div>
  )
}
