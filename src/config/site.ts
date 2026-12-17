export const siteConfig = {
  name: "Nordic Tech",
  tagline: "Tecnologia que simplifica o seu negócio",
  description:
    "Nordic Tech: soluções em TI para empresas e pessoas.  Gerenciamento de servidores e redes, formatação, backup, montagem de PCs para escritório e gamer, desenvolvimento de sites e sistemas web.",
  // TODO: troque pela URL real do seu site
  url: "https://www.nordictech.com.br",
  contact: {
    // WhatsApp: somente números, com DDI + DDD (ex.: 5511999999999)
    whatsappNumber: "5541987442812",
    whatsappDisplay: "(41) 98744-2812",
    whatsappMessage:
      "Olá! Vim pelo site da Nordic Tech e gostaria de um orçamento.",
    email: "contato@nordictech.com.br",
    instagram: "https://instagram.com/nordictech.gtba",
    instagramHandle: "@nordictech.gtba",
    // LinkedIn desativado por enquanto (o ícone LinkedinIcon continua em components/icons.tsx).
    // Para reativar, descomente e adicione o item em Contact.tsx e Footer.tsx.
    // linkedin: "https://www.linkedin.com/company/nordictech",
    address: "Guaratuba, PR - Brasil",
    hours:
      "Seg a Sab, 08:00 - 18:00, e plantão 24h para clientes com contrato de suporte.",
  },
};

// Link do sistema externo acessado pelo cliente (aparece no cabeçalho).
// TODO: troque pela URL real. Deixe "" para esconder o botão.
export const clientArea = {
  label: "Área do Cliente",
  url: "https://nordicdeskti.vercel.app",
};

