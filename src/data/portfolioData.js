export const PROFILE = {
  name: 'Frederico Goulart Abreu',
  headline: 'Gestão, Tecnologia e Inovação.',
  summary:
    'Profissional com mais de 7 anos de experiência administrativa e em atendimento, em formação em Desenvolvimento de Sistemas no Senac Minas e apaixonado por tecnologia e construção de soluções inovadoras.',
  about:
    'Atuo desde novembro de 2021 como Auxiliar de secretaria escolar na FIEMG, com foco em atendimento, organização de processos administrativos e suporte em rotinas operacionais. Antes disso, atuei por mais de dois anos como Atendente de telemarketing ativo na AeC Contact Center, na operação TIM BKO. Sou graduado em Gestão de Recursos Humanos pela UNOPAR e mantenho certificações complementares em primeiros socorros, informática e finanças. Atualmente estou migrando para a área de tecnologia: curso Técnico em Desenvolvimento de Sistemas no Senac Minas (conclusão prevista em 2027), aplicando a experiência administrativa e a visão de processos que já construí a novos projetos em programação e desenvolvimento de software.',
  quote: 'Construindo soluções para um futuro melhor.',
  badges: [
    'Em transição de carreira para tecnologia',
    'PCD · CID F70 — Deficiência Intelectual Leve',
  ],
  pills: ['Desenvolvimento de Sistemas', 'Gestão', 'Inovação'],
  stats: [
    { value: '7+', label: 'Anos de experiência' },
    { value: '2027', label: 'Conclusão do Técnico' },
    { value: 'FGA', label: 'Projetos próprios' },
    { value: '3', label: 'Idiomas (PT, EN, ES)' },
  ],
};

