'use client'
// Abas de leitura do painel: Visão geral, Acessos e Comunidade.
import Link from 'next/link'
import type { Metricas } from '@/lib/comunidade/cliente-real'
import { cx, tempoRelativo } from '@/lib/util'
import { DIA_SEMANA, Estado, painel, useDados } from './comum'
import { Barras, Bloco, Colunas, duracao, Linha, num, Numero, pct, Tabela, Vazio } from './graficos'

const SERIES = { visitas: 'Visitas', visitantes: 'Visitantes', contas: 'Contas novas', posts: 'Posts', votos: 'Votos' } as const
const EVENTOS: Record<string, string> = {
  abrir_entrar: 'Abriram "Entrar"', criar_conta: 'Criaram conta', entrar: 'Entraram', compartilhar: 'Compartilharam',
  buscar: 'Buscaram', instalar_app: 'Instalaram o app', link_externo: 'Saíram por link', erro: 'Erros de JS',
}
const rotulo = (c: string, t?: string | null) => t ?? c

export function VisaoGeral({ dias }: { dias: number }) {
  const { dados: r, erro } = useDados(async () => (await painel()).painelResumo(dias), [dias])
  if (!r) return <Estado erro={erro} carregando />
  const f = r.funil
  const etapas = [
    ['Visitantes no site', f.visitantes], ['Foram à Comunidade', f.comunidade], ['Abriram "Entrar"', f.abriram_entrar],
    ['Criaram conta', f.criaram_conta], ['Escreveram ou votaram', f.escreveram_ou_votaram],
  ] as const
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Numero rotulo="Online agora" valor={num(r.online)} sub="últimos 5 min" tom={r.online ? 'vivo' : undefined} />
        <Numero rotulo="Visitantes hoje" valor={num(r.visitantes_hoje)} sub={`${num(r.visitas_hoje)} páginas`} />
        <Numero rotulo={`Visitantes (${dias} d)`} valor={num(r.visitantes)} sub={`${num(r.sessoes)} sessões · ${num(r.visitas)} páginas`} />
        <Numero rotulo="Contas" valor={num(r.contas)} sub={`+${num(r.contas_novas)} no período · +${num(r.contas_hoje)} hoje`} />
        <Numero rotulo="Denúncias abertas" valor={num(r.denuncias_abertas)} tom={r.denuncias_abertas ? 'sangue' : undefined} sub="vão para a fila" />
        <Numero rotulo="Em revisão" valor={num(r.em_revisao)} tom={r.em_revisao ? 'alerta' : undefined} sub="esperando moderador" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Numero rotulo="Ativos 24 h" valor={num(r.ativos_1d)} sub={`7 d: ${num(r.ativos_7d)} · 30 d: ${num(r.ativos_30d)}`} dica="contas que postaram, comentaram ou votaram" />
        <Numero rotulo="Escreveram" valor={num(r.escreveram)} sub="contas no período" />
        <Numero rotulo="Tópicos" valor={num(r.topicos)} sub={`+${num(r.topicos_periodo)} · ${num(r.topicos_canal)} dos Shorts`} />
        <Numero rotulo="Respostas" valor={num(r.comentarios)} sub={`+${num(r.comentarios_periodo)} no período`} />
        <Numero rotulo="Brabos 👊" valor={num(r.brabos)} sub={`+${num(r.brabos_periodo)} no período`} />
        <Numero rotulo="Votos em tierlist" valor={num(r.votos_tier)} sub={`+${num(r.votos_tier_periodo)} · ${num(r.coment_tier)} comentários`} />
        <Numero rotulo="Mensagens no chat" valor={num(r.chat_periodo ?? 0)} sub="no período" />
      </div>
      <Bloco titulo={`Por dia (últimos ${dias} dias)`}><Linha dados={r.serie} series={SERIES} inicial="visitantes" /></Bloco>
      <div className="grid gap-4 lg:grid-cols-2">
        <Bloco titulo="Funil: de visitante a quem participa" extra="pessoas no período">
          <ol className="grid gap-2">
            {etapas.map(([nome, n], k) => {
              const base = etapas[0][1] || 1, antes = k ? etapas[k - 1][1] : null
              return (
                <li key={nome} className="text-xs">
                  <div className="flex items-baseline gap-2">
                    <span className="flex-1 text-osso-2">{nome}</span>
                    <span className="font-mono tabular-nums text-osso">{num(n)}</span>
                    <span className="w-24 text-right font-mono text-apagado">{antes ? `${Math.round((100 * n) / antes)}% da etapa` : ''}</span>
                  </div>
                  <div className="mt-0.5 h-2 rounded-full bg-white/[.04]"><div className="h-full rounded-full bg-vivo/80" style={{ width: `${Math.max(1, (100 * n) / base)}%` }} /></div>
                </li>
              )
            })}
          </ol>
        </Bloco>
        <Metas m={r.metas} />
      </div>
    </div>
  )
}

