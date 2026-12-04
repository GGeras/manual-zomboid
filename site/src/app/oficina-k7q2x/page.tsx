import type { Metadata } from 'next'
import Link from 'next/link'
import { Seta } from '@/componentes/icones'
import { Revelar } from '@/componentes/revelar'
import { FATOS } from '@/lib/conteudo'

// Página de venda do kit "Fábrica de Shorts". URL provisória e fora do índice até o lançamento.
export const metadata: Metadata = {
  title: 'Fábrica de Shorts — crie vídeos com IA do zero, com fatos conferidos',
  description: 'Configure Claude + ElevenLabs passo a passo e monte seu projeto de vídeos com IA: roteiro, voz e um banco de fatos conferidos que deixa cada vídeo mais barato e mais confiável.',
  robots: { index: false, follow: false },
}

// Trocar pelo link do checkout (Kiwify/Hotmart) quando existir.
const CHECKOUT: string | null = null
const PRECO = { de: '97', por: '47', lote: '29,90' }

const ETAPAS = [
  { n: '01', t: 'Do zero', d: 'Contas, instalação e o primeiro “oi” do Claude no seu computador. Nada de termo técnico sem explicação.' },
  { n: '02', t: 'Configurar o Claude', d: 'O arquivo de regras do projeto, as pastas e as instruções que fazem a IA trabalhar do seu jeito, todo dia.' },
  { n: '03', t: 'Banco de fatos', d: 'Você confirma cada dado uma vez. Ele fica salvo com fonte e vira matéria-prima de todos os próximos roteiros.' },
  { n: '04', t: 'Roteiro', d: 'A IA escreve a partir só do que foi confirmado e cruza os fatos entre si. Sem inventar, sem “alucinação”.' },
  { n: '05', t: 'Voz no ElevenLabs', d: 'Escolha de voz, configurações exatas e como gastar menos crédito testando com voz grátis antes.' },
  { n: '06', t: 'Vídeo', d: 'Cena, textos animados e render a partir do roteiro. Prévia leve primeiro, final só quando aprovar.' },
  { n: '07', t: 'Economia de token', d: 'Como organizar o projeto para a IA ler pouco e acertar muito. Cada vídeo sai mais barato que o anterior.' },
]

const ENTREGA = [
  ['Guia de configuração', 'Claude + ElevenLabs do zero, com print de cada tela. Feito para quem nunca configurou nada.'],
  ['Projeto pronto para copiar', 'Pastas, arquivo de regras da IA e modelos de roteiro já montados. Você só troca o tema.'],
  ['Banco de fatos', 'A planilha e as regras de “confirmado × rascunho” que fazem a IA nunca inventar dado.'],
  ['Pacote de prompts', 'Os pedidos certos para pauta, roteiro, revisão, voz e texto de post, testados no nosso canal.'],
  ['Atualizações', 'Mudou o Claude ou o ElevenLabs? O guia é atualizado e você recebe de novo, sem pagar.'],
] as const

const PARA = ['Quem quer criar vídeos com IA mas não sabe nem por onde começar.', 'Quem já testou IA e recebeu roteiro genérico ou com informação errada.', 'Quem quer um projeto que melhora sozinho com o tempo, em vez de começar do zero a cada vídeo.']
const NAO = ['Quem procura fórmula de ficar rico com canal.', 'Quem quer vídeo pronto sem conferir nenhuma informação.']