export const PRODUTOS = [
  {
    id: 'fredtech-scholarium',
    title: 'FREDTECH Scholarium',
    desc: 'Sistema de Gestão Acadêmica moderno para instituições de ensino, com controle de alunos, turmas e rotinas escolares.',
    highlights: [
      'Painel acadêmico intuitivo para secretarias e gestores',
      'Organização centralizada de matrículas, notas e frequência',
      'Interface web responsiva focada em produtividade escolar',
    ],
    tech: ['React', 'JavaScript', 'CSS3', 'Vercel'],
    cta: 'Acessar demonstração',
    tag: 'Educação',
    color: '#0078D7',
    gradient: 'linear-gradient(135deg, #0a4fa3 0%, #0095ff 100%)',
    emoji: '🎓',
    url: 'https://fredtechscholarium.vercel.app/',
  },
  {
    id: 'fredtech-oraculum',
    title: 'FREDTECH ORACULUM®',
    desc: 'Plataforma e assistente de Inteligência Artificial conversacional da FREDTECH para produtividade e automação.',
    highlights: [
      'Atendimento inteligente com suporte a voz e comandos rápidos',
      'Interface futurista de alta legibilidade em modo escuro',
      'Arquitetura web ágil pronta para múltiplos fluxos de IA',
    ],
    tech: ['React', 'IA Generativa', 'Web Speech API', 'Vercel'],
    cta: 'Abrir demonstração',
    tag: 'Inteligência Artificial',
    color: '#0B8A8F',
    gradient: 'linear-gradient(135deg, #062847 0%, #00b8ae 100%)',
    emoji: '🤖',
    url: 'https://ia-chi-ten.vercel.app/',
  },
  {
    id: 'fredtech-pdflex',
    title: 'CONVERSIO · PDFlex',
    desc: 'Suíte online completa para conversão e manipulação de arquivos PDF, imagens e documentos sem instalar programas.',
    highlights: [
      'Conversão prática entre PDF, imagens e formatos de escritório',
      'Experiência direta no navegador com foco em agilidade',
      'Ideal para rotinas administrativas e estudantis',
    ],
    tech: ['JavaScript', 'HTML5', 'CSS3', 'PDF Tools'],
    cta: 'Acessar ferramenta',
    tag: 'Utilitários PDF',
    color: '#7A30B8',
    gradient: 'linear-gradient(135deg, #4b1d8c 0%, #9b4dff 100%)',
    emoji: '📄',
    url: 'https://pdflexfredtech.vercel.app/',
  },
  {
    id: 'hubtrack',
    title: 'HubTrack CRM',
    desc: 'Sistema de Gestão de Clientes (CRM) para acompanhamento de leads, atendimentos e funil comercial.',
    highlights: [
      'Cadastro e acompanhamento estruturado de clientes e contatos',
      'Visualização clara de status e histórico de atendimento',
      'Código aberto hospedado no GitHub e publicado na Vercel',
    ],
    tech: ['JavaScript', 'React', 'CRM', 'Vercel'],
    cta: 'Abrir CRM ao vivo',
    tag: 'CRM & Gestão',
    color: '#0B8A5F',
    gradient: 'linear-gradient(135deg, #07593d 0%, #10b981 100%)',
    emoji: '📊',
    url: 'https://hubtrack-indol.vercel.app',
    repoUrl: 'https://github.com/FREDTECHSYSTEMS/hubtrack',
  },
  {
    id: 'nexus-2',
    title: 'Nexus 2',
    desc: 'Plataforma web moderna do ecossistema Nexus / FREDTECH com design responsivo e navegação fluida.',
    highlights: [
      'Interface moderna orientada a componentes e layout limpo',
      'Estrutura pensada para escalar serviços digitais da holding',
      'Deploy contínuo integrado ao GitHub e Vercel',
    ],
    tech: ['HTML5', 'CSS3', 'UI Design', 'Vercel'],
    cta: 'Acessar Nexus',
    tag: 'Web App',
    color: '#2563EB',
    gradient: 'linear-gradient(135deg, #173485 0%, #3b82f6 100%)',
    emoji: '🌐',
    url: 'https://nexus-2-two.vercel.app',
    repoUrl: 'https://github.com/FREDTECHSYSTEMS/Nexus-2',
  },
  {
    id: 'pizzaria-bela-napoli',
    title: 'Pizzaria Bela Napoli',
    desc: 'Site institucional e cardápio digital responsivo desenvolvido para experiência rápida de pedidos.',
    highlights: [
      'Cardápio digital claro e responsivo para celular e desktop',
      'Identidade visual temática voltada à conversão de pedidos',
      'Carregamento leve em HTML e CSS puro',
    ],
    tech: ['HTML5', 'CSS3', 'Responsivo', 'Vercel'],
    cta: 'Ver demonstração',
    tag: 'Web · Food',
    color: '#C94B14',
    gradient: 'linear-gradient(135deg, #8a2807 0%, #ea580c 100%)',
    emoji: '🍕',
    url: 'https://pizzaria-bela-napoli.vercel.app',
    repoUrl: 'https://github.com/FREDTECHSYSTEMS/Pizzaria-Bela-Napoli',
  },
  {
    id: 'pizzaria-mvc',
    title: 'Pizzaria MVC (Python)',
    desc: 'Sistema de pedidos e gestão para pizzaria estruturado em arquitetura Model-View-Controller com Python.',
    highlights: [
      'Separação clara de camadas seguindo o padrão MVC',
      'Lógica de cadastro, pedidos e controle operacional em Python',
      'Projeto prático de formação em Desenvolvimento de Sistemas',
    ],
    tech: ['Python', 'Arquitetura MVC', 'Back-end'],
    cta: 'Ver código',
    tag: 'Python · MVC',
    color: '#C97B00',
    gradient: 'linear-gradient(135deg, #7a4800 0%, #f59e0b 100%)',
    emoji: '🐍',
    url: 'https://github.com/FREDTECHSYSTEMS/pizzaria-mvc',
    repoUrl: 'https://github.com/FREDTECHSYSTEMS/pizzaria-mvc',
  },
  {
    id: 'footsim',
    title: 'Footsim',
    desc: 'Jogo simulador de futebol para navegador com foco em lógica de partidas e interatividade.',
    highlights: [
      'Simulação dinâmica de partidas direto no navegador',
      'Lógica de pontuação, eventos e placar em tempo real',
      'Projeto criativo explorando game design na web',
    ],
    tech: ['HTML5', 'JavaScript', 'Game Logic'],
    cta: 'Ver código',
    tag: 'Game · Esporte',
    color: '#10893E',
    gradient: 'linear-gradient(135deg, #0a5226 0%, #22c55e 100%)',
    emoji: '⚽',
    url: 'https://github.com/FREDTECHSYSTEMS/Footsim',
    repoUrl: 'https://github.com/FREDTECHSYSTEMS/Footsim',
  },
  {
    id: 'rpg',
    title: 'RPG FREDTECH',
    desc: 'Jogo de RPG interativo desenvolvido para web com mecânicas de exploração e progressão.',
    highlights: [
      'Sistema de turnos, atributos e narrativa interativa',
      'Construído em tecnologias web leves sem dependências pesadas',
      'Código aberto disponível no GitHub',
    ],
    tech: ['HTML5', 'JavaScript', 'CSS3', 'RPG'],
    cta: 'Ver código',
    tag: 'Game · RPG',
    color: '#3B4FD9',
    gradient: 'linear-gradient(135deg, #252b80 0%, #6366f1 100%)',
    emoji: '⚔️',
    url: 'https://github.com/FREDTECHSYSTEMS/rpg',
    repoUrl: 'https://github.com/FREDTECHSYSTEMS/rpg',
  },
];

