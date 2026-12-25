'use client'
// Menu de ações ("···", Denunciar, Reagir). Computador: menu flutuante (setas, Home/End, Esc, clique fora; abre para o lado
// que tem espaço). Celular: folha que sobe de baixo, com alvos grandes, como num app.
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useCelular } from '@/lib/celular'
import { cx } from '@/lib/util'
import { Folha, classeLinha } from './folha'

export interface ItemMenu { texto: string; acao: () => void; perigo?: boolean }

export function MenuAcoes({ itens, rotulo, children, classeBotao, titulo, largura = 'w-52' }: {
  itens: ItemMenu[]; rotulo?: string; children: React.ReactNode; classeBotao: string; titulo?: string; largura?: string
}) {
  const [aberto, setAberto] = useState(false)
  const [abaixo, setAbaixo] = useState(false)
  const celular = useCelular()
  const raiz = useRef<HTMLDivElement>(null)
  const botao = useRef<HTMLButtonElement>(null)
  const lista = useRef<HTMLDivElement>(null)
  const opcoes = () => [...(lista.current?.querySelectorAll<HTMLButtonElement>('[role=menuitem]') ?? [])]
  const flutuante = aberto && !celular

  useLayoutEffect(() => {
    if (!flutuante || !lista.current || !botao.current) return
    // dentro de uma caixa que rola (chat), o limite é a caixa; fora dela, o cabeçalho fixo da página
    const caixa = raiz.current?.closest('[role=log]')
    const topo = caixa ? caixa.getBoundingClientRect().top : 64
    setAbaixo(botao.current.getBoundingClientRect().top - topo < lista.current.offsetHeight + 48)
    opcoes()[0]?.focus({ preventScroll: true })
  }, [flutuante])
  useEffect(() => {
    if (!flutuante) return
    const fora = (e: PointerEvent) => { if (!raiz.current?.contains(e.target as Node)) setAberto(false) }
    document.addEventListener('pointerdown', fora)
    return () => document.removeEventListener('pointerdown', fora)
  }, [flutuante])

  function tecla(e: React.KeyboardEvent) {
    if (!aberto) return
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setAberto(false); return botao.current?.focus() }
    if (e.key === 'Tab' && !celular) return setAberto(false)
    const l = opcoes(), i = l.indexOf(document.activeElement as HTMLButtonElement)
    const alvo = e.key === 'ArrowDown' ? (i + 1) % l.length : e.key === 'ArrowUp' ? (i - 1 + l.length) % l.length : e.key === 'Home' ? 0 : e.key === 'End' ? l.length - 1 : null
    if (alvo != null) { e.preventDefault(); l[alvo]?.focus() }
  }

  if (!itens.length) return null
  const escolher = (i: ItemMenu) => { setAberto(false); botao.current?.focus(); i.acao() }
  return (
    <div ref={raiz} className="relative" onKeyDown={tecla}>
      <button ref={botao} type="button" onClick={() => setAberto((a) => !a)} aria-expanded={aberto} aria-haspopup="menu" aria-label={rotulo} className={classeBotao}>{children}</button>
      {flutuante && (
        <div className={cx('absolute right-0 z-20 rounded-xl border border-borda bg-[#141416] p-1.5 shadow-2xl shadow-black/60', largura, abaixo ? 'top-10' : 'bottom-10')}>
          {titulo && <p className="px-3 pb-1 pt-2 text-xs text-apagado">{titulo}</p>}
          <div ref={lista} role="menu" aria-label={rotulo ?? titulo}>
            {itens.map((i) => (
              <button key={i.texto} role="menuitem" tabIndex={-1} type="button" onClick={() => escolher(i)}
                className={cx('block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold hover:bg-white/5 focus:bg-white/[.07]', i.perigo && 'text-sangue')}>{i.texto}</button>
            ))}
          </div>
        </div>
      )}
      <Folha aberto={aberto && celular} fechar={() => setAberto(false)} titulo={titulo ?? rotulo ?? 'Ações'}>
        <div ref={lista} role="menu" aria-label={rotulo ?? titulo} className="px-2">
          {itens.map((i, n) => (
            <button key={i.texto} role="menuitem" type="button" data-foco={n === 0 ? '' : undefined} onClick={() => escolher(i)}
              className={cx(classeLinha, i.perigo && '!text-sangue')}>{i.texto}</button>
          ))}
        </div>
        <div className="px-2 pt-1"><button type="button" onClick={() => setAberto(false)} className={cx(classeLinha, 'justify-center !text-apagado')}>Cancelar</button></div>
      </Folha>
    </div>
  )
}
