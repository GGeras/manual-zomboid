import type { Metadata } from 'next'
import { PaginaTexto } from '@/componentes/pagina-texto'
import { CONFIG, discord, imagensNoR2 } from '@/config/publico'

export const metadata: Metadata = { title: 'Privacidade', robots: { index: false } }

export default function Privacidade() {
  return (
    <PaginaTexto rotulo="Legal" titulo="Privacidade">
      <p>Coletamos o mínimo para a Comunidade funcionar, de acordo com a LGPD.</p>
      <h2>O que guardamos</h2>
      <ul><li>Da conta: nome de usuário, nome de exibição, e-mail (não aparece no site; serve para entrar e recuperar a senha) e a senha, guardada embaralhada (ninguém vê, nem a equipe).</li><li>O que você posta: tópicos, respostas, mensagens do chat, imagens, foto do perfil, votos, avaliações que você dá a outros sobreviventes e denúncias. Quem você avaliou não aparece para os outros; só a equipe vê. Apagar a conta apaga suas mensagens do chat, suas avaliações e as imagens que você enviou.</li><li>Visitas a perfis: com conta, quando você abre o perfil de alguém, o dono vê seu @ e quando foi (só a última visita, por 90 dias). Sem conta, nada é registrado.</li><li>Erros de login por e-mail: um código embaralhado do e-mail e do IP, por até um dia, para barrar tentativas em massa.</li><li>Registros técnicos de acesso pelo tempo exigido pelo Marco Civil da Internet.</li></ul>
      <h2>O que não fazemos</h2>
      <ul><li>Não vendemos dados. Não usamos cookies de propaganda.</li><li>As imagens que você sobe são recomprimidas no seu navegador: dados escondidos (como a localização da foto) são apagados antes do envio.</li><li>A medição de visitas é nossa, sem cookie e sem guardar IP: o navegador recebe só um número aleatório, e guardamos a página vista, de que site você veio, o tipo de aparelho e navegador, idioma, fuso horário, tempo na página e até onde rolou. Serve só para saber o que funciona no site e some em 400 dias. Se o navegador pede &quot;não rastrear&quot;, nada é medido.</li></ul>
      <h2>Onde fica</h2>
      <p>{imagensNoR2 ? 'Banco de dados no Supabase e imagens no Cloudflare R2.' : 'Banco de dados e imagens no Supabase.'}</p>
      <h2>Seus direitos</h2>
      <p>Você pode ver, corrigir e apagar seus dados, e apagar a conta a qualquer momento. {CONFIG.legal.emailContato ? <>Pedidos: <a href={`mailto:${CONFIG.legal.emailContato}`}>{CONFIG.legal.emailContato}</a>.</> : <>Pedidos: {discord.convite ? <a href={discord.convite}>nosso Discord</a> : 'nosso Discord'}, ou apague a conta direto no seu perfil.</>}</p>
    </PaginaTexto>
  )
}
