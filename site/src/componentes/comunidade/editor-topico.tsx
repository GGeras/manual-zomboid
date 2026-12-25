'use client'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { comunidadeAtiva } from '@/config/publico'
import { BUILDS, CATEGORIAS_POSTAVEIS as CATEGORIAS } from '@/lib/comunidade/categorias'
import { subirMini, subirTodas, type ImagemPronta } from '@/lib/comunidade/imagens'
import { ErroEspaco, mudar, novoId, USUARIO_OK, useConta, useLocal } from '@/lib/comunidade/local'
import type { Topico } from '@/lib/comunidade/tipos'
import { apagarRascunho, lerRascunho, useRascunho } from '@/lib/comunidade/rascunho'
import { cx } from '@/lib/util'
import { Jogo } from '../icones'
import { CampoTexto } from './campo-texto'
import { SeletorImagens } from './seletor-imagens'

const EntrarModal = dynamic(() => import('../entrar-modal').then((m) => m.EntrarModal), { ssr: false })
const RASCUNHO = 'topico'
type Rascunho = { titulo: string; corpo: string; categoria: string; build: string; dia: string; episodio: string }
const MAX_TITULO = 120

export function EditorTopico({ categoriaInicial, episodioInicial, episodios }: { categoriaInicial?: string; episodioInicial?: string; episodios: { nn: string; titulo: string }[] }) {
  const router = useRouter()
  const conta = useConta()
  const jaPostou = useLocal((e) => e.topicos.length > 0, false)
  const [categoria, setCategoria] = useState(CATEGORIAS.some((c) => c.slug === categoriaInicial) ? categoriaInicial! : '')
  const escolhida = CATEGORIAS.find((c) => c.slug === categoria)
  const [titulo, setTitulo] = useState('')
  const [corpo, setCorpo] = useState('')
  const [imagens, setImagens] = useState<ImagemPronta[]>([])
  const [build, setBuild] = useState('')
  const [dia, setDia] = useState('')
  const [episodio, setEpisodio] = useState(episodioInicial ?? '')
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  const [retido, setRetido] = useState(false) // foi para a revisão: não deixa publicar de novo (duplicaria)
  const [entrar, setEntrar] = useState(false)
  const [usuario, setUsuario] = useState('')
  const precisaUsuario = Boolean(conta && !conta.usuario) // modo real: o nome é pedido uma vez, no 1º post
  const ponte = useRef<((a: File[]) => void) | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  // entrou pelo modal: publica assim que a conta chegar na tela
  const [publicarDepois, setPublicarDepois] = useState(false)
  useEffect(() => { if (publicarDepois && conta) { setPublicarDepois(false); formRef.current?.requestSubmit() } }, [publicarDepois, conta])

  // rascunho: se a página fechar (ou o login redirecionar), o texto volta
  const [voltou, setVoltou] = useState(false)
  useEffect(() => {
    const r = lerRascunho<Rascunho>(RASCUNHO)
    if (!r) return
    setTitulo(r.titulo ?? ''); setCorpo(r.corpo ?? ''); setBuild(r.build ?? ''); setDia(r.dia ?? '')
    if (!categoriaInicial && r.categoria) setCategoria(r.categoria)
    if (!episodioInicial && r.episodio) setEpisodio(r.episodio)
    if (r.titulo || r.corpo) setVoltou(true)
  }, [categoriaInicial, episodioInicial])
  const salvoEm = useRascunho<Rascunho>(RASCUNHO, { titulo, corpo, categoria, build, dia, episodio }, (r) => !r.titulo.trim() && !r.corpo.trim())
  function descartar() { apagarRascunho(RASCUNHO); setTitulo(''); setCorpo(''); setBuild(''); setDia(''); setVoltou(false) }

  // o que falta e qual campo recebe o foco (o primeiro inválido)
  const falta: { campo: 'categoria' | 'titulo' | 'alt'; texto: string } | null = !categoria ? { campo: 'categoria', texto: 'Escolha uma categoria.' }
    : titulo.trim().length < 5 ? { campo: 'titulo', texto: 'Dê um título (pelo menos 5 letras).' }
    : imagens.some((i) => !i.alt.trim()) ? { campo: 'alt', texto: 'Descreva cada imagem (texto alternativo).' } : null
  const [invalido, setInvalido] = useState<'categoria' | 'titulo' | 'alt' | 'usuario' | null>(null)
  const [progresso, setProgresso] = useState<string | null>(null)
  function focar(campo: 'categoria' | 'titulo' | 'alt' | 'usuario') {
    const el = campo === 'categoria' ? document.querySelector<HTMLInputElement>('input[name="categoria"]')
      : campo === 'titulo' ? document.getElementById('titulo')
      : campo === 'usuario' ? document.getElementById('novo-usuario')
      : [...document.querySelectorAll<HTMLInputElement>('input[data-alt]')].find((i) => !i.value.trim()) ?? null
    el?.focus()
  }

  async function publicar(e: React.FormEvent) {
    e.preventDefault()
    if (falta) { setErro(falta.texto); setInvalido(falta.campo); focar(falta.campo); return }
    if (!conta) return setEntrar(true)
    if (precisaUsuario && !USUARIO_OK.test(usuario)) { setErro('Escolha um nome de usuário: 3 a 20 letras, números ou _.'); setInvalido('usuario'); focar('usuario'); return }
    setErro(null); setInvalido(null); setEnviando(true)
    const campos = { categoria, titulo: titulo.trim(), corpo: corpo.trim(), build: build || null, dia: dia ? Number(dia) : null, episodio: episodio || null }
    try {
      let id: string
      if (comunidadeAtiva) {
        const real = await import('@/lib/comunidade/cliente-real')
        if (precisaUsuario) { await real.definirUsuario(usuario); mudar((s) => ({ ...s, conta: s.conta && { ...s.conta, usuario } })) }
        // uma por vez, com "k/n"; as que já subiram numa tentativa que falhou não sobem de novo
        const subidas = await subirTodas(imagens, real.subirImagem, 'Imagem do tópico',
          (img, s) => setImagens((l) => l.map((x) => (x === img ? { ...x, subida: s } : x))),
          (k, n) => setProgresso(`Enviando imagem ${k}/${n}…`))
        // miniatura da 1ª imagem (a que o feed mostra): o feed baixa ~100 KB em vez da original de até 4 MB
        const primeira = imagens[0]
        if (primeira && subidas[0]) {
          const mini = primeira.mini !== undefined ? primeira.mini : await subirMini(primeira, real.subirImagem)
          if (primeira.mini === undefined) setImagens((l) => l.map((x) => (x === primeira ? { ...x, mini } : x)))
          if (mini) subidas[0] = { ...subidas[0], mini }
        }
        setProgresso('Publicando…')
        id = await real.criarTopico({ ...campos, imagens: subidas })
        // retido pelo filtro: a página do tópico ainda não existe para ninguém (dava 404); avisa e fica aqui
        if (await real.emRevisao('topicos', id).catch(() => false)) {
          apagarRascunho(RASCUNHO)
          setEnviando(false); setProgresso(null); setRetido(true); setErro(real.AVISO_REVISAO)
          return
        }
      } else {
        id = novoId()
        const t: Topico = { id, autor: conta, ...campos, imagens: imagens.map((i) => ({ url: i.previa, alt: i.alt.trim(), w: i.w, h: i.h })), votos: 1, comentarios: 0, fixado: false, travado: false, resolvido: false, criadoEm: new Date().toISOString(), editadoEm: null }
        mudar((s) => ({ ...s, topicos: [t, ...s.topicos], votos: { ...s.votos } }))
      }
      apagarRascunho(RASCUNHO)
      router.push(`/comunidade/t/${id}`)
    } catch (x) {
      setEnviando(false); setProgresso(null)
      setErro(x instanceof ErroEspaco ? 'O navegador guarda pouco. Tente com menos imagens.' : (x as Error).message || 'A conexão caiu como a energia no dia 7. Tente de novo.')
    }
  }

  return (
    <form ref={formRef} onSubmit={publicar} noValidate className="grid gap-6">
      <fieldset aria-invalid={invalido === 'categoria' || undefined} aria-describedby={invalido === 'categoria' ? 'editor-erro' : undefined}>
        <legend className="mb-3 text-sm font-bold">Categoria <span className="text-sangue">*</span></legend>
        {/* celular: grade de 2 colunas com nome curto (alvo grande, sem 5 linhas de pílulas); tela larga: pílulas */}
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          {CATEGORIAS.map((c) => (
            <label key={c.slug} className={cx('flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border px-2.5 py-2 text-sm font-semibold transition-all active:scale-[.97] sm:min-h-0 sm:rounded-full sm:px-3 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-alerta', categoria === c.slug ? 'text-noite' : 'border-white/12 bg-white/[.02] text-osso-2 hover:border-white/30')}
              style={categoria === c.slug ? { background: c.cor, borderColor: c.cor } : undefined}>
              <input type="radio" name="categoria" value={c.slug} checked={categoria === c.slug} onChange={() => { setCategoria(c.slug); if (invalido === 'categoria') setInvalido(null) }} className="sr-only" />
              <span className="grid size-7 shrink-0 place-items-center rounded-lg sm:size-auto sm:bg-transparent" style={categoria === c.slug ? undefined : { background: `${c.cor}1f` }}><Jogo nome={c.icone} tamanho={16} className="size-4" /></span>
              <span className="min-w-0 truncate sm:hidden">{c.curto}</span><span className="hidden sm:inline">{c.nome}</span>
            </label>
          ))}
        </div>
        {escolhida && <p className="mt-2.5 text-sm text-osso-2"><span className="font-semibold" style={{ color: escolhida.cor }}>{escolhida.nome}:</span> {escolhida.descricao}</p>}
      </fieldset>

      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <label htmlFor="titulo" className="text-sm font-bold">Título <span className="text-sangue">*</span></label>
          <span className={cx('font-mono text-xs', titulo.length > MAX_TITULO - 15 ? 'text-alerta' : 'text-apagado')}>{titulo.length}/{MAX_TITULO}</span>
        </div>
        <input id="titulo" value={titulo} onChange={(e) => { setTitulo(e.target.value.slice(0, MAX_TITULO)); if (invalido === 'titulo') setInvalido(null) }} required
          aria-invalid={invalido === 'titulo' || undefined} aria-describedby={invalido === 'titulo' ? 'editor-erro' : undefined} autoComplete="off" placeholder={categoria === 'duvida' ? 'Ex.: Por que meu personagem não dorme?' : categoria === 'como-morri' ? 'Ex.: Fui pegar comida e esqueci a porta aberta' : 'Do que se trata?'} className="campo text-lg font-semibold" />
      </div>

      <div>
        <p className="mb-2 text-sm font-bold">Texto e imagens</p>
        <CampoTexto id="corpo" rotulo="Texto do tópico" valor={corpo} setValor={setCorpo} ponte={ponte} placeholder="Conte tudo. Cole o print direto aqui (Ctrl+V)." linhas={7} />
        <div className="mt-3"><SeletorImagens imagens={imagens} setImagens={setImagens} max={10} ponte={ponte} erroAlt={invalido === 'alt' ? 'editor-erro' : undefined} /></div>
      </div>

      <details className="group rounded-xl border border-borda bg-chao open:pb-4">
        <summary className="flex cursor-pointer list-none items-center justify-between p-4 text-sm font-bold [&::-webkit-details-marker]:hidden">
          <span>Detalhes do Zomboid <span className="font-normal text-apagado">(opcional, vira etiqueta)</span></span>
          <span className="text-apagado transition-transform group-open:rotate-45">+</span>
        </summary>
        <div className="grid gap-4 px-4 sm:grid-cols-3">
          <label className="text-sm"><span className="mb-1.5 block font-semibold text-osso-2">Build</span>
            <select value={build} onChange={(e) => setBuild(e.target.value)} className="campo !py-2.5"><option value="">—</option>{BUILDS.map((b) => <option key={b}>{b}</option>)}</select></label>
          <label className="text-sm"><span className="mb-1.5 block font-semibold text-osso-2">Dia sobrevivido</span>
            <input type="number" inputMode="numeric" min={0} max={9999} value={dia} onChange={(e) => setDia(e.target.value)} placeholder="—" className="campo !py-2.5" /></label>
          <label className="text-sm"><span className="mb-1.5 block font-semibold text-osso-2">Episódio do canal</span>
            <select value={episodio} onChange={(e) => setEpisodio(e.target.value)} className="campo !py-2.5"><option value="">—</option>{episodios.map((ep) => <option key={ep.nn} value={ep.nn}>EP {ep.nn} · {ep.titulo}</option>)}</select></label>
        </div>
      </details>

      {!jaPostou && (
        <div className="rounded-xl border border-white/[.07] bg-white/[.02] p-4 text-sm text-osso-2">
          <p className="font-bold text-osso">Seu primeiro tópico? 3 regras rápidas:</p>
          <p className="mt-1">Respeito sempre · nada de spam ou conteúdo impróprio · print de outra pessoa, só com crédito. <a href="/comunidade/regras" target="_blank" className="font-semibold text-alerta hover:underline">Ver todas</a></p>
        </div>
      )}

      {precisaUsuario && (
        <label className="block rounded-xl border border-vivo/30 bg-vivo/[.04] p-4">
          <span className="block text-sm font-bold">Seu nome na Comunidade <span className="text-sangue">*</span></span>
          <span className="mt-0.5 block text-xs text-osso-2">Só desta vez. 3 a 20 letras, números ou _.</span>
          <input id="novo-usuario" aria-invalid={invalido === 'usuario' || undefined} aria-describedby={invalido === 'usuario' ? 'editor-erro' : undefined} autoCapitalize="none" autoCorrect="off" value={usuario} maxLength={20} onChange={(e) => setUsuario(e.target.value.replace(/[^A-Za-z0-9_]/g, ''))} placeholder="seu_usuario" autoComplete="off" spellCheck={false} className="campo mt-3 font-mono" />
        </label>
      )}
      <div role="alert">{erro && <p id="editor-erro" className="rounded-lg border border-sangue/30 bg-sangue/[.07] p-3 text-sm text-sangue">{erro}</p>}</div>
      {/* celular: barra de publicar presa embaixo (acima da barra de navegação; com o teclado aberto ela some e esta desce) */}
      <div style={{ bottom: 'calc(var(--nav-inferior, 0px) + env(safe-area-inset-bottom))' }}
        className="sticky z-30 -mx-4 -mb-8 flex items-center gap-3 border-t border-white/[.07] bg-[#0e0e10]/92 px-4 py-3 backdrop-blur-md sm:static sm:mx-0 sm:mb-0 sm:bg-transparent sm:px-0 sm:pb-0 sm:pt-5 sm:backdrop-blur-none">
        <div className="min-w-0 flex-1 text-xs text-apagado sm:order-last sm:flex sm:flex-wrap sm:items-center sm:gap-x-3 sm:text-sm">
          <p className="truncate">{conta ? <>Postando como <strong className="text-osso-2">{conta.usuario}</strong></> : <><span className="sm:hidden">Você entra ao publicar.</span><span className="hidden sm:inline">Você entra ou cria sua conta na hora de publicar.</span></>}</p>
          <p aria-live="polite" className="mt-0.5 truncate sm:ml-auto sm:mt-0 sm:text-xs">
            {voltou ? <>Seu rascunho voltou. <button type="button" onClick={descartar} className="underline hover:text-osso">Descartar</button></> : salvoEm ? <>Rascunho salvo<span className="hidden sm:inline"> neste navegador</span>{imagens.length ? ' (sem as imagens)' : ''}</> : ''}
          </p>
        </div>
        <button className="botao botao-sangue !min-h-12 shrink-0 !px-6 text-base sm:!px-7" disabled={enviando || retido}>{enviando ? (progresso ?? 'Publicando…') : retido ? 'Em revisão' : 'Publicar'}</button>
        <span className="sr-only" aria-live="polite">{progresso ?? ''}</span>
      </div>
      {entrar && <EntrarModal fechar={() => setEntrar(false)} aoEntrar={() => setPublicarDepois(true)} motivo="Seu texto fica guardado. Entre ou crie sua conta para publicar." />}
    </form>
  )
}