export const FEATURED_SYSTEMS = [
  { name: 'Portal FREDTECH', url: 'https://site-fredtechsystems.vercel.app/' },
  { name: 'FREDTECH Scholarium', url: 'https://fredtechscholarium.vercel.app/' },
  { name: 'FREDTECH ORACULUM®', url: 'https://ia-chi-ten.vercel.app/' },
  { name: 'CONVERSIO · PDFlex', url: 'https://pdflexfredtech.vercel.app/' },
  { name: 'HubTrack CRM', url: 'https://hubtrack-indol.vercel.app' },
  { name: 'Todos os repositórios no GitHub', url: 'https://github.com/FREDTECHSYSTEMS?tab=repositories' },
];

export const HOLDINGS = [
  {
    tag: 'Tecnologia',
    title: 'Nexus Tech & Entertainment',
    meta: 'Tecnologia · Sistemas · Games · Inovação',
    desc: 'Desenvolvimento de software e aplicações, cloud computing, sistemas corporativos (ERP/CRM), inteligência artificial, jogos e e-sports.',
  },
  {
    tag: 'Talentos & Criatividade',
    title: 'VerteX',
    meta: 'Talentos · Criatividade · Crescimento',
    desc: 'Recrutamento e seleção, branding e marketing digital, consultoria estratégica e transformação digital, unindo pessoas, criatividade e negócios.',
  },
  {
    tag: 'Impacto social',
    title: 'Frederico Goulart Abreu Foundation',
    meta: 'Educação · Cultura · Tecnologia social',
    desc: 'Frente social da holding, voltada a educação, cultura, tecnologia social, capacitação profissional e projetos humanitários.',
  },
  {
    tag: 'Finanças',
    title: 'FGA Finances',
    meta: 'Gestão · Planejamento · Investimentos',
    desc: 'Gestão e planejamento financeiro, controladoria, gestão patrimonial, investimentos, M&A, valuation e planejamento tributário.',
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'Rotinas administrativas',
    items: [
      { name: 'Atendimento ao público', pct: 90 },
      { name: 'Organização de processos', pct: 85 },
      { name: 'Rotinas administrativas', pct: 88 },
    ],
  },
  {
    title: 'Tecnologia · em formação',
    items: [
      { name: 'Lógica de programação', pct: 55 },
      { name: 'Desenvolvimento web', pct: 45 },
      { name: 'Informática & suporte técnico', pct: 80 },
    ],
  },
  {
    title: 'Gestão & idiomas',
    items: [
      { name: 'Recursos Humanos', pct: 80 },
      { name: 'Português (nativo)', pct: 100 },
      { name: 'Inglês (leitura)', pct: 40 },
      { name: 'Espanhol (leitura)', pct: 40 },
    ],
  },
];

