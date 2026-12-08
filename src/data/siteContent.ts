export interface PracticeAreaItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
  objectPosition?: string;
  statusNote: string;
}

export interface PhilosophyPillar {
  index: string;
  title: string;
  statement: string;
  detail: string;
}

export interface CredentialItem {
  id: string;
  status: 'confirmed' | 'pending';
  label: string;
  title: string;
  institutionOrReference: string;
  note?: string;
}

export interface ClinicLocation {
  id: string;
  city: string;
  state: string;
  tag: string;
  summary: string;
  /** Preencher com endereço oficial quando confirmado pela médica */
  address?: string;
  /** Preencher com dias e horários de atendimento quando confirmados */
  schedule?: string;
  availabilityNote: string;
}

export interface InstagramCuratedSlot {
  id: string;
  index: string;
  category: string;
  caption: string;
  imageSrc?: string;
  objectPosition?: string;
  postUrl?: string;
}

export const SITE_CONTENT = {
  doctor: {
    name: 'Dra. Maria Letícia Carvalho',
    brandDisplayName: 'Dra. Maria Letícia',
    brandFirstNames: 'Maria Letícia',
    shortName: 'Maria Letícia Carvalho',
    monogram: 'ML',
    role: 'Médica',
    crm: 'CRM/SE 7245',
    fullIdentification: 'Dra. Maria Letícia Carvalho — Médica • CRM/SE 7245',
    signature: 'Fio e Face em harmonia.',
    societyMembership: {
      title: 'Membro da Sociedade de Cirurgia Capilar',
      handle: '@sbrccoficial',
      url: 'https://www.instagram.com/sbrccoficial/',
    },
  },

  social: {
    instagramHandle: '@dra.marialeticiacarvalho',
    instagramUrl: 'https://www.instagram.com/dra.marialeticiacarvalho/',
  },

  /**
   * CONFIGURAÇÃO DE AGENDAMENTO / WHATSAPP
   * Preencha `whatsappNumberE164` (ex: '5579999999999') quando o canal oficial
   * da equipe for definido. Enquanto estiver vazio (''), os botões direcionam
   * para o perfil oficial @dra.marialeticiacarvalho.
   */
  booking: {
    whatsappNumberE164: '',
    whatsappDefaultMessage:
      'Olá! Gostaria de obter informações sobre disponibilidade de agenda com a Dra. Maria Letícia Carvalho.',
    pendingChannelNote:
      'Canal direto de WhatsApp em atualização. Enquanto isso, as solicitações de horário podem ser encaminhadas pelo perfil oficial @dra.marialeticiacarvalho.',
  },

  /**
   * ATIVOS FOTOGRÁFICOS REAIS (salvos em public/images/)
   */
  media: {
    heroSurgeryImage: {
      src: '/images/hero-cirurgia.jpg',
      alt: 'Dra. Maria Letícia Carvalho realizando procedimento cirúrgico sob iluminação especializada',
      objectPositionDesktop: '44% 38%',
      objectPositionMobile: '42% 35%',
    },
    aboutPortraitImage: {
      src: '/images/perfil-editorial.jpg',
      alt: 'Retrato editorial da Dra. Maria Letícia Carvalho',
      objectPosition: '50% 22%',
    },
    philosophyDetailImage: {
      src: '/images/filosofia-precisao.jpg',
      alt: 'Dra. Maria Letícia Carvalho utilizando lupa cirúrgica de alta precisão',
      objectPosition: '52% 28%',
    },
  },

  hero: {
    eyebrow: 'DRA. MARIA LETÍCIA CARVALHO • MÉDICA — CRM/SE 7245',
    headlineLine1: 'Precisão médica.',
    headlineLine2: 'Harmonia em cada detalhe.',
    complement:
      'Um olhar atento à individualidade, à ciência e à harmonia entre fio e face.',
    primaryCta: 'Agende uma consulta',
    secondaryCta: 'Conheça meu trabalho',
  },

  about: {
    index: '01 — SOBRE',
    title: 'Medicina com precisão, cuidado e propósito.',
    paragraphs: [
      'A prática médica da Dra. Maria Letícia Carvalho nasce da escuta atenta e do respeito rigoroso à anatomia, à proporção e à identidade de cada paciente.',
      'Com atuação dedicada ao equilíbrio entre fio e face, cada avaliação é conduzida de maneira individualizada, unindo critérios técnicos atualizados, serenidade clínica e acompanhamento próximo em todas as etapas do cuidado.',
      'Membro da Sociedade de Cirurgia Capilar (@sbrccoficial), desenvolve seu trabalho com compromisso ético e atualização científica contínua em Aracaju, Itabaiana e São Paulo.',
    ],
    academicExpansionSlots: [
      {
        label: 'Graduação Médica',
        status: 'Em atualização curricular',
        detail: 'Instituição e ano de formação serão inseridos após validação documental.',
      },
      {
        label: 'Especializações & Pós-Graduação',
        status: 'Em atualização curricular',
        detail: 'Formações complementares e áreas de aprofundamento em atualização.',
      },
      {
        label: 'Cursos & Certificações',
        status: 'Em atualização curricular',
        detail: 'Participações em congressos, imersões técnicas e sociedades médicas.',
      },
    ],
  },

  /**
   * SEÇÃO 3 — ÁREAS DE ATUAÇÃO
   * Regra CFM: não presumir nem listar procedimentos não confirmados.
   */
  practiceAreasOverview: {
    index: '02 — ÁREAS DE ATUAÇÃO',
    title: 'Abordagem integrada entre fio e face.',
    intro:
      'O planejamento médico parte da leitura global das proporções, da saúde tecidual e das características singulares de cada pessoa — evitando protocolos padronizados e priorizando a naturalidade.',
  },

  practiceAreas: [
    {
      id: 'visao-integrada-fio',
      index: '01',
      title: 'Saúde e Arquitetura do Fio',
      subtitle: 'Precisão técnica e microplanejamento',
      description:
        'Análise criteriosa das características dos fios, densidade, desenho natural e planejamento técnico alinhado às particularidades clínicas de cada paciente.',
      imageSrc: '/images/atuacao-fio.jpg',
      imageAlt: 'Dra. Maria Letícia Carvalho durante etapa de alta precisão técnica',
      objectPosition: '50% 30%',
      statusNote: 'Detalhamento técnico de protocolos em atualização.',
    },
    {
      id: 'equilibrio-proporcao-facial',
      index: '02',
      title: 'Equilíbrio e Proporção Facial',
      subtitle: 'Leitura anatômica e naturalidade',
      description:
        'Compreensão das linhas, contornos e expressões da face para preservar a identidade individual com discrição, suavidade e rigor médico.',
      imageSrc: '/images/atuacao-face.jpg',
      imageAlt: 'Planejamento anatômico e marcação de simetria facial e capilar',
      objectPosition: '56% 32%',
      statusNote: 'Detalhamento técnico de abordagens em atualização.',
    },
    {
      id: 'planejamento-medico-singular',
      index: '03',
      title: 'Planejamento Médico Singular',
      subtitle: 'Conduta ética e acompanhamento contínuo',
      description:
        'Cada indicação é definida exclusivamente em consulta médica presencial, respeitando o histórico clínico, as expectativas reais e a segurança do paciente.',
      imageSrc: '/images/atuacao-consulta.jpg',
      imageAlt: 'Avaliação médica individualizada em consultório',
      objectPosition: '52% 35%',
      statusNote: 'Informações detalhadas mediante avaliação médica.',
    },
  ] as PracticeAreaItem[],

  /**
   * SEÇÃO 4 — FILOSOFIA PROFISSIONAL (Sticky Parallax Showcase)
   */
  philosophy: {
    index: '03 — FILOSOFIA',
    manifesto: 'Cada detalhe importa. Cada pessoa é única.',
    subtitle:
      'Seis fundamentos que orientam cada consulta, cada decisão técnica e cada etapa do acompanhamento médico.',
    pillars: [
      {
        index: '01',
        title: 'Individualidade',
        statement: 'Nenhuma face ou estrutura capilar repete outra.',
        detail:
          'O ponto de partida é sempre a singularidade anatômica, a história e os objetivos de cada pessoa, afastando qualquer padrão artificial.',
      },
      {
        index: '02',
        title: 'Precisão',
        statement: 'Rigor técnico em cada milímetro e decisão.',
        detail:
          'Planejamento cuidadoso, execução criteriosa e atenção silenciosa aos detalhes que definem a segurança e a qualidade médica.',
      },
      {
        index: '03',
        title: 'Conhecimento médico',
        statement: 'Ciência atualizada como alicerce da prática.',
        detail:
          'Condutas fundamentadas na medicina baseada em evidências, na atualização constante e na participação junto à Sociedade de Cirurgia Capilar (@sbrccoficial).',
      },
      {
        index: '04',
        title: 'Naturalidade',
        statement: 'Resultados que respeitam a identidade.',
        detail:
          'A verdadeira sofisticação médica não chama atenção para o procedimento, mas devolve coerência, leveza e autenticidade.',
      },
      {
        index: '05',
        title: 'Cuidado',
        statement: 'Acolhimento humano antes, durante e depois.',
        detail:
          'Escuta qualificada, transparência sobre possibilidades reais e presença médica próxima ao longo de toda a jornada.',
      },
      {
        index: '06',
        title: 'Harmonia',
        statement: 'Fio e face em diálogo contínuo.',
        detail:
          'A integração entre moldura capilar e proporções faciais cria equilíbrio visual duradouro e serenidade estética.',
      },
    ] as PhilosophyPillar[],
  },

  /**
   * SEÇÃO 5 — FORMAÇÃO E CREDIBILIDADE
   */
  credentials: {
    index: '04 — FORMAÇÃO & CREDIBILIDADE',
    title: 'Rigor ético e vínculo institucional.',
    subtitle:
      'Registros profissionais confirmados e estrutura documental preparada para atualização contínua.',
    items: [
      {
        id: 'crm-se',
        status: 'confirmed',
        label: 'Registro Profissional',
        title: 'Médica — CRM/SE 7245',
        institutionOrReference: 'Conselho Regional de Medicina do Estado de Sergipe',
        note: 'Exercício médico regular e em conformidade com as normas do Conselho Federal de Medicina (CFM).',
      },
      {
        id: 'sbrcc',
        status: 'confirmed',
        label: 'Associação Institucional',
        title: 'Membro da Sociedade de Cirurgia Capilar',
        institutionOrReference: '@sbrccoficial',
        note: 'Vínculo institucional junto à comunidade científica dedicada ao estudo e à cirurgia capilar.',
      },
      {
        id: 'graduacao',
        status: 'pending',
        label: 'Graduação',
        title: 'Formação Médica Superior',
        institutionOrReference: 'Em atualização',
        note: 'Espaço reservado para inserção da instituição de graduação em Medicina.',
      },
      {
        id: 'pos-graduacao',
        status: 'pending',
        label: 'Pós-graduação & Especializações',
        title: 'Qualificações Acadêmicas',
        institutionOrReference: 'Em atualização',
        note: 'Espaço reservado para títulos, pós-graduações e residências oficialmente informadas.',
      },
      {
        id: 'cursos-certificacoes',
        status: 'pending',
        label: 'Cursos & Certificações',
        title: 'Aperfeiçoamento Contínuo',
        institutionOrReference: 'Em atualização',
        note: 'Espaço reservado para certificações técnicas, fellowships e congressos médicos.',
      },
    ] as CredentialItem[],
  },

  /**
   * SEÇÃO 6 — LOCALIDADES E AGENDAMENTO
   */
  locationsSection: {
    index: '05 — LOCALIDADES & AGENDAMENTO',
    title: 'Atendimento em três polos.',
    subtitle:
      'Selecione a cidade de preferência para consultar informações de atendimento e solicitar agendamento.',
    locations: [
      {
        id: 'aracaju',
        city: 'Aracaju',
        state: 'SE',
        tag: 'Sergipe • Capital',
        summary: 'Atendimento médico presencial com agendamento prévio.',
        address: '',
        schedule: '',
        availabilityNote:
          'Informações detalhadas de endereço e horários disponíveis mediante contato e agendamento.',
      },
      {
        id: 'itabaiana',
        city: 'Itabaiana',
        state: 'SE',
        tag: 'Sergipe • Agreste',
        summary: 'Agenda periódica presencial mediante marcação antecipada.',
        address: '',
        schedule: '',
        availabilityNote:
          'Datas de atendimento e localização detalhada informadas pela equipe no momento do agendamento.',
      },
      {
        id: 'sao-paulo',
        city: 'São Paulo',
        state: 'SP',
        tag: 'São Paulo • Capital',
        summary: 'Atendimento presencial em datas programadas.',
        address: '',
        schedule: '',
        availabilityNote:
          'Disponibilidade de agenda e endereço completo fornecidos mediante solicitação.',
      },
    ] as ClinicLocation[],
  },

  /**
   * SEÇÃO 7 — INSTAGRAM EDITORIAL
   */
  instagramSection: {
    index: '06 — CURADORIA & DIÁRIO',
    title: 'Presença editorial e atualizações.',
    subtitle:
      'Acompanhe reflexões sobre medicina, harmonia entre fio e face e comunicados de agenda no perfil oficial.',
    ctaLabel: 'Seguir @dra.marialeticiacarvalho',
    curatedSlots: [
      {
        id: 'slot-01',
        index: 'I',
        category: 'Protocolo',
        caption: 'Excelência não é opcional. É protocolo.',
        imageSrc: '/images/ig-protocolo.jpg',
        objectPosition: '50% 30%',
        postUrl: 'https://www.instagram.com/dra.marialeticiacarvalho/',
      },
      {
        id: 'slot-02',
        index: 'II',
        category: 'São Paulo • Centro Cirúrgico',
        caption:
          'Quando se trabalha com propósito, cada detalhe importa e cada conquista se transforma em aprendizado.',
        imageSrc: '/images/ig-centro-cirurgico-sp.jpg',
        objectPosition: '55% 28%',
        postUrl: 'https://www.instagram.com/dra.marialeticiacarvalho/',
      },
      {
        id: 'slot-03',
        index: 'III',
        category: 'Rotina Clínica',
        caption: 'Dedicação, rigor técnico e acolhimento em cada etapa do cuidado médico.',
        imageSrc: '/images/ig-bastidores.jpg',
        objectPosition: '48% 25%',
        postUrl: 'https://www.instagram.com/dra.marialeticiacarvalho/',
      },
    ] as InstagramCuratedSlot[],
  },

  /**
   * CONFORMIDADE LEGAL E LGPD (MODAL NO FOOTER)
   */
  legal: {
    cfmNotice:
      'Conteúdo de caráter estritamente informativo e educativo, elaborado em conformidade com a Resolução CFM nº 2.336/2023. As informações disponibilizadas neste site não substituem a consulta médica presencial, não constituem diagnóstico ou prescrição e não representam promessa ou garantia de resultados.',
    lgpdTitle: 'Política de Privacidade (LGPD) e Aviso Legal',
    lgpdSections: [
      {
        heading: '1. Compromisso com a Privacidade e Proteção de Dados',
        body: 'Este site institucional foi projetado segundo os princípios da Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 — LGPD), adotando coleta mínima de dados e transparência no tratamento de informações.',
      },
      {
        heading: '2. Dados Navegacionais e Canais Externos',
        body: 'A navegação neste portal não exige cadastro prévio nem coleta dados clínicos sensíveis. Ao optar por iniciar contato por canais externos (como Instagram ou WhatsApp oficial da equipe), o tratamento de dados passa a observar também as políticas de privacidade da respectiva plataforma e o sigilo profissional médico.',
      },
      {
        heading: '3. Conformidade Ética Médica (CFM)',
        body: 'Em observância às diretrizes do Conselho Federal de Medicina (Resolução CFM nº 2.336/2023), este ambiente digital apresenta exclusivamente informações institucionais verificadas da Dra. Maria Letícia Carvalho (CRM/SE 7245), sem promessas de resultados, comparações sensacionalistas ou divulgação comercial.',
      },
      {
        heading: '4. Direitos do Titular e Contato',
        body: 'Para solicitações relacionadas à privacidade ou esclarecimentos institucionais, utilize o canal oficial @dra.marialeticiacarvalho.',
      },
    ],
  },
} as const;

export function getBookingAction(cityName?: string): {
  href: string;
  isExternal: boolean;
  label: string;
} {
  const number = SITE_CONTENT.booking.whatsappNumberE164.replace(/\D/g, '');
  const baseMsg = cityName
    ? `Olá! Gostaria de obter informações sobre agendamento de consulta com a Dra. Maria Letícia Carvalho em ${cityName}.`
    : SITE_CONTENT.booking.whatsappDefaultMessage;

  if (number.length >= 10) {
    return {
      href: `https://wa.me/${number}?text=${encodeURIComponent(baseMsg)}`,
      isExternal: true,
      label: cityName ? `Agendar em ${cityName}` : 'Agendar via WhatsApp',
    };
  }

  return {
    href: SITE_CONTENT.social.instagramUrl,
    isExternal: true,
    label: cityName ? `Solicitar agenda (${cityName})` : 'Solicitar agendamento',
  };
}
