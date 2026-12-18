export const supportedLanguages = ['en', 'pt']
export const defaultLanguage = 'en'

export function getLanguageFromUrl() {
  const lang = new URLSearchParams(window.location.search).get('lang')
  return supportedLanguages.includes(lang) ? lang : null
}

export function getLanguageForLocale(locale) {
  try {
    const parsed = new Intl.Locale(locale)
    return parsed.language === 'pt' && parsed.region === 'BR' ? 'pt' : defaultLanguage
  } catch {
    return defaultLanguage
  }
}

export function detectPreferredLanguage() {
  const urlLanguage = getLanguageFromUrl()
  if (urlLanguage) return urlLanguage
  return getLanguageForLocale(navigator.languages?.[0] ?? navigator.language)
}

export function setLanguageInUrl(language, { replace = false } = {}) {
  const url = new URL(window.location.href)
  url.searchParams.set('lang', language)
  window.history[replace ? 'replaceState' : 'pushState']({}, '', `${url.pathname}${url.search}${url.hash}`)
}

const en = {
  meta: { languageMenu: 'Change language', loading: 'Loading...' },
  nav: { home: 'Home', about: 'About', projects: 'Projects', contact: 'Contact' },
  theme: { label: 'Color theme', light: 'Light', dark: 'Dark' },
  common: { resume: 'Resume', email: 'Email', github: 'View on GitHub', allRepositories: 'All repositories', portrait: 'Portrait of José Luiz', education: 'Education', contact: 'Contact', contactButton: 'Get in touch', technologies: 'Technologies I work with', roles: 'Data Engineer · Backend Developer · AI Engineer', specialties: 'Python Developer · Java Developer · Full-Stack Developer' },
  home: {
    title: 'Hi, I’m José Luiz.',
    intro: 'I develop backend and web applications, APIs, data pipelines and automations using Python, JavaScript, Flutter and database systems.',
    projectsButton: 'View projects',
    featured: 'Selected project',
    allProjects: 'All projects',
    experience: 'Experience',
    fullProfile: 'Full profile',
    about: 'About me',
    aboutText: 'I work across web and backend development, artificial intelligence, system integrations and automation. My main tools are Python, JavaScript, Flutter and databases. I focus on maintainable architecture, performance and practical implementation.',
    contactText: 'I’m open to opportunities in software development, backend systems, data and automation.',
  },
  groupTitles: { programming: 'Programming languages', backend: 'Backend frameworks', frontend: 'Frontend & mobile', dataLibraries: 'Data & automation libraries', databases: 'Databases & persistence', cloud: 'Cloud & DevOps', dataPlatforms: 'Data platforms', machineLearning: 'AI & machine learning', aiLibraries: 'AI libraries & platforms', developmentTools: 'Development tools', aiTools: 'AI tools & assistants', games: 'Game development' },
  projects: {
    intro: 'A selection of my work in developer tooling, web automation, mobile applications and real-time systems.',
    other: 'Other projects',
    items: {
      'agent-runner': { category: 'Developer tooling · Open source', description: 'A local-first orchestrator for coding agents. Manages project backlogs, persistent memory, task execution, verification and recovery across Claude Code, Codex and other CLI agents.' },
      'image-scraper': { category: 'Web automation · Personal project', description: 'A web application for collecting, organizing, previewing and downloading images from a website.' },
      'portuguese-game': { category: 'Mobile game · Academic project', description: 'An educational mobile game with Portuguese quizzes for interactive learning.' },
      'real-time-chat': { category: 'Real-time application · Practice project', description: 'A JavaScript chat application that uses WebSockets for instant message exchange.' },
    },
  },
  profile: {
    summaryTitle: 'Professional summary',
    summary: [
      'My work covers web, backend and AI applications using Python, Java, JavaScript and database systems. I develop applications, APIs, automation and data flows with a focus on performance, clean architecture, service organization and maintainability.',
      'I connect user interfaces with backend services, databases, integrations and automated workflows. I value organized code, clear documentation and technologies that make applications easier to maintain and extend.',
      'I also work on system integrations, process automation and data organization to reduce repetitive tasks, improve how people use applications and make information easier to access.',
    ],
    skillsTitle: 'Skills',
    skillGroups: [
      { title: 'Languages', items: ['Python', 'Java', 'JavaScript', 'Dart', 'C++'] },
      { title: 'Frameworks', items: ['Spring', 'Django', 'Flask', 'React', 'Flutter'] },
      { title: 'Data', items: ['PostgreSQL', 'Pandas'] },
    ],
    workTitle: 'Work experience',
    certificationsTitle: 'Certifications',
    activities: 'Activities and projects',
    certifications: [
      { title: 'Python Basic to Advanced + RPA', subject: 'Python', date: 'Started 2026' },
      { title: 'Complete Artificial Intelligence Training', subject: 'AI & Machine Learning', date: 'Started 2025' },
      { title: 'Python Fundamentals for Data Analysis and Data Science', subject: 'Data Science', date: 'Started 2024' },
    ],
  },
  experience: [
    { title: 'Data Engineer', company: 'Freelancer', date: 'Feb – Aug 2026', home: ['Built data pipelines and automations for processing and analysis.', 'Created ETL/ELT solutions with Python, SQL and orchestration tools.', 'Implemented scalable data flows focused on performance, reliability and data quality.'], detail: ['Modeled and implemented event-driven pipelines for data processing and movement.', 'Built ingestion routines with validation, cleaning and standardization for analytical environments.', 'Integrated multiple data sources with reliability and traceability in mind.', 'Structured optimized data flows for analytical applications and BI systems.'] },
    { title: 'Mobile Developer', company: 'Cognita', profileCompany: 'Indie', date: 'Apr – May 2026', home: ['Designed a mobile architecture for personal organization, performance and usability.', 'Implemented productivity features focused on efficiency and ease of use.'], detail: ['Designed and developed a mobile application for structured personal information management.', 'Implemented a persistence layer for efficient storage and fast data retrieval.', 'Developed data manipulation features with full CRUD operations.', 'Optimized the application for low latency and smooth interaction.'] },
  ],
  education: [
    { title: 'Systems Analysis and Development', school: 'UniCesumar', degree: 'Technologist', date: 'Mar 2025 – Jul 2027 (expected)', subjects: ['Software engineering', 'APIs', 'Databases', 'Web development'], activities: ['Deepening knowledge in systems development, software architecture and web applications.'] },
    { title: 'Systems Development', school: 'IEEM', degree: 'Technical diploma', date: 'Feb 2022 – Dec 2024', subjects: ['Front-end', 'Databases', 'Mobile development', 'Programming logic'], activities: ['Developed an educational Portuguese learning app.', 'Created a banking app for personal finance.'] },
  ],
  contact: {
    intro: 'I’m open to software development opportunities, especially in web projects, automation, data engineering and multiplatform applications.',
    direct: 'Connect with me', form: 'Send an email', fullName: 'Full name', namePlaceholder: 'Your name', email: 'Email', emailPlaceholder: 'you@example.com', message: 'Message', messagePlaceholder: 'Write your message…', submit: 'Send email', subject: 'Contact request', greeting: 'Hi José,', messageIntro: 'I found your portfolio and would like to start a conversation.', closing: 'Best regards,',
  },
}

