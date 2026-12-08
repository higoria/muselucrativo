import {
  AudioLines, BriefcaseBusiness, Camera, Crosshair, Layers3, Megaphone,
  MessageCircle, Radar, Search, Workflow,
} from 'lucide-react'

export const basic = [
  'Prompts improvisados',
  'Respostas genéricas',
  'Pautas que ficam no rascunho',
  'Pesquisas que tomam a tarde',
]

export const strategic = [
  'Pesquisar potenciais clientes',
  'Personalizar abordagens',
  'Planejar conteúdo de 30 dias',
  'Identificar tendências de mercado',
  'Organizar tarefas por prioridade',
]

export const pillars = [
  { verb: 'Crescer', art: 'growth', description: 'Transforme ideias soltas em um calendário de Reels, legendas e pautas para o Instagram.' },
  { verb: 'Vender', art: 'radar', description: 'Pesquise contatos e prepare uma mensagem personalizada para cada oportunidade.' },
  { verb: 'Automatizar', art: 'flow', description: 'Encaixe pesquisa, organização e planejamento na sua rotina com comandos reutilizáveis.' },
] as const

export const strategies = [
  { title: 'Instagram Growth', icon: Camera, art: 'growth', description: 'Revise seu perfil e planeje Reels, legendas e pautas para os próximos 30 dias.' },
  { title: 'Máquina de Prospecção', icon: Crosshair, art: 'radar', description: 'Encontre empresas, priorize contatos e prepare abordagens que façam sentido para cada cliente.' },
  { title: 'Inteligência de Mercado', icon: Radar, art: 'signal', description: 'Compare concorrentes, investigue tendências e descubra lacunas no seu nicho.' },
  { title: 'Renda Extra com IA', icon: BriefcaseBusiness, art: 'tiles', description: 'Explore serviços que você pode oferecer e prepare sua primeira proposta comercial.' },
  { title: 'Tráfego Pago Inteligente', icon: Megaphone, art: 'bars', description: 'Analise campanhas e monte novas ideias de anúncios e criativos para testar.' },
  { title: 'Seu Funcionário Digital', icon: Workflow, art: 'flow', description: 'Priorize tarefas, estruture rotinas e delegue etapas de pesquisa ao agente.' },
  { title: 'Vendas pelo WhatsApp', icon: MessageCircle, art: 'chat', description: 'Prepare roteiros para atendimento, objeções e follow-ups.' },
  { title: 'Negócios Digitais', icon: Layers3, art: 'layers', description: 'Valide ideias e estruture ofertas, infoprodutos e lançamentos.' },
] as const

export const materials = [
  { title: 'Muse Lucrativo', cover: 'Muse Lucrativo', label: 'Guia principal', art: 'core', description: 'Siga tutoriais em PDF para transformar objetivos de marketing, negócios e produtividade em tarefas para o Muse.' },
  { title: '100 Comandos Secretos do Muse', cover: '100 Comandos\nSecretos', label: 'Bônus 01', art: 'signal', description: 'Copie e adapte comandos prontos para começar pela tarefa que você tem hoje.' },
  { title: 'Máquina de Prospecção', cover: 'Máquina de\nProspecção', label: 'Bônus 02', art: 'radar', description: 'Organize os contatos que valem uma abordagem e prepare mensagens para empresas do seu nicho.' },
  { title: 'Instagram Growth', cover: 'Instagram\nGrowth', label: 'Bônus 03', art: 'growth', description: 'Preencha seu calendário de conteúdo com um plano de 30 dias para o Instagram.' },
  { title: '10 Formas de Monetizar o Muse', cover: '10 Formas de\nMonetizar', label: 'Bônus 04', art: 'bars', description: 'Explore dez ideias de serviço e decida quais fazem sentido para suas habilidades.' },
  { title: 'Biblioteca de Tarefas Inteligentes', cover: 'Tarefas\nInteligentes', label: 'Bônus 05', art: 'flow', description: 'Adapte modelos de pesquisa, planejamento e organização para as tarefas que se repetem.' },
] as const

export const faq = [
  { question: 'O que é o Muse Lucrativo?', answer: 'É um guia digital independente que ensina a aplicar o agente de IA da Meta à prospecção, ao conteúdo e à organização do trabalho.' },
  { question: 'Posso começar do zero?', answer: 'Sim. Escolha uma tarefa do seu trabalho, copie um exemplo e siga o guia para adaptar o comando. O material foi pensado para iniciantes, profissionais autônomos e quem toca um pequeno negócio.' },
  { question: 'Como recebo e acesso o material?', answer: 'A Kiwify libera os materiais após a confirmação do pagamento. Abra os PDFs no seu celular, tablet ou computador e consulte os comandos conforme precisar.' },
  { question: 'O pagamento é mensal?', answer: 'O guia e os cinco materiais complementares estão inclusos no pagamento único de R$ 27,90.' },
  { question: 'Preciso pagar para utilizar o Muse?', answer: 'Você paga pelo guia e pelos materiais complementares. A Meta define a disponibilidade, os recursos e eventuais custos do Muse.' },
  { question: 'Como o Muse pode ajudar na prospecção?', answer: 'O agente pode apoiar a pesquisa de empresas e a preparação de abordagens, conforme os recursos disponíveis na sua conta. Você revisa as sugestões e conduz o contato comercial.' },
  { question: 'Como funciona o reembolso?', answer: 'Você tem 7 dias para exercer o direito de arrependimento. Consulte as instruções em Política de Reembolso, no rodapé.' },
]

export const demos = [
  {
    name: 'Prospecção', icon: Search,
    prompt: 'Pesquise 20 empresas do segmento de estética da minha cidade que possuam presença digital e me ajude a identificar possíveis oportunidades para oferecer meus serviços.',
    steps: ['Interpretando objetivo', 'Estruturando pesquisa', 'Identificando oportunidades', 'Organizando informações', 'Preparando sugestões de abordagem'],
  },
  {
    name: 'Instagram', icon: Camera,
    prompt: 'Analise meu perfil profissional e sugira um plano de conteúdo para os próximos 30 dias, focado em aumentar as chances de alcance e engajamento.',
    steps: ['Interpretando objetivo', 'Definindo critérios para avaliar o perfil', 'Mapeando temas de conteúdo', 'Esboçando ideias de Reels', 'Estruturando o calendário editorial'],
  },
  {
    name: 'Produtividade', icon: AudioLines,
    prompt: 'Organize minhas principais tarefas comerciais da semana e me ajude a priorizar as atividades mais importantes.',
    steps: ['Interpretando objetivo', 'Agrupando tarefas comerciais', 'Definindo critérios de prioridade', 'Distribuindo tarefas pela semana', 'Preparando a rotina de execução'],
  },
]
