import { useEffect, useState, type MouseEvent, type RefObject } from 'react'

// Player das prévias do catálogo: velocidade, quadro a quadro, trecho A–B em loop, zoom, fundo e
// marcas das anotações na linha do tempo. Atalhos (fora de campos de texto):
//   Espaço play/pausa · ← → um quadro · [ ] velocidade · Z zoom · B fundo · I / O início/fim do trecho · L tira o trecho

const QUADRO = 1 / 30
const VELOCIDADES = [0.25, 0.5, 1, 1.5, 2]
const ZOOMS = [1, 2, 3]
const FUNDOS = [
  { id: 'escuro', nome: 'Escuro', css: 'var(--color-chao)' },
  { id: 'claro', nome: 'Claro', css: '#d9d4c7' },
  { id: 'xadrez', nome: 'Xadrez', css: 'repeating-conic-gradient(#2c2925 0 25%, #191816 0 50%) 0 0 / 20px 20px' },
]
const seg = (t: number) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`
const digitando = (e: KeyboardEvent) => e.target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)
const botao = (ativo = false) =>
  `rounded px-2 py-1 font-mono text-[0.6875rem] font-semibold ${ativo ? 'bg-osso text-noite' : 'bg-chao text-osso-2 hover:text-osso'}`

export type Marca = { tempo: number; cor: string; titulo: string }

// atalhos=false: segundo player na tela (lado a lado) não responde ao teclado. controles=false: só a imagem.
// aspecto: proporção inicial da caixa (largura/altura, do perfil do tipo); ao carregar vale a do arquivo, avisada em onAspecto.
// Som (tipo 'audio') usa os mesmos controles do vídeo: posição, marcas das anotações, velocidade e trecho em loop.
export function PlayerPrevia({ url, tipo, nome, video, marcas = [], grande = false, atalhos = true, controles = true, aspecto = 9 / 16, simbolo = '♪', onAspecto }: {
  url: string; tipo: 'imagem' | 'video' | 'audio'; nome: string
  video: RefObject<HTMLMediaElement | null>; marcas?: Marca[]; grande?: boolean; atalhos?: boolean; controles?: boolean
  aspecto?: number; simbolo?: string; onAspecto?: (r: number) => void
}) {
  const [tocando, setTocando] = useState(true)
  const [t, setT] = useState(0)
  const [dur, setDur] = useState(0)
  const [vel, setVel] = useState(1)
  const [zoom, setZoom] = useState(1)
  const [origem, setOrigem] = useState('50% 50%')
  const [fundo, setFundo] = useState(0)
  const [trecho, setTrecho] = useState<{ a: number | null; b: number | null }>({ a: null, b: null })
  const [medido, setMedido] = useState<number | null>(null)
  const ehVideo = tipo === 'video' || tipo === 'audio'   // tem tempo
  const medir = (w: number, h: number) => { if (w > 0 && h > 0) { setMedido(w / h); onAspecto?.(w / h) } }

  // tempo preciso + trecho A–B em loop. Com requestVideoFrameCallback a conta roda a cada quadro DO VÍDEO (30/s, e nada
  // com ele parado), não a cada quadro da tela (60–144/s); sem ele, requestAnimationFrame. Sem controles: só o trecho.
  useEffect(() => {
    if (!ehVideo) return
    const v = video.current
    if (!v) return
    const rvfc = v instanceof HTMLVideoElement && 'requestVideoFrameCallback' in v
    let id = 0, vivo = true
    const passo = () => {
      if (!vivo) return
      if (trecho.a != null && trecho.b != null && trecho.b > trecho.a && (v.currentTime >= trecho.b || v.currentTime < trecho.a - 0.05)) v.currentTime = trecho.a
      if (controles) setT(v.currentTime)
      id = rvfc ? (v as HTMLVideoElement).requestVideoFrameCallback(passo) : requestAnimationFrame(passo)
    }
    passo()
    // parado e mexendo na barra: o quadro novo chama o passo; o seeked garante o número certo
    const seek = () => { if (controles) setT(v.currentTime) }
    v.addEventListener('seeked', seek)
    return () => { vivo = false; v.removeEventListener('seeked', seek); if (rvfc) (v as HTMLVideoElement).cancelVideoFrameCallback(id); else cancelAnimationFrame(id) }
  }, [ehVideo, trecho, video, controles])

  useEffect(() => { if (video.current) video.current.playbackRate = vel }, [vel, video, url])

  const v = () => video.current
  const play = () => { const x = v(); if (!x) return; if (x.paused) x.play(); else x.pause() }
  const passo = tipo === 'audio' ? 0.5 : QUADRO   // som: ← → andam meio segundo
  const quadro = (d: number) => { const x = v(); if (!x) return; x.pause(); x.currentTime = Math.max(0, Math.min(x.duration || 0, x.currentTime + d * passo)) }
  const mudaVel = (d: number) => setVel((s) => VELOCIDADES[Math.max(0, Math.min(VELOCIDADES.length - 1, VELOCIDADES.indexOf(s) + d))])
  const proxZoom = () => setZoom((z) => ZOOMS[(ZOOMS.indexOf(z) + 1) % ZOOMS.length])

  useEffect(() => {
    if (!atalhos) return
    const tecla = (e: KeyboardEvent) => {
      if (digitando(e) || e.ctrlKey || e.metaKey || e.altKey) return
      const k = e.key.toLowerCase()
      const acoes: Record<string, () => void> = {
        z: proxZoom, b: () => setFundo((f) => (f + 1) % FUNDOS.length),
        ...(ehVideo ? {
          ' ': play, arrowleft: () => quadro(-1), arrowright: () => quadro(1), '[': () => mudaVel(-1), ']': () => mudaVel(1),
          i: () => setTrecho((s) => ({ ...s, a: v()?.currentTime ?? null })), o: () => setTrecho((s) => ({ ...s, b: v()?.currentTime ?? null })),
          l: () => setTrecho({ a: null, b: null }),
        } : {}),
      }
      if (acoes[k]) { e.preventDefault(); acoes[k]() }
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  })

  const caixa = `relative mx-auto w-full overflow-hidden rounded-md border border-borda ${grande ? 'max-h-[calc(var(--area)-20rem)]' : 'max-h-[56vh]'}`
  const prop = medido ?? aspecto
  const midia = 'size-full object-contain transition-transform duration-150'
  const estilo = { transform: `scale(${zoom})`, transformOrigin: origem }
  const mira = (e: MouseEvent<HTMLElement>) => {
    if (zoom === 1) return
    const r = e.currentTarget.getBoundingClientRect()
    setOrigem(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`)
  }

  return (
    <div className="flex flex-col gap-2">
      {tipo === 'audio' ? (
        // som: cartão largo (sem caixa de imagem); o mesmo controle de tempo do vídeo logo abaixo
        <div className="flex items-center gap-3 rounded-md border border-borda bg-chao p-3">
          <button onClick={play} aria-label={tocando ? 'Pausar' : 'Tocar'} title="Espaço"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-osso text-lg text-noite hover:bg-osso-2">{tocando ? '❚❚' : '▶'}</button>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold"><span aria-hidden className="mr-1.5 text-osso-2">{simbolo}</span>{nome}</span>
            <span className="hud text-apagado">{seg(dur)} · {vel}×</span>
          </span>
          <audio ref={video as RefObject<HTMLAudioElement>} src={url} preload="auto" loop
            onPlay={() => setTocando(true)} onPause={() => setTocando(false)} onLoadedMetadata={(e) => { setDur(e.currentTarget.duration); setTocando(!e.currentTarget.paused) }} />
        </div>
      ) : (
        <div className={caixa} style={{ background: FUNDOS[fundo].css, aspectRatio: String(prop) }} onMouseMove={mira} onDoubleClick={proxZoom} title="Duplo clique: zoom (Z)">
          {tipo === 'video' ? (
            <video ref={video as RefObject<HTMLVideoElement>} src={url} className={midia} style={estilo} autoPlay loop muted playsInline
              onPlay={() => setTocando(true)} onPause={() => setTocando(false)}
              onLoadedMetadata={(e) => { setDur(e.currentTarget.duration); medir(e.currentTarget.videoWidth, e.currentTarget.videoHeight) }} />
          ) : (
            <img src={url} alt={nome} className={midia} style={estilo} onLoad={(e) => medir(e.currentTarget.naturalWidth, e.currentTarget.naturalHeight)} />
          )}
          {zoom > 1 && <span className="hud absolute right-2 top-2 rounded bg-noite/80 px-1.5 py-0.5 text-[0.625rem] text-osso">{zoom}×</span>}
        </div>
      )}

      {ehVideo && controles && (
        <>
          {/* linha do tempo com o trecho e as marcas das anotações */}
          <div className="relative h-6">
            {dur > 0 && trecho.a != null && (
              <span className="absolute top-2 h-2 rounded bg-alerta/40" style={{ left: `${(trecho.a / dur) * 100}%`, width: `${(((trecho.b ?? dur) - trecho.a) / dur) * 100}%` }} />
            )}
            {dur > 0 && marcas.map((m, k) => (
              <button key={k} title={`${seg(m.tempo)} · ${m.titulo}`} onClick={() => { const x = v(); if (x) { x.pause(); x.currentTime = m.tempo } }}
                className="absolute top-0 h-6 w-1.5 -translate-x-1/2 rounded-sm" style={{ left: `${(m.tempo / dur) * 100}%`, background: m.cor }} />
            ))}
            <input type="range" min={0} max={dur || 1} step={QUADRO} value={t} aria-label={tipo === 'audio' ? 'Posição do som' : 'Posição do vídeo'}
              onChange={(e) => { const x = v(); if (x) { x.pause(); x.currentTime = Number(e.target.value) } }}
              className="absolute inset-x-0 top-1.5 w-full accent-[var(--color-osso)]" />
          </div>
          <div className="flex flex-wrap items-center gap-1">
            <button onClick={play} className={botao()} title="Espaço" aria-label={tocando ? 'Pausar' : 'Tocar'}>{tocando ? '❚❚' : '▶'}</button>
            <button onClick={() => quadro(-1)} className={botao()} title={tipo === 'audio' ? 'Meio segundo antes (←)' : 'Quadro anterior (←)'} aria-label={tipo === 'audio' ? 'Meio segundo antes' : 'Quadro anterior'}>◀|</button>
            <button onClick={() => quadro(1)} className={botao()} title={tipo === 'audio' ? 'Meio segundo depois (→)' : 'Próximo quadro (→)'} aria-label={tipo === 'audio' ? 'Meio segundo depois' : 'Próximo quadro'}>|▶</button>
            <span className="px-1 font-mono text-[0.6875rem] text-osso-2">{seg(t)} / {seg(dur)}</span>
            <span className="mx-1 h-4 w-px bg-borda" />
            {VELOCIDADES.map((s) => <button key={s} onClick={() => setVel(s)} className={botao(vel === s)} title="[ e ] mudam a velocidade">{s}×</button>)}
            <span className="mx-1 h-4 w-px bg-borda" />
            <button onClick={() => setTrecho((s) => ({ ...s, a: v()?.currentTime ?? null }))} className={botao(trecho.a != null)} title="Início do trecho em loop (I)">A</button>
            <button onClick={() => setTrecho((s) => ({ ...s, b: v()?.currentTime ?? null }))} className={botao(trecho.b != null)} title="Fim do trecho em loop (O)">B</button>
            {trecho.a != null && <button onClick={() => setTrecho({ a: null, b: null })} className={botao()} title="Tirar o trecho (L)">✕</button>}
          </div>
        </>
      )}
      {controles && tipo !== 'audio' && <div className="flex flex-wrap items-center gap-1">
        {ZOOMS.map((z) => <button key={z} onClick={() => setZoom(z)} className={botao(zoom === z)} title="Zoom (Z ou duplo clique); o mouse escolhe o ponto">{z === 1 ? 'Inteiro' : `${z}×`}</button>)}
        <span className="mx-1 h-4 w-px bg-borda" />
        {FUNDOS.map((f, k) => <button key={f.id} onClick={() => setFundo(k)} className={botao(fundo === k)} title="Fundo (B)">{f.nome}</button>)}
      </div>}
    </div>
  )
}