function Metas({ m }: { m: Metricas }) {
  const itens = [
    { nome: 'Contas que postam em 7 dias', valor: m.postam_7d, meta: m.metas.postam_7d, s: '%' },
    { nome: 'Tópicos novos por semana', valor: m.topicos_semana, meta: m.metas.topicos_semana, s: '' },
    { nome: 'Tópicos com resposta em 24 h', valor: m.resposta_24h, meta: m.metas.resposta_24h, s: '%' },
    { nome: 'Voltam em 7 dias', valor: m.voltam_7d, meta: m.metas.voltam_7d, s: '%' },
  ]
  return (
    <Bloco titulo="Metas do lançamento" extra="últimos 30 dias">
      <ul className="grid gap-2 sm:grid-cols-2">
        {itens.map((i) => {
          const ok = i.valor != null && i.valor >= i.meta
          return (
            <li key={i.nome} className="rounded-lg bg-white/[.03] p-3">
              <p className="text-xs text-osso-2">{i.nome}</p>
              <p className={cx('font-mono text-xl font-extrabold', i.valor == null ? 'text-apagado' : ok ? 'text-vivo' : 'text-alerta')}>{i.valor == null ? '—' : `${i.valor}${i.s}`}</p>
              <p className="text-xs text-apagado">meta ≥ {i.meta}{i.s} {i.valor != null && (ok ? '· ✓ na meta' : '· abaixo')}</p>
            </li>
          )
        })}
      </ul>
    </Bloco>
  )
}

