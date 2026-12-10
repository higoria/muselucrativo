import {
  BookOpen, CalendarDays, ClipboardList, ListChecks, MessageCircle,
  Plane, Search, ShoppingBasket, ShoppingCart, Sparkles,
} from 'lucide-react'
import { site } from './site'

export const routineTasks = [
  'Organize seus compromissos da semana',
  'Divida tarefas grandes em pequenos passos',
  'Monte um plano de estudos',
  'Rascunhe mensagens do dia a dia',
]

export const planningTasks = [
  'Planeje refeições e listas de compras',
  'Compare preços e condições',
  'Monte um roteiro de viagem',
  'Escolha um programa para o fim de semana',
]

export const pillars = [
  { verb: 'Organize sua rotina', art: 'flow', description: 'Passe ao Muse seus compromissos e tarefas. Peça um plano para a semana com prioridades e espaço para imprevistos.' },
  { verb: 'Faça escolhas com calma', art: 'radar', description: 'Diga o que procura e quanto pode gastar. Peça uma comparação lado a lado antes de escolher o que comprar.' },
  { verb: 'Planeje seus próximos dias', art: 'growth', description: 'Descreva seus horários e preferências para rascunhar um cardápio, um roteiro de viagem ou um plano de estudos.' },
] as const

export const strategies = [
  { title: 'Organize sua semana', icon: CalendarDays, art: 'growth', description: 'Transforme compromissos e pendências em um plano por dia, com tempo reservado para o que é mais importante.' },
  { title: 'Compare antes de comprar', icon: Search, art: 'radar', description: 'Diga o que você precisa e peça uma comparação de preço, frete e características que você possa conferir.' },
  { title: 'Monte um roteiro de viagem', icon: Plane, art: 'signal', description: 'Informe destino, datas e orçamento para montar um roteiro por dia com sugestões de deslocamento.' },
  { title: 'Faça a lista do mercado', icon: ShoppingBasket, art: 'tiles', description: 'Parta das refeições que você quer fazer e peça uma lista por categoria, considerando o que já tem em casa.' },
  { title: 'Monte um plano de estudos', icon: BookOpen, art: 'bars', description: 'Passe o conteúdo da prova e os horários disponíveis para organizar blocos de estudo e revisões.' },
  { title: 'Prepare um checklist', icon: ListChecks, art: 'flow', description: 'Divida uma mudança, uma viagem ou uma tarefa de casa em passos claros, na ordem em que precisa fazer.' },
  { title: 'Escreva mensagens do dia a dia', icon: MessageCircle, art: 'chat', description: 'Peça ajuda para avisar sobre um atraso, confirmar um compromisso ou escrever um convite no seu tom.' },
  { title: 'Encontre ideias para o fim de semana', icon: Sparkles, art: 'layers', description: 'Combine o tempo disponível, o orçamento e os gostos de quem vai com você para montar uma lista de opções.' },
] as const

export const guideContents = [
  'Passo a passo para acessar o Muse e fazer seu primeiro pedido.',
  'Exemplos de comandos para rotina, compras, viagens e estudos.',
  'Orientações para adaptar os pedidos e revisar as respostas.',
]

export const faq = [
  { question: 'O que eu recebo ao comprar?', answer: 'Você recebe um guia digital em PDF com orientações para começar a usar o Muse e exemplos de comandos para tarefas do dia a dia.' },
  { question: 'Como eu recebo e leio o guia?', answer: 'Após a aprovação do pagamento, confira as instruções de acesso no e-mail usado na compra. Você pode consultar o PDF no celular, tablet ou computador.' },
  { question: 'O pagamento é mensal?', answer: `O guia tem pagamento único de ${site.priceLabel}.` },
  { question: 'Como eu acesso o Muse?', answer: 'Você acessa o Muse pelos canais da Meta, como o aplicativo ou muse.ai. A compra dá acesso ao guia em PDF. A Meta define a disponibilidade dos recursos e eventuais custos do Muse.' },
  { question: 'Posso começar do zero?', answer: 'Sim. O guia foi pensado para quem está começando. Escolha uma tarefa da sua rotina, use um exemplo de comando e adapte o pedido à sua situação.' },
  { question: 'Como funciona o reembolso?', answer: 'Você tem 7 dias para exercer o direito de arrependimento. Consulte as instruções em Política de Reembolso, no rodapé.' },
]

export const demos = [
  {
    name: 'Rotina', icon: ClipboardList,
    prompt: 'Organize minha semana usando esta lista de compromissos e tarefas. Escolha três prioridades, agrupe o que posso fazer junto e deixe intervalos livres.',
    steps: ['Lendo os compromissos', 'Separando tarefas e horários', 'Identificando prioridades', 'Distribuindo as tarefas pelos dias', 'Reservando intervalos'],
    deliverable: 'Um plano da semana com prioridades, blocos de tempo e intervalos livres.',
  },
  {
    name: 'Compras', icon: ShoppingCart,
    prompt: 'Compare estas três opções de fone para usar no transporte. Considere meu orçamento, a duração da bateria e o preço com frete. Mostre as fontes que você consultou.',
    steps: ['Lendo o orçamento e os critérios', 'Identificando as opções', 'Comparando as características', 'Organizando preço e frete', 'Listando fontes para conferência'],
    deliverable: 'Uma comparação lado a lado para você conferir os preços e decidir qual opção faz sentido.',
  },
  {
    name: 'Viagens', icon: Plane,
    prompt: 'Monte um roteiro de dois dias em Curitiba dentro de [orçamento]. Sugira atrações próximas umas das outras, estime o tempo de deslocamento e inclua um plano para chuva.',
    steps: ['Lendo destino, duração e orçamento', 'Agrupando atrações por região', 'Estimando deslocamentos', 'Organizando o roteiro por dia', 'Preparando uma alternativa para chuva'],
    deliverable: 'Um roteiro de dois dias com atrações agrupadas, deslocamentos e opções em caso de chuva.',
  },
]