export const whatsappLink = (
  message: string = siteConfig.contact.whatsappMessage,
) =>
  `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;

export type ServiceIcon =
  | "format"
  | "backupSmall"
  | "backupLarge"
  | "server"
  | "network"
  | "office"
  | "gamer"
  | "web"
  | "system";

export type Service = {
  id: string;
  icon: ServiceIcon;
  title: string;
  description: string;
  features: string[];
  price: string; // texto exibido
  priceNote?: string;
  highlight?: boolean;
};

// TODO: ajuste descrições e valores conforme a sua realidade.
export const services: Service[] = [
  {
    id: "formatacao-simples",
    icon: "format",
    title: "Formatação simples",
    description: "Sistema limpo, rápido e atualizado, sem dor de cabeça.",
    features: [
      "Instalação do Windows/Linux",
      "Drivers e atualizações",
      "Programas essenciais",
      "Antivírus configurado",
    ],
    price: "R$ 120,00",
    priceNote: "valor fixo",
  },
  {
    id: "formatacao-backup-50",
    icon: "backupSmall",
    title: "Formatação + Backup até 50GB",
    description: "Seus arquivos protegidos antes de qualquer formatação.",
    features: [
      "Tudo da formatação simples",
      "Backup de até 50GB",
      "Restauração dos arquivos",
      "Conferência final com você",
    ],
    price: "R$ 180,00",
    priceNote: "valor fixo",
    highlight: true,
  },
  {
    id: "formatacao-backup-50-plus",
    icon: "backupLarge",
    title: "Formatação + Backup acima de 50GB",
    description: "Para quem tem muitos dados e não pode perder nada.",
    features: [
      "Tudo da formatação simples",
      "Backup acima de 50GB",
      "Restauração dos arquivos",
      "Verificação de integridade",
    ],
    price: "A partir de R$ 230,00",
    priceNote: "varia conforme o volume de dados",
  },
  {
    id: "gerenciamento-servidores",
    icon: "server",
    title: "Gerenciamento de servidores",
    description:
      "Monitoramento, manutenção e segurança para o coração da sua empresa.",
    features: [
      "Monitoramento e atualizações",
      "Rotinas de backup",
      "Segurança e controle de acessos",
      "Suporte técnico prioritário",
    ],
    price: "A partir de R$ 999/mês",
    priceNote: "contrato mensal",
  },
  {
    id: "gerenciamento-redes",
    icon: "network",
    title: "Gerenciamento de redes",
    description: "Rede estável, segura e bem organizada para toda a equipe.",
    features: [
      "Wi-Fi, switches e roteadores",
      "Segmentação e firewall",
      "Monitoramento de desempenho",
      "Documentação da rede",
    ],
    price: "A partir de R$ 999/mês",
    priceNote: "contrato mensal",
  },
  {
    id: "pc-escritorio",
    icon: "office",
    title: "Montagem de PC para escritório",
    description:
      "Máquinas confiáveis e econômicas para o dia a dia da sua equipe.",
    features: [
      "Consultoria de peças",
      "Montagem e cabeamento",
      "Instalação do sistema",
      "Garantia de montagem",
    ],
    price: "A partir de R$ 130,00",
    priceNote: "mão de obra (peças à parte)",
  },
  {
    id: "pc-gamer",
    icon: "gamer",
    title: "Montagem de PC Gamer",
    description:
      "Performance máxima, visual impecável e temperaturas sob controle.",
    features: [
      "Projeto sob medida para seu orçamento",
      "Cable management profissional",
      "Testes de estresse e overclock seguro",
      "Garantia de montagem",
    ],
    price: "A partir de R$ 300,00",
    priceNote: "mão de obra (peças à parte)",
  },
  {
    id: "sites-landing-pages",
    icon: "web",
    title: "Desenvolvimento de Sites e Landing Pages",
    description:
      "Presença digital profissional, rápida e pronta para converter visitantes em clientes.",
    features: [
      "Design moderno e responsivo",
      "Otimizado para o Google (SEO)",
      "Formulário de contato e WhatsApp",
      "Publicação e suporte inicial",
    ],
    price: "A partir de R$ 750,00",
    priceNote: "varia conforme o escopo do projeto",
  },
  {
    id: "sistemas-web",
    icon: "system",
    title: "Desenvolvimento de Sistemas Web",
    description:
      "Sistemas sob medida para automatizar e organizar os processos da sua empresa.",
    features: [
      "Levantamento de requisitos",
      "Painel administrativo e relatórios",
      "Login e controle de acessos",
      "Hospedagem, manutenção e suporte",
    ],
    price: "Sob consulta",
    priceNote: "orçamento personalizado conforme o projeto",
  },
];

export const aboutInfo = {
  title: "Sobre a Nordic Tech",
  // TODO: substitua pelos textos reais da sua empresa
  paragraphs: [
    "A Nordic Tech nasceu com o propósito de levar tecnologia de qualidade para empresas e pessoas, com atendimento próximo, transparente e sem complicação.",
    "Atuamos com suporte técnico, infraestrutura de TI e montagem de computadores, sempre com foco em estabilidade, segurança e no melhor custo-benefício.",
  ],
  stats: [
    { value: "+5", label: "anos de experiência" },
    { value: "+400", label: "clientes atendidos" },
    { value: "+1000", label: "serviços realizados" },
    { value: "24h", label: "resposta média" },
  ],
  values: [
    {
      title: "Transparência",
      text: "Orçamento claro, sem surpresas no final.",
    },
    {
      title: "Agilidade",
      text: "Resposta rápida e prazos que cabem na sua rotina.",
    },
    {
      title: "Segurança",
      text: "Seus dados e sua operação sempre protegidos.",
    },
    {
      title: "Parceria",
      text: "Atendimento humano, do primeiro contato ao pós-serviço.",
    },
  ],
};

export const steps = [
  {
    title: "Contato",
    text: "Fale com a gente pelo WhatsApp ou envie uma mensagem peloformulário.",
  },
  {
    title: "Diagnóstico",
    text: "Entendemos sua necessidade e enviamos o orçamento.",
  },
  { title: "Execução", text: "Realizamos o serviço com cuidado e qualidade." },
  {
    title: "Entrega",
    text: "Validamos tudo com você e damos o suporte pós-serviço.",
  },
];

export const faqs = [
  {
    q: "Os valores são fixos?",
    a: "Os valores exibidos são de referência. O orçamento final pode variar conforme a complexidade do serviço. Entre em contato para uma proposta exata.",
  },
  {
    q: "Vocês atendem na minha empresa?",
    a: "Sim, realizamos atendimento presencial e remoto, conforme o serviço e a região. Consulte a disponibilidade.",
  },
  {
    q: "Quanto tempo leva uma formatação?",
    a: "Em geral, no mesmo dia. Com backup grande, o prazo depende do volume de dados.",
  },
  {
    q: "As peças estão incluídas na montagem de PC?",
    a: "Não. O valor refere-se à mão de obra. Podemos ajudar na escolha e cotação das peças ideais para o seu orçamento.",
  },
];