export function AbaAcessos({ dias }: { dias: number }) {
  const { dados: a, erro, recarregar } = useDados(async () => (await painel()).painelAcessos(dias), [dias])
  if (!a) return <Estado erro={erro} carregando />
  if (!a.visitas) return <Vazio texto="Ainda sem visitas medidas neste período. A medição começa quando a versão nova do site está no ar (manualzomboid.site; o dev e robôs não contam)." />
  const lnk = (c: string) => (c.startsWith('/') ? c : null)
  const titulos = Object.fromEntries(a.paginas.map((p) => [p.caminho, p.titulo]))
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Numero rotulo="Páginas vistas" valor={num(a.visitas)} sub={`${num(a.sessoes)} sessões`} />
        <Numero rotulo="Visitantes" valor={num(a.visitantes)} sub={`${num(a.novos)} novos · ${num(a.recorrentes)} voltaram`} />
        <Numero rotulo="Páginas por sessão" valor={a.paginas_por_sessao == null ? '—' : String(a.paginas_por_sessao).replace('.', ',')} sub={`rejeição ${pct(a.rejeicao)}`} dica="rejeição = sessões que viram só 1 página" />
        <Numero rotulo="Tempo por sessão" valor={duracao(a.duracao_sessao)} sub={`por página: ${duracao(a.tempo_pagina)}`} dica="só conta o tempo com a aba visível" />
        <Numero rotulo="Rolagem média" valor={pct(a.rolagem)} sub="até onde desceram" />
        <Numero rotulo="Logados" valor={pct(a.logados)} sub={`pelo app instalado: ${pct(a.app)}`} />
      </div>

      <Bloco titulo="Páginas mais vistas" extra="visitas · visitantes · tempo · rolagem">
        <Tabela cab={['Página', { t: 'Visitas', num: true }, { t: 'Visitantes', num: true }, { t: 'Tempo', num: true }, { t: 'Rolagem', num: true }]}
          linhas={a.paginas.map((p) => [
            <Link key="l" href={p.caminho} target="_blank" className="block max-w-[28rem] truncate hover:underline" title={p.caminho}>{p.titulo ?? p.caminho}{p.titulo && <span className="ml-1.5 text-apagado">{p.caminho}</span>}</Link>,
            num(p.visitas), num(p.visitantes), duracao(p.segundos), pct(p.rolagem),
          ])} />
      </Bloco>

      <div className="grid gap-4 lg:grid-cols-3">
        <Bloco titulo="Seções do site"><Barras itens={a.secoes.map((s) => ({ nome: s.nome, n: s.visitas }))} /></Bloco>
        <Bloco titulo="Página de entrada" extra="por onde chegaram"><Barras itens={a.entradas.map((e) => ({ nome: rotulo(e.caminho, titulos[e.caminho]), n: e.n }))} max={8} /></Bloco>
        <Bloco titulo="Página de saída" extra="última da sessão"><Barras itens={a.saidas.map((e) => ({ nome: rotulo(e.caminho, titulos[e.caminho]), n: e.n }))} max={8} /></Bloco>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Bloco titulo="De onde vieram" extra="sessões"><Barras itens={a.origens} /></Bloco>
        <Bloco titulo="Sites que mandaram gente"><Barras itens={a.sites} max={8} /></Bloco>
        <Bloco titulo="Eventos">
          <Barras itens={Object.entries(a.eventos).map(([k, n]) => ({ nome: EVENTOS[k] ?? k, n })).sort((x, y) => y.n - x.n)} />
        </Bloco>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Bloco titulo="Hora do dia" extra="horário de Brasília"><Colunas rotulo="Visitas por hora" itens={a.horas.map((h) => ({ nome: `${h.hora}h`, n: h.n }))} /></Bloco>
        <Bloco titulo="Dia da semana"><Colunas rotulo="Visitas por dia da semana" itens={a.semana.map((d) => ({ nome: DIA_SEMANA[d.dia], n: d.n }))} /></Bloco>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Bloco titulo="Aparelho" extra="visitantes"><Barras itens={a.dispositivos} /></Bloco>
        <Bloco titulo="Sistema"><Barras itens={a.sistemas} /></Bloco>
        <Bloco titulo="Navegador"><Barras itens={a.navegadores} /></Bloco>
        <Bloco titulo="Largura da tela"><Barras itens={a.telas} /></Bloco>
        <Bloco titulo="Idioma do navegador"><Barras itens={a.idiomas} /></Bloco>
        <Bloco titulo="Fuso horário" extra="≈ região"><Barras itens={a.fusos} /></Bloco>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Bloco titulo="O que buscaram na Comunidade"><Barras itens={a.buscas} max={10} href={(q) => `/comunidade?q=${encodeURIComponent(q)}`} /></Bloco>
        <Bloco titulo="Links externos clicados"><Barras itens={a.links_externos} max={10} /></Bloco>
        <Bloco titulo="O que compartilharam"><Barras itens={a.compartilhados} max={10} href={lnk} /></Bloco>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Bloco titulo={`Agora no site (${a.agora.length})`} extra={<button type="button" onClick={recarregar} className="font-semibold text-alerta hover:underline">Atualizar</button>}>
          <Tabela vazio="Ninguém nos últimos 5 minutos." cab={['Página', 'Veio de', 'Aparelho', 'Visto']} linhas={a.agora.map((x) => [
            <Link key="l" href={x.caminho} target="_blank" className="hover:underline">{x.caminho}</Link>, x.origem, `${x.dispositivo ?? '?'}${x.conta ? ' · logado' : ''}`, tempoRelativo(x.visto_em),
          ])} />
        </Bloco>
        <Bloco titulo="Últimas visitas">
          <div className="max-h-80 overflow-y-auto">
            <Tabela cab={['Quando', 'Página', 'Veio de', 'Aparelho', { t: 'Tempo', num: true }]} linhas={a.ultimos.map((x) => [
              tempoRelativo(x.criado_em), <span key="c" className="break-all">{x.caminho}</span>, x.origem,
              <span key="a" title={x.fuso ?? ''}>{[x.dispositivo, x.sistema, x.navegador].filter(Boolean).join(' · ')}{x.conta ? ' · logado' : ''}</span>, duracao(x.segundos),
            ])} />
          </div>
        </Bloco>
      </div>
    </div>
  )
}

