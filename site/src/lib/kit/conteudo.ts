// Conteúdo do kit "Fábrica de Shorts" (trilha do Abrigo + arquivos). O `id` da aula é o que fica salvo no progresso: não renomear.
export type Aula = { id: string; t: string; tipo: 'vídeo' | 'leitura' | 'prática'; min: number }
export type Dia = { n: number; nome: string; meta: string; aulas: Aula[] }
export type Arquivo = { nome: string; ext: string; peso: string; cor: string; caminho: string | null } // caminho no bucket 'kit'; null = ainda não subiu

export const DIAS: Dia[] = [
  { n: 1, nome: 'Montar o abrigo', meta: 'Contas criadas e o Claude rodando no seu computador.', aulas: [
    { id: 'boas-vindas', t: 'Boas-vindas: como o projeto funciona', tipo: 'vídeo', min: 5 },
    { id: 'contas', t: 'Criar as contas: Claude e ElevenLabs', tipo: 'prática', min: 10 },
    { id: 'instalar', t: 'Instalar o Claude e abrir o projeto pronto', tipo: 'prática', min: 15 },
  ] },
  { n: 2, nome: 'Ensinar a IA', meta: 'Claude configurado com as regras do seu canal.', aulas: [
    { id: 'nicho', t: 'Escolher o nicho e o tom do canal', tipo: 'leitura', min: 8 },
    { id: 'regras-ia', t: 'O arquivo de regras: o “manual” da sua IA', tipo: 'vídeo', min: 12 },
    { id: 'pastas', t: 'Pastas do projeto: onde cada coisa mora', tipo: 'prática', min: 10 },
  ] },
  { n: 3, nome: 'Juntar suprimentos', meta: 'Primeiros fatos confirmados e salvos com fonte.', aulas: [
    { id: 'confirmado-rascunho', t: 'Confirmado × rascunho: a regra de ouro', tipo: 'vídeo', min: 8 },
    { id: 'confirmar-fato', t: 'Confirmar um fato com a IA, passo a passo', tipo: 'prática', min: 20 },
    { id: 'banco-fatos', t: 'Seu banco de fatos: 10 primeiros itens', tipo: 'prática', min: 25 },
  ] },
  { n: 4, nome: 'Escrever o plano', meta: 'Primeiro roteiro feito só com fatos confirmados.', aulas: [
    { id: 'gancho', t: 'Gancho nos 2 primeiros segundos', tipo: 'vídeo', min: 9 },
    { id: 'roteiro', t: 'Pedir o roteiro certo para a IA', tipo: 'prática', min: 20 },
    { id: 'cruzar-fatos', t: 'Cruzar fatos antigos em roteiros novos', tipo: 'leitura', min: 8 },
  ] },
  { n: 5, nome: 'Dar voz', meta: 'Narração no ElevenLabs, sem desperdiçar crédito.', aulas: [
    { id: 'escolher-voz', t: 'Escolher a voz do canal', tipo: 'prática', min: 10 },
    { id: 'config-voz', t: 'Configurações de estabilidade e velocidade', tipo: 'leitura', min: 6 },
    { id: 'voz-provisoria', t: 'Testar com voz grátis antes de gastar', tipo: 'prática', min: 10 },
  ] },
  { n: 6, nome: 'Construir a cena', meta: 'Prévia do vídeo pronta.', aulas: [
    { id: 'cena', t: 'Do roteiro para a cena', tipo: 'vídeo', min: 14 },
    { id: 'previa', t: 'Prévia leve antes do final', tipo: 'prática', min: 15 },
  ] },
  { n: 7, nome: 'Transmitir', meta: 'Vídeo publicado e projeto pronto para o próximo.', aulas: [
    { id: 'publicar', t: 'Título, texto e horário por rede', tipo: 'leitura', min: 8 },
    { id: 'economia-token', t: 'Economia de token: o projeto que fica mais barato', tipo: 'vídeo', min: 10 },
    { id: 'proximo-video', t: 'Fechar o ciclo e começar o próximo', tipo: 'prática', min: 5 },
  ] },
]

export const INVENTARIO: Arquivo[] = [
  { nome: 'Guia de configuração', ext: 'PDF', peso: 'passo a passo', cor: 'text-sangue', caminho: null },
  { nome: 'Projeto pronto', ext: 'ZIP', peso: 'pastas + regras', cor: 'text-chama', caminho: null },
  { nome: 'Banco de fatos', ext: 'XLSX', peso: 'modelo', cor: 'text-vivo', caminho: null },
  { nome: 'Modelo de roteiro', ext: 'MD', peso: '1 arq.', cor: 'text-osso', caminho: null },
  { nome: 'Pacote de prompts', ext: 'MD', peso: 'pauta → post', cor: 'text-osso', caminho: null },
  { nome: 'Config. ElevenLabs', ext: 'PDF', peso: 'voz e crédito', cor: 'text-alerta', caminho: null },
  { nome: 'Calendário de posts', ext: 'XLSX', peso: '1 arq.', cor: 'text-vivo', caminho: null },
  { nome: 'Checklist do vídeo', ext: 'PDF', peso: '1 pág.', cor: 'text-sangue', caminho: null },
]

export const NOVIDADES = [
  { v: 'v1.0', t: 'Lançamento do kit.' },
]