const FAQ = [
  ['Nunca usei IA para isso. Consigo?', 'Sim, é para você. O guia começa na criação das contas e vai tela por tela até o primeiro vídeo.'],
  ['Serve para qualquer nicho?', 'Sim: jogo, curiosidade, história, finanças, receita... O método é o mesmo; muda só o tema dos fatos.'],
  ['O que é esse “banco de fatos”?', 'Uma lista de informações que você confirmou, cada uma com a fonte. A IA só escreve a partir dela. Quanto mais vídeos, maior o banco, e mais rápido e barato fica o próximo roteiro.'],
  ['Preciso pagar Claude e ElevenLabs?', 'Para usar de verdade, sim, são assinaturas à parte. O guia mostra como começar no plano mais barato e gastar o mínimo de crédito.'],
  ['Preciso saber programar?', 'Não. Você copia o projeto pronto e conversa com a IA em português.'],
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
            <p data-revelar className="hud flex items-center gap-3 text-alerta"><span className="size-2 rounded-full bg-alerta shadow-[0_0_10px] shadow-alerta" />Claude + ElevenLabs · do zero</p>
            <h1 data-revelar className="titulo mt-5 text-[clamp(2.8rem,8vw,5.6rem)]">Fábrica de <span className="text-sangue">Shorts.</span></h1>
            <p data-revelar className="mt-6 max-w-xl text-lg leading-relaxed text-osso-2 sm:text-xl">Configure a IA do zero e monte seu projeto de vídeos com <strong className="text-osso">roteiro, voz e fatos conferidos</strong>. Cada dado que você confirma fica salvo, e cada vídeo sai melhor e mais barato que o anterior.</p>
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
          {[['0', 'experiência necessária'], ['2', 'ferramentas: Claude + ElevenLabs'], [String(Object.keys(FATOS).length), 'fatos no nosso banco hoje'], ['0', 'dados inventados']].map(([n, r]) => (
            <div key={r} data-revelar className="px-2 py-9 md:px-8"><dt className="sr-only">{r}</dt><dd><span className="block font-mono text-3xl font-extrabold sm:text-4xl">{n}</span><span className="mt-1 block text-sm text-apagado">{r}</span></dd></div>
          ))}
        </dl>
      </section>

      {/* Etapas */}
      <section aria-labelledby="etapas-t" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p data-revelar className="hud flex items-center gap-3 text-apagado"><span className="text-sangue">01</span><span className="h-px w-8 bg-white/15" />O método</p>
          <h2 id="etapas-t" data-revelar className="titulo mt-3 text-[clamp(2.1rem,5.5vw,3.6rem)]">Do zero ao vídeo, <span className="text-sangue">sem chute.</span></h2>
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
              <p className="mt-3 text-xl font-extrabold leading-tight">Um projeto que fica mais esperto a cada vídeo.</p>
            </li>
          </ol>
        </div>
      </section>

      {/* Diferencial: o banco de fatos que cresce */}
      <section aria-labelledby="banco-t" className="relative overflow-hidden border-t border-white/[.05] py-20 sm:py-28">
        <div aria-hidden className="absolute -right-40 top-10 -z-10 size-[34rem] rounded-full bg-vivo/[.05] blur-3xl" />
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p data-revelar className="hud flex items-center gap-3 text-apagado"><span className="text-vivo">★</span><span className="h-px w-8 bg-white/15" />O diferencial</p>
            <h2 id="banco-t" data-revelar className="titulo mt-3 text-[clamp(2.1rem,5.5vw,3.6rem)]">Confirme uma vez. <span className="text-vivo">Use para sempre.</span></h2>
            <p data-revelar className="mt-6 max-w-lg text-lg leading-relaxed text-osso-2">IA solta inventa dado e gasta token relendo tudo. Aqui, você confirma cada informação uma vez, com a fonte, e ela fica salva no projeto. Os próximos roteiros cruzam esses fatos: <strong className="text-osso">menos pesquisa, menos token, mais qualidade.</strong></p>
          </div>
          <ol data-revelar className="grid gap-3">
            {[
              ['Vídeo 1', 'Você confirma 10 fatos novos.', 10, 'Pesquisa do zero'],
              ['Vídeo 5', 'Metade dos fatos já está no banco.', 45, 'IA cruza fatos antigos'],
              ['Vídeo 20', 'Quase tudo já foi confirmado.', 90, 'Roteiro em minutos, gasto mínimo'],
            ].map(([v, d, pct, r]) => (
              <li key={v as string} className="cartao p-5">
                <div className="flex items-baseline justify-between gap-4"><p className="font-mono text-sm font-extrabold text-vivo">{v}</p><p className="text-xs text-apagado">{r}</p></div>
                <p className="mt-2 font-bold">{d}</p>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10" aria-hidden><div className="h-full rounded-full bg-vivo" style={{ width: `${pct}%` }} /></div>
              </li>
            ))}
            <li className="text-xs text-apagado">Ilustração do efeito, não promessa de número.</li>
          </ol>
        </div>
      </section>

      {/* Entrega */}
      <section id="entrega" aria-labelledby="entrega-t" className="scroll-mt-16 border-y border-white/[.05] bg-[#0d0d0f] py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <p data-revelar className="hud flex items-center gap-3 text-apagado"><span className="text-sangue">02</span><span className="h-px w-8 bg-white/15" />O que você recebe</p>
            <h2 id="entrega-t" data-revelar className="titulo mt-3 text-[clamp(2.1rem,5.5vw,3.6rem)]">A configuração <span className="text-sangue">pronta.</span></h2>
            <p data-revelar className="mt-6 max-w-md text-lg leading-relaxed text-osso-2">É a mesma configuração que roda o Manual Zomboid, limpa e explicada para quem está começando.</p>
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
          <h2 data-revelar className="titulo text-[clamp(2.4rem,6vw,4rem)]">Sua ideia. <span className="text-sangue">Com IA de verdade.</span></h2>
          <p data-revelar className="mx-auto mt-5 max-w-lg text-lg text-osso-2">R$ {PRECO.lote} no lote de lançamento. Uma vez só.</p>
          <div data-revelar className="mt-8 flex justify-center"><Comprar grande /></div>
          <p className="mt-10 text-xs text-apagado">Dúvidas antes de comprar? Chama no <Link href="/#discord" className="underline">Discord</Link>.</p>
        </div>
      </section>
      <Revelar />
    </main>
  )
}
