import type { Metadata } from 'next'
import Link from 'next/link'
import { Seta } from '@/componentes/icones'
import { Revelar } from '@/componentes/revelar'

// Página de venda do kit "Fábrica de Shorts". URL provisória e fora do índice até o lançamento.
export const metadata: Metadata = {
  title: 'Fábrica de Shorts — o sistema por trás do Manual Zomboid',
  description: 'O método e os arquivos que produzem os vídeos do Manual Zomboid, adaptáveis para qualquer jogo ou nicho.',
  robots: { index: false, follow: false },
}

// Trocar pelo link do checkout (Kiwify/Hotmart) quando existir.
const CHECKOUT: string | null = null
const PRECO = { de: '97', por: '47', lote: '29,90' }

const ETAPAS = [
  { n: '01', t: 'Pauta', d: 'Como escolher o tema que segura até o fim: banco de ideias, gancho nos 2 primeiros segundos e calendário por rede.' },
  { n: '02', t: 'Fatos conferidos', d: 'O sistema de “validado × rascunho”: nada vai ao ar sem fonte. É o que dá autoridade ao canal em qualquer nicho.' },
  { n: '03', t: 'Roteiro', d: 'Modelo de roteiro de 45–60 s com marcação de cena, e os prompts de IA que transformam fatos em texto falado.' },
  { n: '04', t: 'Voz', d: 'Voz de IA com as configurações exatas que usamos, voz provisória grátis para prévia e checagem de tempo.' },
  { n: '05', t: 'Cena e animação', d: 'Cenas 3D e painéis animados em código, com personagem fixo e cenários travados: o canal fica com cara própria.' },
  { n: '06', t: 'Render e capa', d: 'Render em um clique que se ajusta ao seu PC, prévia leve antes do final e capas no mesmo padrão sempre.' },
  { n: '07', t: 'Publicação', d: 'Título, descrição e texto por rede (YouTube, TikTok, Instagram), horários e a planilha de status dos vídeos.' },
]

const ENTREGA = [
  ['PDF do método', '≈ 80 páginas. As 7 etapas, com prints, exemplos reais e checklists de cada vídeo.'],
  ['Kit de modelos', 'Roteiro, ficha de episódio, tabela de fatos, padrão de capa e planilha de calendário, prontos para copiar.'],
  ['Pacote de prompts', 'Os prompts e instruções de IA que organizam pauta, roteiro, revisão e textos de post.'],
  ['Projeto inicial', 'A base do pipeline (cena + narração + render) com um episódio de exemplo para você trocar pelo seu jogo.'],
  ['Atualizações', 'Toda melhoria do método entra no kit. Comprou uma vez, recebe as próximas versões.'],
] as const

const PARA = ['Quem quer começar um canal de Shorts sobre um jogo (ou qualquer nicho) sem aparecer.', 'Quem já posta, mas leva um dia inteiro por vídeo.', 'Quem quer um visual próprio em vez de clipe de gameplay repetido.']
const NAO = ['Quem procura fórmula de ficar rico com canal.', 'Quem não quer abrir o computador e mexer em arquivos.']

const FAQ = [
  ['Serve para outro jogo ou nicho?', 'Sim. O método não depende do Zomboid: troque os fatos, os modelos e o personagem. O exemplo do kit usa o Zomboid só porque é o nosso canal.'],
  ['Preciso saber programar?', 'Não para seguir o método e os modelos. Para a parte de animação em código, o PDF vai passo a passo e os prompts de IA fazem o pesado.'],
  ['Preciso de PC forte?', 'Não. O render se ajusta ao hardware; em PC fraco ele só demora mais.'],
  ['Tem custo além do kit?', 'Pode ter: voz de IA e assinatura de IA são opcionais e pagas por fora. O kit mostra a alternativa grátis de cada uma.'],
  ['Por que tão barato?', 'Porque a ideia não é lucro: o valor paga o custo de produzir os vídeos do canal e mantém as dicas grátis para todo mundo.'],
  ['E se eu não gostar?', '7 dias de garantia pela plataforma de pagamento. Pediu, recebe de volta.'],
] as const

function Comprar({ grande }: { grande?: boolean }) {
  const cls = `botao botao-sangue ${grande ? '!min-h-[3.4rem] !px-7 text-base' : ''}`
  return CHECKOUT
    ? <a href={CHECKOUT} target="_blank" rel="noopener" className={cls}>Quero o kit por R$ {PRECO.lote} <Seta /></a>
    : <span aria-disabled="true" className={cls}>Abre em breve</span>
}

