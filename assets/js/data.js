/* ==========================================================================
   STRUCTURED PORTFOLIO DATA (BILINGUAL — STRICTLY FACTUAL)
   Baseado exclusivamente nos arquivos de referência do projeto
   ========================================================================== */

window.PORTFOLIO_DATA = {
  skills: [
    {
      badge: { pt: 'Prática Industrial', en: 'Industrial Practice' },
      badgeClass: 'badge-accent',
      title: { pt: 'Eletroeletrônica & Manutenção de PCBs', en: 'Electro-Electronics & PCB Maintenance' },
      items: {
        pt: [
          'Montagem, soldagem e ressoldagem de PCBs',
          'Análise de circuitos eletrônicos',
          'Identificação e diagnóstico de falhas',
          'Fabricação e manutenção de placas eletrônicas',
          'Fontes de alimentação industriais'
        ],
        en: [
          'PCB assembly, soldering & desoldering',
          'Electronic circuit analysis',
          'Fault identification & diagnostics',
          'PCB manufacturing & maintenance',
          'Industrial power supplies'
        ]
      }
    },
    {
      badge: { pt: 'Prática Industrial', en: 'Industrial Practice' },
      badgeClass: 'badge-accent',
      title: { pt: 'Automação Industrial & Sistemas CNC', en: 'Industrial Automation & CNC Systems' },
      items: {
        pt: [
          'Integração de CLPs e IHMs',
          'Sistemas de balanceamento automático',
          'Sistemas de medição e posicionamento',
          'Retrofitting de máquinas retíficas',
          'Desenvolvimento de telas para sistemas CNC',
          'Acompanhamento de testes finais'
        ],
        en: [
          'PLC & HMI integration',
          'Automatic balancing systems',
          'Dimensional measurement & positioning',
          'Grinding machine retrofitting',
          'CNC screen development',
          'Final testing & commissioning support'
        ]
      }
    },
    {
      badge: { pt: 'Prática Industrial', en: 'Industrial Practice' },
      badgeClass: 'badge-accent',
      title: { pt: 'Elétrica Industrial & Predial', en: 'Industrial & Building Electrical' },
      items: {
        pt: [
          'Montagem e manutenção de painéis elétricos',
          'Manutenção preventiva e corretiva',
          'Análise termográfica',
          'Diagnóstico em CNC, fresadoras e tornos',
          'Circuitos de baixa tensão e eletrodutos',
          'Normas NR-10 e NR-35 vigentes'
        ],
        en: [
          'Electrical panel assembly & maintenance',
          'Preventive & corrective maintenance',
          'Thermographic analysis',
          'Diagnostics on CNC, mills & lathes',
          'Low-voltage circuits & conduits',
          'Active NR-10 & NR-35 safety compliance'
        ]
      }
    },
    {
      badge: { pt: 'Diferencial Complementar', en: 'Complementary Edge' },
      badgeClass: 'badge-outline',
      title: { pt: 'IA, Programação & Indústria 4.0', en: 'AI, Programming & Industry 4.0' },
      items: {
        pt: [
          'Desenvolvimento de Aplicações com IA Generativa (Google Antigravity)',
          'Programação em Python',
          'Power BI',
          'Computação em Nuvem (Google Cloud)',
          'Automação Residencial Inteligente',
          'Indústria 4.0, 5G & Segurança Cibernética'
        ],
        en: [
          'Generative AI App Development (Google Antigravity)',
          'Python Programming',
          'Power BI',
          'Cloud Computing (Google Cloud)',
          'Smart Home Automation',
          'Industry 4.0, 5G & Cybersecurity'
        ]
      }
    }
  ],

  projects: [
    {
      id: 'quarto-do-futuro',
      category: 'personal',
      featured: true,
      visualType: 'smart-home',
      badge: { pt: 'Projeto Pessoal', en: 'Personal Project' },
      context: { pt: 'Automação Residencial', en: 'Smart Home Automation' },
      title: { pt: 'Quarto do Futuro', en: 'Quarto do Futuro (Room of the Future)' },
      description: {
        pt: 'Projeto de automação residencial com foco em iluminação, rotinas inteligentes, conforto ambiental, integração com Alexa e organização de rotinas diárias.',
        en: 'Residential automation project focused on lighting, smart routines, environmental comfort, Alexa integration, and daily routine organization.'
      },
      objective: {
        pt: 'Integrar controle de iluminação e rotinas automatizadas em ambiente residencial para aumentar conforto, praticidade e organização do dia a dia.',
        en: 'Integrate lighting control and automated routines in a residential space to improve comfort, practicality, and daily organization.'
      },
      problem: {
        pt: 'Acionamentos manuais dispersos e falta de padronização nas rotinas diárias de iluminação e conforto do ambiente.',
        en: 'Scattered manual controls and lack of standardization in daily lighting and ambient comfort routines.'
      },
      solution: {
        pt: 'Arquitetura residencial inteligente combinando dispositivos de iluminação, comandos de voz via Alexa e cenas programadas por horário ou atividade.',
        en: 'Smart residential setup combining lighting devices, Alexa voice commands, and scheduled scenes by time or activity.'
      },
      features: {
        pt: [
          'Controle automatizado de iluminação por cenas',
          'Rotinas inteligentes para organização diária',
          'Integração por comando de voz com Alexa',
          'Foco em conforto ambiental e usabilidade prática'
        ],
        en: [
          'Automated scene-based lighting control',
          'Smart routines for daily organization',
          'Voice command integration with Alexa',
          'Focus on ambient comfort and practical usability'
        ]
      },
      role: {
        pt: 'Idealização, planejamento elétrico/funcional, configuração de rotinas e testes práticos.',
        en: 'Concept design, electrical/functional planning, routine configuration, and hands-on testing.'
      },
      tags: {
        pt: ['Automação Residencial', 'Alexa', 'Iluminação Inteligente', 'Rotinas'],
        en: ['Home Automation', 'Alexa', 'Smart Lighting', 'Routines']
      }
    },
    {
      id: 'electron',
      category: 'personal',
      featured: true,
      visualType: 'assistant',
      badge: { pt: 'Projeto Pessoal', en: 'Personal Project' },
      context: { pt: 'Assistente Virtual · Linha Técnica', en: 'Virtual Assistant · Linha Técnica' },
      title: { pt: 'Electron', en: 'Electron' },
      description: {
        pt: 'Assistente virtual desenvolvido para apoiar marketing, comunicação, atendimento e desenvolvimento comercial da Linha Técnica.',
        en: 'Virtual assistant developed to support marketing, communication, customer service, and commercial development for Linha Técnica.'
      },
      objective: {
        pt: 'Estruturar um agente digital alinhado à identidade e às regras da Linha Técnica para apoiar a comunicação e o atendimento comercial.',
        en: 'Build a digital agent aligned with Linha Técnica’s identity and rules to support communication and commercial service.'
      },
      problem: {
        pt: 'Necessidade de padronizar a comunicação técnica, planejar conteúdos de marketing e organizar a triagem inicial de demandas comerciais.',
        en: 'Need to standardize technical communication, plan marketing content, and organize initial commercial inquiry triage.'
      },
      solution: {
        pt: 'Definição de diretrizes de identidade, comportamento, limites de escopo e habilidades de marketing, acompanhada de interface web em HTML5, CSS3 e JavaScript puro.',
        en: 'Definition of identity, behavior, scope boundaries, and marketing skill guidelines, paired with a front-end web interface in HTML5, CSS3, and vanilla JavaScript.'
      },
      features: {
        pt: [
          'Diretrizes formais de identidade, tom de voz e limites de escopo',
          'Apoio ao planejamento editorial, legendas, Stories, Reels e sazonalidade',
          'Fluxo estruturado de triagem comercial e qualificação de demandas',
          'Protótipo de interface web estática para operação local'
        ],
        en: [
          'Formal identity, tone of voice, and strict scope guidelines',
          'Support for editorial planning, captions, Stories, Reels, and seasonal campaigns',
          'Structured commercial triage and lead qualification workflow',
          'Static front-end web prototype for local operation'
        ]
      },
      role: {
        pt: 'Idealização, definição de regras do agente, curadoria técnica de escopo e desenvolvimento da interface.',
        en: 'Concept creation, agent rule design, technical scope curation, and interface development.'
      },
      tags: {
        pt: ['IA Aplicada', 'Atendimento Comercial', 'Marketing Técnico', 'HTML/CSS/JS'],
        en: ['Applied AI', 'Commercial Service', 'Technical Marketing', 'HTML/CSS/JS']
      }
    },
    {
      id: 'balanceamento-medicao',
      category: 'industrial',
      featured: false,
      visualType: 'plc',
      badge: { pt: 'Atividade Profissional', en: 'Professional Activity' },
      context: 'Marro Máquinas e Operatrizes',
      title: { pt: 'Sistemas de Balanceamento Automático e Medição', en: 'Automatic Balancing & Measurement Systems' },
      description: {
        pt: 'Implementação e integração de sistemas automatizados utilizando CLPs, IHMs e fontes de alimentação para correção de desequilíbrios, redução de vibrações e controle dimensional preciso em máquinas operatrizes.',
        en: 'Implementation and integration of automated systems using PLCs, HMIs, and power supplies for imbalance correction, vibration reduction, and precise dimensional control on machine tools.'
      },
      objective: {
        pt: 'Garantir estabilidade operacional, redução de vibrações e precisão dimensional em processos produtivos industriais.',
        en: 'Ensure operational stability, vibration reduction, and dimensional accuracy in industrial production processes.'
      },
      problem: {
        pt: 'Desequilíbrios mecânicos e variações dimensionais que impactam a qualidade das peças e geram perdas e refugos.',
        en: 'Mechanical imbalances and dimensional variations that affect part quality and cause waste and scrap.'
      },
      solution: {
        pt: 'Integração de CLPs, fontes de alimentação industriais e IHMs em sistemas automatizados de balanceamento e posicionamento.',
        en: 'Integration of PLCs, industrial power supplies, and HMIs into automated balancing and positioning systems.'
      },
      features: {
        pt: [
          'Integração de CLPs, fontes e interfaces homem-máquina (IHMs)',
          'Detecção e correção de desequilíbrios em operação',
          'Controle dimensional e posicionamento de peças'
        ],
        en: [
          'Integration of PLCs, power supplies, and HMIs',
          'In-operation imbalance detection and correction',
          'Dimensional control and part positioning'
        ]
      },
      role: {
        pt: 'Atuação como Assistente Eletrônico na integração, montagem e suporte técnico em bancada e máquina.',
        en: 'Hands-on work as Electronics Assistant in integration, assembly, and technical support on bench and machine.'
      },
      tags: {
        pt: ['CLP', 'IHM', 'Balanceamento', 'Medição Dimensional'],
        en: ['PLC', 'HMI', 'Balancing', 'Dimensional Measurement']
      }
    },
    {
      id: 'retrofitting-cnc',
      category: 'industrial',
      featured: false,
      visualType: 'cnc',
      badge: { pt: 'Atividade Profissional', en: 'Professional Activity' },
      context: 'Marro Máquinas e Operatrizes',
      title: { pt: 'Retrofitting de Retíficas & Telas CNC', en: 'Grinding Machine Retrofitting & CNC Screens' },
      description: {
        pt: 'Suporte técnico na modernização e desenvolvimento de máquinas retíficas, abrangendo separação técnica de materiais, desenvolvimento de interfaces/telas para sistemas CNC e acompanhamento de testes finais.',
        en: 'Technical support in grinding machine modernization and development, covering material organization, CNC interface screen development, and final operational testing.'
      },
      objective: {
        pt: 'Apoiar a modernização eletrônica e a entrega confiável de máquinas retíficas equipadas com sistemas CNC.',
        en: 'Support electronic modernization and reliable delivery of grinding machines equipped with CNC systems.'
      },
      problem: {
        pt: 'Necessidade de atualizar comandos e interfaces de máquinas operatrizes mantendo organização de materiais e validação rigorosa.',
        en: 'Need to modernize machine tool controls and interfaces while maintaining material organization and thorough validation.'
      },
      solution: {
        pt: 'Apoio estruturado em retrofitting com desenvolvimento de telas CNC, organização de componentes e acompanhamento de testes finais.',
        en: 'Structured retrofitting support with CNC screen development, component organization, and final testing follow-up.'
      },
      features: {
        pt: [
          'Identificação e separação técnica de materiais de projeto',
          'Desenvolvimento de telas para sistemas CNC',
          'Acompanhamento de testes finais de funcionamento'
        ],
        en: [
          'Technical identification and sorting of project materials',
          'Screen development for CNC systems',
          'Follow-up on final operational testing'
        ]
      },
      role: {
        pt: 'Apoio técnico em projetos de modernização, desenvolvimento de telas CNC e validação final.',
        en: 'Technical support in modernization projects, CNC screen development, and final validation.'
      },
      tags: {
        pt: ['Retrofitting', 'CNC', 'Retíficas', 'Testes Finais'],
        en: ['Retrofitting', 'CNC', 'Grinding Machines', 'Final Tests']
      }
    }
  ],

  courses: [
    // Presenciais (ordenados por relevância)
    {
      type: 'presencial',
      featured: true,
      hours: '40h',
      status: { pt: 'Em andamento · Prev. 14/12/2026', en: 'In Progress · Est. Dec 14, 2026' },
      title: { pt: 'Desenvolvimento de Aplicações com IA Generativa utilizando Google Antigravity', en: 'Generative AI Application Development with Google Antigravity' },
      institution: 'SENAI Cyber e IA, São Caetano do Sul/SP'
    },
    {
      type: 'presencial',
      hours: '80h',
      title: { pt: 'Programação em Python', en: 'Python Programming' },
      institution: 'SENAI A. Jacob Lafer, Santo André/SP'
    },
    {
      type: 'presencial',
      hours: '40h',
      title: { pt: 'Implantação de Serviços em Nuvem — Google Cloud Foundations', en: 'Cloud Services Deployment — Google Cloud Foundations' },
      institution: 'SENAI Jairo Candido, Mauá/SP'
    },
    {
      type: 'presencial',
      hours: '20h',
      title: { pt: 'Power BI', en: 'Power BI' },
      institution: 'SENAI Jairo Candido, Mauá/SP'
    },
    {
      type: 'presencial',
      hours: '40h',
      title: { pt: 'Técnicas de Instalação de Som Automotivo', en: 'Automotive Sound Installation Techniques' },
      institution: 'SENAI Automobilística, Ipiranga/SP'
    },

    // EAD (ordenados por relevância — total 163h)
    {
      type: 'ead',
      hours: '20h',
      title: { pt: 'Desvendando a Indústria 4.0', en: 'Unveiling Industry 4.0' },
      institution: 'SENAI Jairo Candido, Mauá/SP'
    },
    {
      type: 'ead',
      hours: '8h',
      title: { pt: 'Fluência — Fundamentos da Inteligência Artificial', en: 'Fluency — Artificial Intelligence Fundamentals' },
      institution: 'SENAI Jairo Candido, Mauá/SP'
    },
    {
      type: 'ead',
      hours: '4h',
      title: { pt: 'Ética na Inteligência Artificial', en: 'Ethics in Artificial Intelligence' },
      institution: 'SENAI Jairo Candido, Mauá/SP'
    },
    {
      type: 'ead',
      hours: '4h',
      title: { pt: 'Por Dentro da Segurança Cibernética', en: 'Inside Cybersecurity' },
      institution: 'SENAI Jairo Candido, Mauá/SP'
    },
    {
      type: 'ead',
      hours: '15h',
      title: { pt: 'Desvendando o 5G', en: 'Unveiling 5G' },
      institution: 'SENAI Jairo Candido, Mauá/SP'
    },
    {
      type: 'ead',
      hours: '4h',
      title: { pt: 'Privacidade e Proteção de Dados (LGPD)', en: 'Data Privacy & Protection (LGPD)' },
      institution: 'SENAI Jairo Candido, Mauá/SP'
    },
    {
      type: 'ead',
      hours: '12h',
      title: { pt: 'Fundamentos da Gestão de Projetos Aplicados na Indústria', en: 'Project Management Fundamentals Applied to Industry' },
      institution: 'SENAI Jairo Candido, Mauá/SP'
    },
    {
      type: 'ead',
      hours: '8h',
      title: { pt: 'Design Thinking', en: 'Design Thinking' },
      institution: 'SENAI Jairo Candido, Mauá/SP'
    },
    {
      type: 'ead',
      hours: '20h',
      title: { pt: 'Desvendando a Descarbonização', en: 'Unveiling Decarbonization' },
      institution: 'SENAI Jairo Candido, Mauá/SP'
    },
    {
      type: 'ead',
      hours: '20h',
      title: { pt: 'Economia Circular', en: 'Circular Economy' },
      institution: 'SENAI Jairo Candido, Mauá/SP'
    },
    {
      type: 'ead',
      hours: '20h',
      title: { pt: 'Web 3.0', en: 'Web 3.0' },
      institution: 'SENAI Jairo Candido, Mauá/SP'
    },
    {
      type: 'ead',
      hours: '20h',
      title: { pt: 'Empreender SENAI', en: 'SENAI Entrepreneurship' },
      institution: 'SENAI Jairo Candido, Mauá/SP'
    },
    {
      type: 'ead',
      hours: '8h',
      title: { pt: 'Gestão do Tempo', en: 'Time Management' },
      institution: 'SENAI Jairo Candido, Mauá/SP'
    }
  ],

  technologies: [
    {
      title: { pt: 'Hardware, Eletrônica & Controle', en: 'Hardware, Electronics & Control' },
      items: {
        pt: ['CLPs', 'IHMs', 'Sistemas CNC', 'PCBs', 'Painéis Elétricos', 'Termografia', 'Fontes Industriais', 'Balanceamento Automático'],
        en: ['PLCs', 'HMIs', 'CNC Systems', 'PCBs', 'Electrical Panels', 'Thermography', 'Industrial Power Supplies', 'Automatic Balancing']
      }
    },
    {
      title: { pt: 'Software, Dados & IA', en: 'Software, Data & AI' },
      items: {
        pt: ['Python', 'Power BI', 'Google Antigravity', 'IA Generativa', 'Google Cloud', 'HTML5', 'CSS3', 'JavaScript'],
        en: ['Python', 'Power BI', 'Google Antigravity', 'Generative AI', 'Google Cloud', 'HTML5', 'CSS3', 'JavaScript']
      }
    },
    {
      title: { pt: 'Indústria 4.0 & Normas', en: 'Industry 4.0 & Standards' },
      items: {
        pt: ['Retrofitting', 'Indústria 4.0', 'NR-10', 'NR-35', 'Segurança Cibernética', 'LGPD', '5G', 'Automação Residencial'],
        en: ['Retrofitting', 'Industry 4.0', 'NR-10', 'NR-35', 'Cybersecurity', 'LGPD', '5G', 'Home Automation']
      }
    }
  ]
};