export function AbaComunidade({ dias }: { dias: number }) {
  const { dados: c, erro } = useDados(async () => (await painel()).painelComunidade(dias), [dias])
  if (!c) return <Estado erro={erro} carregando />
  const link = (id: string, t: string) => <Link href={`/comunidade/t/${id}`} target="_blank" className="hover:underline">{t}</Link>
  const autor = (u: string | null) => (u ? <Link href={`/comunidade/u/${u}`} target="_blank" className="text-osso-2 hover:underline">@{u}</Link> : <span className="text-apagado">canal</span>)
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Numero rotulo="1ª resposta (mediana)" valor={c.primeira_resposta_min == null ? '—' : duracao(c.primeira_resposta_min * 60)} sub="de outra pessoa" />
        <Numero rotulo="Sem resposta" valor={num(c.sem_resposta.length)} sub="há mais de 2 h" tom={c.sem_resposta.length ? 'alerta' : undefined} />
        <Numero rotulo="Posts com imagem" valor={num(c.com_imagem)} sub="no período" />
        <Numero rotulo="Resolvidos" valor={num(c.resolvidos)} sub={`${c.fixados.length} fixados · ${c.travados.length} travados`} />
      </div>
      <Bloco titulo="Categorias" extra="no período">
        <Tabela cab={['Categoria', { t: 'Tópicos', num: true }, { t: 'Novos', num: true }, { t: 'Respostas', num: true }, { t: 'Visitas', num: true }]}
          linhas={c.categorias.map((k) => [
            <span key="n" className="inline-flex items-center gap-1.5"><span aria-hidden className="size-2 rounded-full" style={{ background: k.cor }} />{k.nome}</span>,
            num(k.topicos), num(k.topicos_periodo), num(k.respostas_periodo), num(k.visitas),
          ])} />
      </Bloco>
      <Bloco titulo="Tópicos em alta" extra="Brabos + 2×respostas + visitas/10">
        <Tabela cab={['Tópico', 'Autor', { t: 'Visitas', num: true }, { t: 'Respostas', num: true }, { t: 'Brabos', num: true }, 'Criado']}
          linhas={c.topicos_top.map((t) => [link(t.id, t.titulo), autor(t.autor), num(t.visitas), num(t.comentarios), num(t.votos), tempoRelativo(t.criado_em)])} />
      </Bloco>
      <div className="grid gap-4 lg:grid-cols-2">
        <Bloco titulo="Esperando a primeira resposta" extra="responder ajuda a pessoa a voltar">
          <Tabela vazio="Todo tópico já tem resposta." cab={['Tópico', 'Autor', 'Há']} linhas={c.sem_resposta.map((t) => [link(t.id, t.titulo), autor(t.autor), tempoRelativo(t.criado_em)])} />
        </Bloco>
        <Bloco titulo="Hora das postagens" extra="Brasília"><Colunas rotulo="Posts por hora" itens={c.horas_post.map((h) => ({ nome: `${h.hora}h`, n: h.n }))} /></Bloco>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Bloco titulo="Quem mais escreve" extra="no período · Brabos de sempre">
          <Tabela vazio="Ninguém escreveu ainda." cab={['Conta', { t: 'Tópicos', num: true }, { t: 'Respostas', num: true }, { t: 'Brabos', num: true }, { t: 'Melhores', num: true }]}
            linhas={c.autores.map((u) => [autor(u.usuario), num(u.topicos), num(u.respostas), num(u.brabos), num(u.melhores)])} />
        </Bloco>
        <Bloco titulo="Quem mais vota">
          <Tabela vazio="Ninguém votou ainda." cab={['Conta', { t: 'Brabos', num: true }, { t: 'Tierlist', num: true }]} linhas={c.votantes.map((u) => [autor(u.usuario), num(u.brabos), num(u.tier)])} />
        </Bloco>
      </div>
      <Bloco titulo="Tierlists">
        <Tabela cab={['Tierlist', 'Tipo', { t: 'Visitas', num: true }, { t: 'Votantes', num: true }, { t: 'Votos', num: true }, { t: 'No período', num: true }, { t: 'Anônimos', num: true }, { t: 'Comentários', num: true }, 'Lidera']}
          linhas={c.tierlists.map((t) => [
            <Link key="l" href={`/comunidade/tierlists/${t.slug}`} target="_blank" className="hover:underline">{t.titulo}</Link>,
            `${t.tipo === 'oficial' ? 'oficial' : 'sugestão'}${t.estado !== 'publicado' ? ` (${t.estado})` : ''}`,
            num(t.visitas), num(t.votantes), num(t.votos), num(t.votos_periodo), num(t.anonimos), num(t.comentarios),
            t.lideres.length ? t.lideres.map((l) => `${l.nome} (${l.tier})`).join(', ') : <span className="text-apagado">—</span>,
          ])} />
      </Bloco>
    </div>
  )
}