export const EXPERIENCES = [
  {
    when: 'Nov 2021 — o momento',
    duration: '5 anos',
    role: 'Auxiliar de secretaria escolar',
    org: 'FIEMG · Tempo integral',
    loc: 'Pouso Alegre, Minas Gerais, Brasil · No local',
    bullets: [
      'Atendimento ao cliente com foco na resolução eficiente de demandas',
      'Organização de processos administrativos e controle de informações',
      'Suporte em rotinas operacionais, garantindo agilidade e precisão',
      'Desenvolvimento de habilidades analíticas e resolução de problemas',
    ],
  },
  {
    when: 'Jul 2019 — Nov 2021',
    duration: '2 anos 5 meses',
    role: 'Atendente de telemarketing ativo',
    org: 'AeC Contact Center · Meio período',
    loc: 'Belo Horizonte e Região',
    desc: 'Atuação na operação TIM BKO, realizando atendimento ativo com foco em suporte operacional, tratativas administrativas e acompanhamento de processos internos. Experiência em contato com clientes, atualização de sistemas, organização de informações, apoio às demandas da operação e cumprimento de metas de qualidade e produtividade.',
    bullets: [
      'Atendimento ativo e suporte ao cliente',
      'Atualização e conferência de dados em sistema',
      'Apoio administrativo e operacional',
      'Acompanhamento de protocolos e demandas internas',
      'Organização de processos e informações',
      'Foco em qualidade no atendimento e resolução de solicitações',
    ],
  },
];

export const EDUCATION = [
  {
    tag: 'Técnico · Em andamento',
    title: 'Técnico em Desenvolvimento de Sistemas',
    meta: 'Senac Minas · Set 2025 – Jun 2027',
    desc: 'Formação prática voltada ao planejamento, desenvolvimento, teste e manutenção de softwares para web, desktop e dispositivos móveis, alinhada às demandas do mercado.',
  },
  {
    tag: 'Graduação · Concluído',
    title: 'Curso Superior de Tecnologia (CST) em Gestão de Recursos Humanos',
    meta: 'UNOPAR · Fev 2021 – Dez 2022',
    desc: 'Formação em gestão de pessoas, desenvolvimento organizacional, recrutamento e seleção, treinamento, comunicação corporativa e legislação trabalhista. Desenvolvimento de competências em organização administrativa, trabalho em equipe e apoio à gestão de pessoas.',
  },
  {
    tag: 'Curso de qualificação · Aprovado',
    title: 'Assistente Financeiro',
    meta: 'Instituto Federal de Educação, Ciência e Tecnologia do Sul de Minas Gerais · Jul 2020 – Out 2020',
    desc: 'Curso técnico com foco em rotinas e processos financeiros.',
  },
  {
    tag: 'Ensino médio',
    title: 'Ensino Médio',
    meta: 'Escola Estadual Professora Maria Coutinho · 2015',
  },
  {
    tag: 'Curso de qualificação',
    title: 'Programador Web',
    meta: 'Instituto Federal de Educação, Ciência e Tecnologia do Sul de Minas Gerais · Abr 2014 – Jul 2014',
  },
  {
    tag: 'Curso de qualificação',
    title: 'Operador de Computador',
    meta: 'Instituto Federal de Educação, Ciência e Tecnologia do Sul de Minas Gerais · Set 2013 – Nov 2013',
  },
];

export const CERTIFICATIONS = [
  {
    tag: 'Certificação',
    title: 'Primeiros Socorros',
    meta: 'Certificado',
    desc: 'Inclui certificação pela Lei Lucas de Primeiros Socorros.',
  },
];