export default function Oficina() {
  return (
    <main className="relative overflow-hidden">
      {/* Abertura */}
      <section className="relative border-b border-white/[.05] pb-20 pt-28 sm:pb-28 sm:pt-36">
        <div aria-hidden className="absolute -left-40 -top-40 -z-10 size-[40rem] rounded-full bg-chama/[.08] blur-3xl" />
        <div aria-hidden className="absolute -right-40 top-40 -z-10 size-[32rem] rounded-full bg-sangue/[.07] blur-3xl" />
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <div>
            <p data-revelar className="hud flex items-center gap-3 text-alerta"><span className="size-2 rounded-full bg-alerta shadow-[0_0_10px] shadow-alerta" />Kit + método · lote de lançamento</p>
            <h1 data-revelar className="titulo mt-5 text-[clamp(2.8rem,8vw,5.6rem)]">Fábrica de <span className="text-sangue">Shorts.</span></h1>
            <p data-revelar className="mt-6 max-w-xl text-lg leading-relaxed text-osso-2 sm:text-xl">O sistema inteiro que produz os vídeos do Manual Zomboid: da pauta ao post. Adaptável para <strong className="text-osso">qualquer jogo ou nicho</strong>.</p>
            <div data-revelar className="mt-9 flex flex-wrap items-center gap-4">
              <Comprar grande />
              <a href="#entrega" className="botao botao-contorno">Ver o que vem</a>
            </div>
            <p data-revelar className="mt-5 text-sm text-apagado">Pagamento único · acesso imediato · 7 dias de garantia</p>
          </div>
          {/* Cartão de preço estilo HUD */}
          <div data-revelar className="relative rounded-3xl border border-white/10 bg-[linear-gradient(160deg,#1c1b1e,#101012)] p-7 shadow-[0_40px_80px_-40px_rgba(0,0,0,.9)] sm:p-9">
            <p className="hud text-apagado">Preço de lançamento</p>
            <p className="mt-4 flex items-end gap-3"><span className="text-xl text-apagado line-through">R$ {PRECO.por}</span><span className="font-mono text-6xl font-extrabold tracking-tight text-osso">R$&nbsp;{PRECO.lote}</span></p>
            <p className="mt-2 text-sm text-osso-2">Só para o primeiro lote. Depois, R$ {PRECO.por}.</p>
            <ul className="mt-7 space-y-3 border-t border-white/[.07] pt-6">
              {ENTREGA.map(([t]) => <li key={t} className="flex items-center gap-3 text-[.95rem] font-semibold"><span className="grid size-5 place-items-center rounded bg-vivo/15 font-mono text-xs text-vivo">✓</span>{t}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* Números */}
      <section aria-label="Em números" className="border-b border-white/[.05] bg-[#0d0d0f]">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-white/[.06] px-4 sm:px-6 md:grid-cols-4 md:divide-x">
          {[['7', 'etapas do método'], ['30+', 'episódios feitos com ele'], ['1 clique', 'para renderizar'], ['0', 'aparições na câmera']].map(([n, r]) => (
            <div key={r} data-revelar className="px-2 py-9 md:px-8"><dt className="sr-only">{r}</dt><dd><span className="block font-mono text-3xl font-extrabold sm:text-4xl">{n}</span><span className="mt-1 block text-sm text-apagado">{r}</span></dd></div>
          ))}
        </dl>
      </section>

      {/* Etapas */}
      <section aria-labelledby="etapas-t" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p data-revelar className="hud flex items-center gap-3 text-apagado"><span className="text-sangue">01</span><span className="h-px w-8 bg-white/15" />O método</p>
          <h2 id="etapas-t" data-revelar className="titulo mt-3 text-[clamp(2.1rem,5.5vw,3.6rem)]">Da ideia ao post, <span className="text-sangue">sem improviso.</span></h2>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-borda bg-borda sm:grid-cols-2 lg:grid-cols-4">
            {ETAPAS.map((e, i) => (
              <li key={e.n} data-revelar style={{ ['--atraso' as string]: `${i * 60}ms` }} className="group relative bg-chao p-6 transition-colors hover:bg-chao-2">
                <span className="font-mono text-sm font-extrabold text-sangue">{e.n}</span>
                <h3 className="mt-4 text-xl font-extrabold tracking-tight">{e.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-osso-2">{e.d}</p>
              </li>
            ))}
            <li className="flex flex-col justify-end bg-[linear-gradient(135deg,#2a1216,#151012)] p-6">
              <p className="hud text-sangue">Resultado</p>
              <p className="mt-3 text-xl font-extrabold leading-tight">Um vídeo com cara de canal grande, toda semana.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* Entrega */}
      <section id="entrega" aria-labelledby="entrega-t" className="scroll-mt-16 border-y border-white/[.05] bg-[#0d0d0f] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <p data-revelar className="hud flex items-center gap-3 text-apagado"><span className="text-sangue">02</span><span className="h-px w-8 bg-white/15" />O que você recebe</p>
            <h2 id="entrega-t" data-revelar className="titulo mt-3 text-[clamp(2.1rem,5.5vw,3.6rem)]">Tudo que a gente <span className="text-sangue">usa.</span></h2>
            <p data-revelar className="mt-6 max-w-md text-lg leading-relaxed text-osso-2">Não é teoria de curso: são os mesmos arquivos que rodam o canal, limpos e explicados.</p>
          </div>
          <ul className="grid gap-3">
            {ENTREGA.map(([t, d], i) => (
              <li key={t} data-revelar style={{ ['--atraso' as string]: `${i * 70}ms` }} className="cartao flex gap-5 p-6">
                <span className="font-mono text-sm font-extrabold text-alerta">{String(i + 1).padStart(2, '0')}</span>
                <div><h3 className="text-lg font-extrabold">{t}</h3><p className="mt-1 text-sm leading-relaxed text-osso-2">{d}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Para quem */}
      <section aria-labelledby="para-t" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p data-revelar className="hud flex items-center gap-3 text-apagado"><span className="text-sangue">03</span><span className="h-px w-8 bg-white/15" />Para quem é</p>
          <h2 id="para-t" data-revelar className="titulo mt-3 text-[clamp(2.1rem,5.5vw,3.6rem)]">Sem <span className="text-sangue">promessa milagrosa.</span></h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            <div data-revelar className="rounded-2xl border border-vivo/25 bg-vivo/[.04] p-7">
              <p className="hud text-vivo">É para você se</p>
              <ul className="mt-5 space-y-3">{PARA.map((x) => <li key={x} className="flex gap-3 text-osso-2"><span className="text-vivo">✓</span>{x}</li>)}</ul>
            </div>
            <div data-revelar className="rounded-2xl border border-sangue/25 bg-sangue/[.04] p-7">
              <p className="hud text-sangue">Não é para você se</p>
              <ul className="mt-5 space-y-3">{NAO.map((x) => <li key={x} className="flex gap-3 text-osso-2"><span className="text-sangue">✕</span>{x}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* Por que é barato */}
      <section aria-labelledby="porque-t" className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div data-revelar className="relative overflow-hidden rounded-3xl border border-alerta/20 bg-[linear-gradient(135deg,#221a0c,#121110_60%)] p-8 sm:p-12">
            <div aria-hidden className="absolute -right-20 -top-20 size-80 rounded-full bg-alerta/15 blur-3xl" />
            <p className="hud text-alerta">Por que R$ {PRECO.lote}?</p>
            <h2 id="porque-t" className="mt-4 max-w-3xl text-[clamp(1.6rem,3.6vw,2.4rem)] font-extrabold leading-tight tracking-tight">Cada kit vendido paga voz, render e IA dos próximos vídeos. As dicas do canal continuam <span className="text-alerta">grátis para todo mundo.</span></h2>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-t" className="border-t border-white/[.05] bg-[#0d0d0f] py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p data-revelar className="hud flex items-center gap-3 text-apagado"><span className="text-sangue">04</span><span className="h-px w-8 bg-white/15" />Dúvidas</p>
          <h2 id="faq-t" data-revelar className="titulo mt-3 text-[clamp(2.1rem,5.5vw,3.2rem)]">Perguntas <span className="text-sangue">comuns.</span></h2>
          <div className="mt-10 divide-y divide-white/[.07] border-y border-white/[.07]">
            {FAQ.map(([p, r]) => (
              <details key={p} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">{p}<span className="font-mono text-sangue transition-transform group-open:rotate-45">+</span></summary>
                <p className="mt-3 leading-relaxed text-osso-2">{r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Fechamento */}
      <section className="py-20 text-center sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 data-revelar className="titulo text-[clamp(2.4rem,6vw,4rem)]">Seu canal. <span className="text-sangue">Nosso sistema.</span></h2>
          <p data-revelar className="mx-auto mt-5 max-w-lg text-lg text-osso-2">R$ {PRECO.lote} no lote de lançamento. Uma vez só.</p>
          <div data-revelar className="mt-8 flex justify-center"><Comprar grande /></div>
          <p className="mt-10 text-xs text-apagado">Dúvidas antes de comprar? Chama no <Link href="/#discord" className="underline">Discord</Link>.</p>
        </div>
      </section>
      <Revelar />
    </main>
  )
}
