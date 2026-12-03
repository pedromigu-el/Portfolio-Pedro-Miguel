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
          'IA Generativa (Google Antigravity)',
          'Programação em Python',
          'Power BI',
          'Implantação de Serviços em Nuvem',
          'Automação Residencial Inteligente',
          'Indústria 4.0, 5G & Segurança Cibernética'
        ],
        en: [
          'Generative AI (Google Antigravity)',
          'Python Programming',
          'Power BI',
          'Cloud Services Deployment',
          'Smart Home Automation',
          'Industry 4.0, 5G & Cybersecurity'
        ]
      }
    }
  ],

  projects: [
    {
      category: 'industrial',
      badge: { pt: 'Atuação Industrial', en: 'Industrial Application' },
      context: 'Marro Máquinas e Operatrizes',
      title: { pt: 'Sistemas de Balanceamento Automático e Medição', en: 'Automatic Balancing & Measurement Systems' },
      description: {
        pt: 'Implementação e integração de sistemas automatizados utilizando CLPs, IHMs e fontes de alimentação para correção de desequilíbrios, redução de vibrações e controle dimensional preciso em máquinas operatrizes.',
        en: 'Implementation and integration of automated systems using PLCs, HMIs, and power supplies for imbalance correction, vibration reduction, and precise dimensional control on machine tools.'
      },
      tags: ['CLP', 'IHM', 'Balanceamento', 'Medição Dimensional']
    },
    {
      category: 'industrial',
      badge: { pt: 'Atuação Industrial', en: 'Industrial Application' },
      context: 'Marro Máquinas e Operatrizes',
      title: { pt: 'Retrofitting de Retíficas & Telas CNC', en: 'Grinding Machine Retrofitting & CNC Screens' },
      description: {
        pt: 'Suporte técnico na modernização e desenvolvimento de máquinas retíficas, abrangendo separação técnica de materiais, desenvolvimento de interfaces/telas para sistemas CNC e acompanhamento de testes finais.',
        en: 'Technical support in grinding machine modernization and development, covering material organization, CNC interface screen development, and final operational testing.'
      },
      tags: ['Retrofitting', 'CNC', 'Retíficas', 'Testes Finais']
    },
    {
      category: 'personal',
      badge: { pt: 'Projeto Pessoal', en: 'Personal Project' },
      context: { pt: 'Automação Residencial', en: 'Smart Home Automation' },
      title: { pt: 'Quarto do Futuro', en: 'Quarto do Futuro (Room of the Future)' },
      description: {
        pt: 'Projeto pessoal focado em automação residencial inteligente, integrando conceitos de eletroeletrônica, controle e tecnologias aplicadas para modernizar rotinas e ambientes residenciais.',
        en: 'Personal project focused on smart home automation, integrating electro-electronics, control concepts, and applied technologies to modernize residential environments.'
      },
      tags: ['Automação Residencial', 'Eletroeletrônica', 'Tecnologia Aplicada']
    },
    {
      category: 'personal',
      badge: { pt: 'Projeto Documentado', en: 'Documented Project' },
      context: { pt: 'Eletroeletrônica & Tecnologia', en: 'Electro-Electronics & Tech' },
      title: { pt: 'Electron', en: 'Electron' },
      description: {
        pt: 'Projeto autoral voltado à aplicação prática de conhecimentos em eletroeletrônica e tecnologia, reforçando a disciplina técnica e a experimentação contínua fora do ambiente corporativo.',
        en: 'Personal initiative focused on the practical application of electro-electronics and technology concepts, reinforcing technical discipline and continuous hands-on experimentation.'
      },
      tags: ['Eletroeletrônica', 'Inovação', 'Aplicação Prática']
    }
  ],

  courses: [
    // Presenciais (ordenados por relevância)
    {
      type: 'presencial',
      title: { pt: 'Desenvolvimento de Aplicações com IA Generativa Utilizando Google Antigravity', en: 'Generative AI Application Development with Google Antigravity' },
      institution: 'SENAI Cyber e IA, São Caetano do Sul-SP'
    },
    {
      type: 'presencial',
      title: { pt: 'Programação em Python', en: 'Python Programming' },
      institution: 'SENAI A. Jacob Lafer, Santo André-SP'
    },
    {
      type: 'presencial',
      title: { pt: 'Implantação de Serviços em Nuvem', en: 'Cloud Services Deployment' },
      institution: 'SENAI Jairo Candido, Mauá-SP'
    },
    {
      type: 'presencial',
      title: { pt: 'Power BI', en: 'Power BI' },
      institution: 'SENAI Jairo Candido, Mauá-SP'
    },
    {
      type: 'presencial',
      title: { pt: 'Técnicas de Instalação de Som Automotivo', en: 'Automotive Sound Installation Techniques' },
      institution: 'SENAI Automobilística, Ipiranga-SP'
    },

    // EAD (ordenados por relevância)
    {
      type: 'ead',
      title: { pt: 'Desvendando a Indústria 4.0', en: 'Unveiling Industry 4.0' },
      institution: 'SENAI Jairo Candido, Mauá-SP'
    },
    {
      type: 'ead',
      title: { pt: 'Fluência em I.A', en: 'AI Fluency' },
      institution: 'SENAI Jairo Candido, Mauá-SP'
    },
    {
      type: 'ead',
      title: { pt: 'Ética na Inteligência Artificial', en: 'Ethics in Artificial Intelligence' },
      institution: 'SENAI Jairo Candido, Mauá-SP'
    },
    {
      type: 'ead',
      title: { pt: 'Por Dentro da Segurança Cibernética', en: 'Inside Cybersecurity' },
      institution: 'SENAI Jairo Candido, Mauá-SP'
    },
    {
      type: 'ead',
      title: { pt: 'Desvendando o 5G', en: 'Unveiling 5G' },
      institution: 'SENAI Jairo Candido, Mauá-SP'
    },
    {
      type: 'ead',
      title: { pt: 'Privacidade e Proteção de Dados (LGPD)', en: 'Data Privacy & Protection (LGPD)' },
      institution: 'SENAI Jairo Candido, Mauá-SP'
    },
    {
      type: 'ead',
      title: { pt: 'Fundamentos da Gestão de Projetos', en: 'Project Management Fundamentals' },
      institution: 'SENAI Jairo Candido, Mauá-SP'
    },
    {
      type: 'ead',
      title: { pt: 'Design Thinking', en: 'Design Thinking' },
      institution: 'SENAI Jairo Candido, Mauá-SP'
    },
    {
      type: 'ead',
      title: { pt: 'Desvendando a Descarbonização', en: 'Unveiling Decarbonization' },
      institution: 'SENAI Jairo Candido, Mauá-SP'
    },
    {
      type: 'ead',
      title: { pt: 'Economia Circular', en: 'Circular Economy' },
      institution: 'SENAI Jairo Candido, Mauá-SP'
    },
    {
      type: 'ead',
      title: { pt: 'Web 3.0', en: 'Web 3.0' },
      institution: 'SENAI Jairo Candido, Mauá-SP'
    },
    {
      type: 'ead',
      title: { pt: 'Empreender SENAI', en: 'SENAI Entrepreneurship' },
      institution: 'SENAI Jairo Candido, Mauá-SP'
    },
    {
      type: 'ead',
      title: { pt: 'Gestão de Tempo', en: 'Time Management' },
      institution: 'SENAI Jairo Candido, Mauá-SP'
    }
  ],

  technologies: [
    {
      title: { pt: 'Hardware, Eletrônica & Controle', en: 'Hardware, Electronics & Control' },
      items: ['CLPs (PLCs)', 'IHMs (HMIs)', 'Sistemas CNC', 'PCBs', 'Painéis Elétricos', 'Termografia', 'Fontes Industriais', 'Balanceamento Automático']
    },
    {
      title: { pt: 'Software, Dados & IA', en: 'Software, Data & AI' },
      items: ['Python', 'Power BI', 'Google Antigravity', 'IA Generativa', 'Computação em Nuvem', 'HTML5', 'CSS3', 'JavaScript']
    },
    {
      title: { pt: 'Indústria 4.0 & Normas', en: 'Industry 4.0 & Standards' },
      items: ['Retrofitting', 'Indústria 4.0', 'NR-10', 'NR-35', 'Segurança Cibernética', 'LGPD', '5G', 'Automação Residencial']
    }
  ]
};