const pt = {
  meta: { languageMenu: 'Alterar idioma', loading: 'Carregando...' },
  nav: { home: 'Início', about: 'Sobre', projects: 'Projetos', contact: 'Contato' },
  theme: { label: 'Tema de cores', light: 'Claro', dark: 'Escuro' },
  common: { resume: 'Currículo', email: 'E-mail', github: 'Ver no GitHub', allRepositories: 'Todos os repositórios', portrait: 'Retrato de José Luiz', education: 'Formação', contact: 'Contato', contactButton: 'Entrar em contato', technologies: 'Tecnologias com que trabalho', roles: 'Engenheiro de Dados · Desenvolvedor Backend · Engenheiro de IA', specialties: 'Desenvolvedor Python · Desenvolvedor Java · Desenvolvedor Full-Stack' },
  home: {
    title: 'Olá, sou José Luiz.',
    intro: 'Desenvolvo aplicações web e backend, APIs, pipelines de dados e automações com Python, JavaScript, Flutter e bancos de dados.',
    projectsButton: 'Ver projetos', featured: 'Projeto em destaque', allProjects: 'Todos os projetos', experience: 'Experiência', fullProfile: 'Perfil completo', about: 'Sobre mim',
    aboutText: 'Trabalho com desenvolvimento web e backend, inteligência artificial, integração de sistemas e automação. Minhas principais ferramentas são Python, JavaScript, Flutter e bancos de dados. Meu foco está em arquitetura sustentável, desempenho e implementação prática.',
    contactText: 'Estou aberto a oportunidades em desenvolvimento de software, sistemas backend, dados e automação.',
  },
  groupTitles: { programming: 'Linguagens de programação', backend: 'Frameworks backend', frontend: 'Frontend e mobile', dataLibraries: 'Bibliotecas de dados e automação', databases: 'Bancos de dados e persistência', cloud: 'Cloud e DevOps', dataPlatforms: 'Plataformas de dados', machineLearning: 'IA e aprendizado de máquina', aiLibraries: 'Bibliotecas e plataformas de IA', developmentTools: 'Ferramentas de desenvolvimento', aiTools: 'Ferramentas e assistentes de IA', games: 'Desenvolvimento de jogos' },
  projects: {
    intro: 'Uma seleção de meus projetos em ferramentas de desenvolvimento, automação web, aplicativos móveis e sistemas em tempo real.',
    other: 'Outros projetos',
    items: {
      'agent-runner': { category: 'Ferramentas de desenvolvimento · Código aberto', description: 'Orquestrador local de agentes de programação. Gerencia backlogs, memória persistente, execução, verificação e recuperação de tarefas com Claude Code, Codex e outros agentes CLI.' },
      'image-scraper': { category: 'Automação web · Projeto pessoal', description: 'Aplicação web para coletar, organizar, visualizar e baixar imagens de um site.' },
      'portuguese-game': { title: 'Jogo Educacional de Português', category: 'Jogo mobile · Projeto acadêmico', description: 'Jogo educacional para celular com quizzes de português para aprendizado interativo.' },
      'real-time-chat': { title: 'Chat em Tempo Real', category: 'Aplicação em tempo real · Projeto prático', description: 'Aplicação de chat em JavaScript que utiliza WebSockets para troca instantânea de mensagens.' },
    },
  },
  profile: {
    summaryTitle: 'Resumo profissional',
    summary: [
      'Trabalho com aplicações web, backend e inteligência artificial usando Python, Java, JavaScript e bancos de dados. Desenvolvo aplicações, APIs, automações e fluxos de dados com foco em desempenho, arquitetura limpa, organização de serviços e manutenção.',
      'Integro interfaces com serviços backend, bancos de dados, integrações e fluxos automatizados. Valorizo código organizado, documentação clara e tecnologias que facilitam a manutenção e evolução de aplicações.',
      'Também trabalho com integração de sistemas, automação de processos e organização de dados para reduzir tarefas repetitivas, melhorar a experiência de uso e facilitar o acesso a informações.',
    ],
    skillsTitle: 'Habilidades',
    skillGroups: [
      { title: 'Linguagens', items: ['Python', 'Java', 'JavaScript', 'Dart', 'C++'] },
      { title: 'Frameworks', items: ['Spring', 'Django', 'Flask', 'React', 'Flutter'] },
      { title: 'Dados', items: ['PostgreSQL', 'Pandas'] },
    ],
    workTitle: 'Experiência profissional', certificationsTitle: 'Certificações', activities: 'Atividades e projetos',
    certifications: [
      { title: 'Python Básico ao Avançado + RPA', subject: 'Python', date: 'Início em 2026' },
      { title: 'Formação Completa em Inteligência Artificial', subject: 'IA e aprendizado de máquina', date: 'Início em 2025' },
      { title: 'Fundamentos de Python para Análise de Dados e Data Science', subject: 'Ciência de dados', date: 'Início em 2024' },
    ],
  },
  experience: [
    { title: 'Engenheiro de Dados', company: 'Freelancer', date: 'Fev – Ago 2026', home: ['Construção de pipelines de dados e automações para processamento e análise.', 'Criação de soluções ETL/ELT com Python, SQL e ferramentas de orquestração.', 'Implementação de fluxos de dados escaláveis com foco em desempenho, confiabilidade e qualidade.'], detail: ['Modelagem e implementação de pipelines orientados a eventos para processamento e movimentação de dados.', 'Rotinas de ingestão com validação, limpeza e padronização para ambientes analíticos.', 'Integração de múltiplas fontes de dados com foco em confiabilidade e rastreabilidade.', 'Estruturação de fluxos otimizados para aplicações analíticas e sistemas de BI.'] },
    { title: 'Desenvolvedor Mobile', company: 'Cognita', profileCompany: 'Indie', date: 'Abr – Mai 2026', home: ['Desenvolvimento de arquitetura mobile para organização pessoal, desempenho e usabilidade.', 'Implementação de funcionalidades de produtividade com foco em eficiência e facilidade de uso.'], detail: ['Desenvolvimento de aplicação móvel para gerenciamento estruturado de informações pessoais.', 'Implementação de camada de persistência para armazenamento eficiente e recuperação rápida de dados.', 'Desenvolvimento de funcionalidades de manipulação de dados com operações CRUD completas.', 'Otimização para baixa latência e interação fluida.'] },
  ],
  education: [
    { title: 'Análise e Desenvolvimento de Sistemas', school: 'UniCesumar', degree: 'Tecnólogo', date: 'Mar 2025 – Jul 2027 (previsto)', subjects: ['Engenharia de software', 'APIs', 'Bancos de dados', 'Desenvolvimento web'], activities: ['Aprofundamento em desenvolvimento de sistemas, arquitetura de software e aplicações web.'] },
    { title: 'Desenvolvimento de Sistemas', school: 'IEEM', degree: 'Técnico', date: 'Fev 2022 – Dez 2024', subjects: ['Front-end', 'Bancos de dados', 'Desenvolvimento mobile', 'Lógica de programação'], activities: ['Desenvolvimento de aplicativo educacional para aprendizado de português.', 'Criação de aplicativo bancário para finanças pessoais.'] },
  ],
  contact: { intro: 'Estou aberto a oportunidades de desenvolvimento de software, especialmente em projetos web, automação, engenharia de dados e aplicações multiplataforma.', direct: 'Conecte-se comigo', form: 'Envie um e-mail', fullName: 'Nome completo', namePlaceholder: 'Seu nome', email: 'E-mail', emailPlaceholder: 'voce@exemplo.com', message: 'Mensagem', messagePlaceholder: 'Escreva sua mensagem…', submit: 'Enviar e-mail', subject: 'Solicitação de contato', greeting: 'Olá José,', messageIntro: 'Encontrei seu portfólio e gostaria de conversar.', closing: 'Atenciosamente,' },
}

export const translations = { en, pt }

export function getTranslations(language) {
  return translations[language] ?? translations[defaultLanguage]
}
