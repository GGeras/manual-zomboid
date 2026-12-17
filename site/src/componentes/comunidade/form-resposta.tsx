'use client'
// Formulário de resposta: carregado só quando a pessoa clica em responder (economiza JS na página do tópico).
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { comunidadeAtiva } from '@/config/publico'
import { subirTodas, type ImagemPronta } from '@/lib/comunidade/imagens'
import { ErroEspaco, mudar, novoId, useConta } from '@/lib/comunidade/local'
import type { Comentario } from '@/lib/comunidade/tipos'
import { apagarRascunho, lerRascunho, useRascunho } from '@/lib/comunidade/rascunho'
import { CampoTexto } from './campo-texto'
import { SeletorImagens } from './seletor-imagens'

const VAZIO = 'Escreva alguma coisa.'
const EntrarModal = dynamic(() => import('../entrar-modal').then((m) => m.EntrarModal), { ssr: false })

export function FormResposta({ topico, pai, fechar, aoPublicar }: { topico: string; pai: string | null; fechar: () => void; /** id da resposta nova (a conversa rola até ela e avisa) */ aoPublicar?: (id: string) => void }) {
  const conta = useConta()
  const router = useRouter()
  const [progresso, setProgresso] = useState<string | null>(null)
  const [texto, setTexto] = useState('')
  const [imagens, setImagens] = useState<ImagemPronta[]>([])
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)
  const [entrar, setEntrar] = useState(false)
  const ponte = useRef<((a: File[]) => void) | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  // entrou pelo modal: envia assim que a conta chegar na tela
  const [enviarDepois, setEnviarDepois] = useState(false)
  useEffect(() => { if (enviarDepois && conta) { setEnviarDepois(false); formRef.current?.requestSubmit() } }, [enviarDepois, conta])
  const id = `resposta-${pai ?? 'raiz'}`
  const chave = `resposta:${topico}:${pai ?? 'raiz'}`
  useEffect(() => { const r = lerRascunho<string>(chave); if (r) setTexto(r) }, [chave])
  const salvoEm = useRascunho(chave, texto, (t) => !t.trim())

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    if (!texto.trim() && !imagens.length) { setErro(VAZIO); document.getElementById(id)?.focus(); return }
    if (!conta) return setEntrar(true)
    setEnviando(true); setErro(null)
    try {
      let novo: string
      const corpo = texto.trim()
      if (comunidadeAtiva) {
        const real = await import('@/lib/comunidade/cliente-real')
        const subidas = await subirTodas(imagens, real.subirImagem, 'Imagem da resposta',
          (img, s) => setImagens((l) => l.map((x) => (x === img ? { ...x, subida: s } : x))),
          (k, n) => setProgresso(`Enviando imagem ${k}/${n}…`))
        setProgresso(null)
        novo = await real.comentar(topico, corpo, pai, subidas)
        if (await real.emRevisao('comentarios', novo).catch(() => false)) {
          // retida pelo filtro: não entra na lista (sumiria ao recarregar); avisa a pessoa
          apagarRascunho(chave); setTexto(''); setImagens([]); setErro(real.AVISO_REVISAO)
          return
        }
        // aparece na hora; some daqui quando a página do servidor trouxer a mesma resposta
        mudar((s) => ({ ...s, comentarios: [...s.comentarios, { id: novo, topico, pai, autor: conta, corpo, imagens: subidas, votos: 0, melhor: false, criadoEm: new Date().toISOString(), editadoEm: null }] }))
        apagarRascunho(chave)
        router.refresh()
      } else {
        novo = novoId()
        const c: Comentario = { id: novo, topico, pai, autor: conta, corpo, imagens: imagens.map((i) => ({ url: i.previa, alt: i.alt || 'Imagem da resposta', w: i.w, h: i.h })), votos: 0, melhor: false, criadoEm: new Date().toISOString(), editadoEm: null }
        mudar((s) => ({ ...s, comentarios: [...s.comentarios, c], topicos: s.topicos.map((t) => (t.id === topico ? { ...t, comentarios: t.comentarios + 1 } : t)) }))
        apagarRascunho(chave)
      }
      fechar()
      aoPublicar?.(novo)
    } catch (x) {
      setErro(x instanceof ErroEspaco ? 'O navegador guarda pouco. Tente sem imagem.' : (x as Error).message)
    } finally { setEnviando(false); setProgresso(null) }
  }

  return (
    <form ref={formRef} onSubmit={enviar} className="grid gap-2.5">
      <CampoTexto id={id} invalido={erro === VAZIO} descricao={erro ? `${id}-erro` : undefined} autoFoco rotulo={pai ? 'Sua resposta ao comentário' : 'Sua resposta'} valor={texto} setValor={setTexto} ponte={ponte} linhas={pai ? 3 : 4} max={5000} placeholder="Ajude com o que você sabe. Pode colar print." />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SeletorImagens imagens={imagens} setImagens={setImagens} max={4} ponte={ponte} compacto />
        <div className="flex gap-2">
          <button type="button" onClick={fechar} className="botao botao-fantasma !min-h-11 text-sm sm:!min-h-10">Cancelar</button>
          <button className="botao botao-sangue !min-h-11 text-sm sm:!min-h-10" disabled={enviando}>{enviando ? 'Enviando…' : 'Responder'}</button>
        </div>
      </div>
      <div role="alert">{erro && <p id={`${id}-erro`} className="text-sm text-sangue">{erro}</p>}</div>
      <p aria-live="polite" className="h-4 text-right text-xs text-apagado">{progresso ?? (salvoEm ? 'Rascunho salvo neste navegador' : '')}</p>
      {entrar && <EntrarModal fechar={() => setEntrar(false)} aoEntrar={() => setEnviarDepois(true)} motivo="Seu texto fica aqui. Entre ou crie sua conta para enviar." />}
    </form>
  )
}