export const ACHIEVEMENTS = [
  'Formação superior concluída em Gestão de Recursos Humanos.',
  'Quatro certificações complementares em primeiros socorros, informática e finanças.',
  'Mais de sete anos de experiência em atendimento ao público e suporte administrativo.',
  'Em transição de carreira para tecnologia, cursando Técnico em Desenvolvimento de Sistemas com conclusão prevista para 2027.',
  'Objetivo de longo prazo: estruturar uma holding composta por 4 empresas.',
];

export const CONTACTS = [
  {
    label: 'E-mail',
    value: 'fgoulartabreu@outlook.com',
    action: 'Enviar mensagem',
    href: 'mailto:fgoulartabreu@outlook.com',
    external: false,
  },
  {
    label: 'WhatsApp',
    value: '(31) 99766-1377',
    action: 'Conversar no WhatsApp',
    href: 'https://wa.me/5531997661377',
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'Frederico Goulart Abreu',
    action: 'Ver perfil',
    href: 'https://www.linkedin.com/in/fredericogoulartabreupcd/',
    external: true,
  },
  {
    label: 'GitHub',
    value: 'FREDTECHSYSTEMS',
    action: 'Ver repositórios',
    href: 'https://github.com/FREDTECHSYSTEMS?tab=repositories',
    external: true,
  },
  {
    label: 'Região',
    value: 'Contagem, Minas Gerais',
    action: 'Disponível para viagens de trabalho',
    href: null,
    external: false,
  },
];

export const WINDOWS_CONFIG = {
  perfil: {
    id: 'perfil',
    title: 'Meu Perfil — Frederico Goulart Abreu',
    shortTitle: 'Meu Perfil',
    address: 'C:\\Frederico\\Meu Perfil',
    icon: 'computer',
    defaultSize: { width: 760, height: 530 },
    defaultPos: { x: 115, y: 24 },
  },
  produtos: {
    id: 'produtos',
    title: 'FGA Holding — Nossos Produtos',
    shortTitle: 'FGA Produtos',
    address: 'C:\\FGA Holding\\Produtos',
    icon: 'folder',
    defaultSize: { width: 740, height: 500 },
    defaultPos: { x: 155, y: 50 },
  },
  holding: {
    id: 'holding',
    title: 'FGA Holdings — Ecossistema Empresarial',
    shortTitle: 'FGA Holdings',
    address: 'C:\\FGA Holding\\Empresas',
    icon: 'network',
    defaultSize: { width: 700, height: 470 },
    defaultPos: { x: 190, y: 76 },
  },
  experiencia: {
    id: 'experiencia',
    title: 'Experiência Profissional',
    shortTitle: 'Experiência',
    address: 'C:\\Frederico\\Experiência Profissional',
    icon: 'briefcase',
    defaultSize: { width: 690, height: 490 },
    defaultPos: { x: 140, y: 44 },
  },
  formacao: {
    id: 'formacao',
    title: 'Formação Acadêmica & Certificações',
    shortTitle: 'Formação',
    address: 'C:\\Frederico\\Formação e Certificações',
    icon: 'education',
    defaultSize: { width: 710, height: 500 },
    defaultPos: { x: 175, y: 60 },
  },
  habilidades: {
    id: 'habilidades',
    title: 'Propriedades do Sistema — Habilidades',
    shortTitle: 'Habilidades',
    address: 'Painel de Controle\\Habilidades',
    icon: 'skills',
    defaultSize: { width: 660, height: 470 },
    defaultPos: { x: 210, y: 68 },
  },
  contato: {
    id: 'contato',
    title: 'FGA Mail — Contato & Suporte',
    shortTitle: 'Contato',
    address: 'FGA OS\\Contato',
    icon: 'mail',
    defaultSize: { width: 640, height: 450 },
    defaultPos: { x: 220, y: 74 },
  },
  assistente: {
    id: 'assistente',
    title: 'FRED-BOT — Assistente FGA OS',
    shortTitle: 'FRED-BOT',
    address: 'FGA OS\\FRED-BOT',
    icon: 'assistant',
    defaultSize: { width: 560, height: 490 },
    defaultPos: { x: 320, y: 42 },
  },
};
