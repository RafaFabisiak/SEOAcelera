// Base de conhecimento avançada de SEO baseada nas melhores práticas de 2025
// Fonte: Relatório Técnico e Estratégico - O SEO no Novo Paradigma Digital

export interface SeoTopic {
  id: string;
  title: string;
  category: 'on-page' | 'off-page' | 'technical' | 'content' | 'e-e-a-t';
  difficulty: 'Iniciante' | 'Intermediário' | 'Avançado';
  estimatedTime: string;
  description: string;
  importance: 'critical' | 'high' | 'medium';
  steps: Array<{
    stepNumber: number;
    title: string;
    description: string;
    tips: string[];
    warnings?: string[];
    tools?: Array<{
      name: string;
      url: string;
      type: 'free' | 'paid' | 'freemium';
    }>;
  }>;
  resources: Array<{
    title: string;
    url: string;
    type: string;
    officialSource: boolean;
  }>;
  eeatPillars: Array<'experience' | 'expertise' | 'authority' | 'trust'>;
  commonMistakes: string[];
  coreWebVitalsImpact?: boolean;
}

export const seoKnowledgeBase: Record<string, SeoTopic> = {
  'google-search-console': {
    id: 'google-search-console',
    title: 'Configurar Google Search Console',
    category: 'technical',
    difficulty: 'Iniciante',
    estimatedTime: '30-45 minutos',
    importance: 'critical',
    description: 'O Google Search Console é fundamental para monitorar a performance de SEO, identificar problemas técnicos e entender como o Google vê seu site. É a ferramenta oficial gratuita do Google para webmasters.',
    eeatPillars: ['trust', 'authority'],
    coreWebVitalsImpact: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Acesse o Google Search Console',
        description: 'Vá para search.google.com/search-console e faça login com sua conta Google.',
        tips: [
          'Use a mesma conta Google que você pretende usar para outros produtos Google (Analytics, Ads)',
          'Recomendamos usar uma conta corporativa se disponível'
        ]
      },
      {
        stepNumber: 2,
        title: 'Adicione sua propriedade',
        description: 'Clique em "Adicionar propriedade" e escolha entre "Domínio" ou "Prefixo do URL".',
        tips: [
          'Para domínios completos (exemplo.com), use a opção "Domínio" - requer verificação DNS',
          'Para URLs específicas (https://www.exemplo.com), use "Prefixo do URL" - permite verificação por HTML',
          'A verificação por domínio é mais abrangente e recomendada'
        ],
        warnings: [
          'Certifique-se de adicionar todas as variações (www, https, http) se usar prefixo de URL'
        ]
      },
      {
        stepNumber: 3,
        title: 'Verifique a propriedade',
        description: 'Escolha um método de verificação: arquivo HTML, tag HTML, provedor de domínio ou Google Analytics.',
        tips: [
          'Verificação DNS é a mais segura e abrangente',
          'Se já usa Google Analytics, a verificação automática é mais rápida',
          'Mantenha o método de verificação ativo permanentemente'
        ],
        tools: [
          {
            name: 'Verificação DNS',
            url: 'https://support.google.com/webmasters/answer/9008080',
            type: 'free'
          }
        ]
      },
      {
        stepNumber: 4,
        title: 'Configure dados estruturados',
        description: 'Envie um sitemap XML para acelerar a indexação e descoberta de páginas.',
        tips: [
          'Use plugins como Yoast SEO ou RankMath para gerar sitemaps automaticamente',
          'Inclua apenas páginas importantes e atualizadas no sitemap',
          'Monitore erros de sitemap regularmente'
        ]
      },
      {
        stepNumber: 5,
        title: 'Monitore métricas essenciais',
        description: 'Configure monitoramento de Core Web Vitals, impressões, cliques e posição média.',
        tips: [
          'Foque nos Core Web Vitals: LCP < 2.5s, FID < 100ms, CLS < 0.1',
          'Monitore a performance mobile separadamente',
          'Configure alertas para quedas significativas de tráfego'
        ]
      }
    ],
    resources: [
      {
        title: 'Guia oficial do Google Search Console',
        url: 'https://support.google.com/webmasters/answer/9128668',
        type: 'Documentação oficial',
        officialSource: true
      },
      {
        title: 'Core Web Vitals explicados',
        url: 'https://web.dev/vitals/',
        type: 'Guia técnico',
        officialSource: true
      }
    ],
    commonMistakes: [
      'Não verificar todas as variações do domínio (www vs não-www)',
      'Remover o método de verificação após configurar',
      'Ignorar alertas de problemas de indexação',
      'Não monitorar Core Web Vitals regularmente'
    ]
  },

  'title-tags-optimization': {
    id: 'title-tags-optimization',
    title: 'Otimizar Title Tags principais',
    category: 'on-page',
    difficulty: 'Intermediário',
    estimatedTime: '2-3 horas',
    importance: 'critical',
    description: 'As title tags são um dos fatores de ranking mais importantes. Elas aparecem nos resultados de busca e influenciam diretamente a taxa de cliques (CTR). Uma boa title tag deve ser descritiva, única e conter a palavra-chave principal.',
    eeatPillars: ['expertise', 'authority'],
    coreWebVitalsImpact: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Auditoria das title tags atuais',
        description: 'Analise todas as title tags existentes para identificar problemas como duplicação, tamanho inadequado ou falta de palavras-chave.',
        tips: [
          'Use ferramentas como Screaming Frog ou SEMrush para análise em massa',
          'Identifique títulos duplicados - cada página deve ter um título único',
          'Verifique títulos muito longos (>60 caracteres) ou muito curtos (<30 caracteres)'
        ],
        tools: [
          {
            name: 'Screaming Frog SEO Spider',
            url: 'https://www.screamingfrog.co.uk/seo-spider/',
            type: 'freemium'
          },
          {
            name: 'Google Search Console',
            url: 'https://search.google.com/search-console',
            type: 'free'
          }
        ]
      },
      {
        stepNumber: 2,
        title: 'Pesquisa de intenção de busca',
        description: 'Entenda a real necessidade do usuário por trás de cada palavra-chave para criar títulos que respondam às suas perguntas.',
        tips: [
          'Analise os resultados atuais do Google para suas palavras-chave alvo',
          'Identifique se a intenção é informacional, navegacional, comercial ou transacional',
          'Use ferramentas como AnswerThePublic para entender perguntas comuns'
        ],
        warnings: [
          'Evite keyword stuffing - use palavras-chave de forma natural',
          'Não copie títulos de concorrentes - seja único e original'
        ]
      },
      {
        stepNumber: 3,
        title: 'Estrutura otimizada de títulos',
        description: 'Crie títulos seguindo a fórmula: Palavra-chave principal | Modificador | Marca.',
        tips: [
          'Coloque a palavra-chave principal no início (primeiros 30 caracteres)',
          'Use modificadores como "2025", "Guia Completo", "Passo a Passo"',
          'Mantenha entre 50-60 caracteres para exibição completa no Google',
          'Inclua a marca no final, separada por "|" ou "-"'
        ]
      },
      {
        stepNumber: 4,
        title: 'Implementação e teste',
        description: 'Implemente os novos títulos e monitore o impacto nas métricas de performance.',
        tips: [
          'Faça mudanças graduais para medir o impacto',
          'Use Google Search Console para monitorar CTR e impressões',
          'Aguarde 2-4 semanas para ver resultados significativos'
        ]
      }
    ],
    resources: [
      {
        title: 'Title Tag Guidelines do Google',
        url: 'https://developers.google.com/search/docs/appearance/title-link',
        type: 'Documentação oficial',
        officialSource: true
      },
      {
        title: 'AnswerThePublic - Pesquisa de intenção',
        url: 'https://answerthepublic.com/',
        type: 'Ferramenta de pesquisa',
        officialSource: false
      }
    ],
    commonMistakes: [
      'Repetir a mesma palavra-chave múltiplas vezes no título',
      'Criar títulos muito genéricos sem diferenciação',
      'Não incluir modificadores emocionais ou de urgência',
      'Ignorar a intenção de busca do usuário'
    ]
  },

  'core-web-vitals': {
    id: 'core-web-vitals',
    title: 'Melhorar Core Web Vitals',
    category: 'technical',
    difficulty: 'Avançado',
    estimatedTime: '4-6 horas',
    importance: 'critical',
    description: 'Os Core Web Vitals são métricas oficiais do Google que medem a experiência do usuário. Eles são fatores de ranking diretos e incluem LCP (carregamento), FID (interatividade) e CLS (estabilidade visual).',
    eeatPillars: ['experience', 'trust'],
    coreWebVitalsImpact: true,
    steps: [
      {
        stepNumber: 1,
        title: 'Diagnóstico atual com PageSpeed Insights',
        description: 'Meça a performance atual do seu site e identifique os problemas específicos de cada Core Web Vital.',
        tips: [
          'Teste tanto a versão mobile quanto desktop',
          'Use dados de campo (real user monitoring) quando disponível',
          'Priorize métricas mobile - Google usa mobile-first indexing'
        ],
        tools: [
          {
            name: 'PageSpeed Insights',
            url: 'https://pagespeed.web.dev/',
            type: 'free'
          },
          {
            name: 'Google Search Console - Core Web Vitals',
            url: 'https://search.google.com/search-console',
            type: 'free'
          }
        ]
      },
      {
        stepNumber: 2,
        title: 'Otimizar LCP (Largest Contentful Paint)',
        description: 'Melhore o tempo de carregamento do maior elemento visível. Meta: < 2.5 segundos.',
        tips: [
          'Otimize imagens: use WebP, lazy loading e dimensões apropriadas',
          'Use CDN para servir recursos estáticos mais rapidamente',
          'Implemente cache do navegador e servidor',
          'Minimize CSS e JavaScript críticos'
        ],
        warnings: [
          'Evite mudar o maior elemento após carregamento inicial',
          'Não bloqueie o rendering com CSS ou JS desnecessários'
        ]
      },
      {
        stepNumber: 3,
        title: 'Melhorar FID (First Input Delay)',
        description: 'Reduza o tempo de resposta à primeira interação do usuário. Meta: < 100ms.',
        tips: [
          'Divida código JavaScript em chunks menores',
          'Use web workers para processamento pesado',
          'Implemente code splitting e carregamento sob demanda',
          'Otimize ou remova scripts de terceiros desnecessários'
        ]
      },
      {
        stepNumber: 4,
        title: 'Minimizar CLS (Cumulative Layout Shift)',
        description: 'Reduza mudanças inesperadas no layout durante o carregamento. Meta: < 0.1.',
        tips: [
          'Defina dimensões explícitas para imagens e vídeos',
          'Reserve espaço para anúncios e embeds',
          'Use font-display: swap para fontes web',
          'Evite inserir conteúdo acima de conteúdo existente'
        ]
      }
    ],
    resources: [
      {
        title: 'Core Web Vitals - Guia completo',
        url: 'https://web.dev/vitals/',
        type: 'Documentação oficial',
        officialSource: true
      },
      {
        title: 'Ferramentas de medição Web Vitals',
        url: 'https://web.dev/vitals-tools/',
        type: 'Lista de ferramentas',
        officialSource: true
      }
    ],
    commonMistakes: [
      'Focar apenas em métricas de laboratório, ignorando dados de campo',
      'Otimizar apenas para desktop',
      'Não testar após implementar mudanças',
      'Tentar otimizar tudo de uma vez sem priorização'
    ]
  },

  'content-strategy': {
    id: 'content-strategy',
    title: 'Criar Estratégia de Conteúdo SEO',
    category: 'content',
    difficulty: 'Intermediário',
    estimatedTime: '3-4 horas',
    importance: 'high',
    description: 'Uma estratégia de conteúdo eficaz foca na criação de conteúdo útil, aprofundado e que demonstre E-E-A-T. O Google favorece conteúdo que responde completamente à intenção de busca do usuário.',
    eeatPillars: ['experience', 'expertise', 'authority', 'trust'],
    coreWebVitalsImpact: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Análise de intenção e gap de conteúdo',
        description: 'Identifique oportunidades de conteúdo baseadas na intenção de busca não atendida em seu nicho.',
        tips: [
          'Use Google Search Console para identificar consultas com impressões mas baixo CTR',
          'Analise os "People Also Ask" nos resultados de busca',
          'Identifique lacunas nos conteúdos dos concorrentes'
        ]
      },
      {
        stepNumber: 2,
        title: 'Estruturação baseada em E-E-A-T',
        description: 'Crie conteúdo que demonstre experiência prática, expertise técnica, autoridade e confiabilidade.',
        tips: [
          'Inclua experiências pessoais e casos reais (Experience)',
          'Cite fontes confiáveis e dados atualizados (Expertise)',
          'Demonstre credenciais e qualificações do autor (Authority)',
          'Use HTTPS, cite fontes e seja transparente sobre autoria (Trust)'
        ]
      },
      {
        stepNumber: 3,
        title: 'Formato longo e aprofundado',
        description: 'Crie conteúdo abrangente que explore o tópico completamente, seguindo a tendência de 2025.',
        tips: [
          'Mire em 1500+ palavras para tópicos complexos',
          'Use estrutura de pirâmide invertida - informação mais importante primeiro',
          'Inclua índice navegável para artigos longos',
          'Adicione elementos visuais: imagens, infográficos, vídeos'
        ]
      },
      {
        stepNumber: 4,
        title: 'Otimização técnica do conteúdo',
        description: 'Implemente otimizações on-page seguindo as melhores práticas modernas.',
        tips: [
          'Use H1 único com palavra-chave principal',
          'Distribua palavras-chave e sinônimos naturalmente',
          'Otimize meta description para aumentar CTR',
          'Implemente schema markup relevante'
        ]
      }
    ],
    resources: [
      {
        title: 'Quality Rater Guidelines do Google',
        url: 'https://static.googleusercontent.com/media/guidelines.raterhub.com/en//searchqualityevaluatorguidelines.pdf',
        type: 'Documentação oficial',
        officialSource: true
      },
      {
        title: 'E-E-A-T e qualidade de conteúdo',
        url: 'https://developers.google.com/search/blog/2022/12/google-raters-guidelines-e-e-a-t',
        type: 'Blog oficial do Google',
        officialSource: true
      }
    ],
    commonMistakes: [
      'Criar conteúdo superficial que não responde completamente à consulta',
      'Copiar ou "melhorar" conteúdo de concorrentes sem adicionar valor único',
      'Ignorar a importância da autoria e credibilidade',
      'Não atualizar conteúdo com informações recentes'
    ]
  },

  'schema-markup': {
    id: 'schema-markup',
    title: 'Implementar Schema Markup',
    category: 'technical',
    difficulty: 'Avançado',
    estimatedTime: '2-4 horas',
    importance: 'medium',
    description: 'Schema markup (dados estruturados) ajuda o Google a entender melhor seu conteúdo e pode gerar rich snippets nos resultados de busca, aumentando a visibilidade e CTR.',
    eeatPillars: ['trust', 'authority'],
    coreWebVitalsImpact: false,
    steps: [
      {
        stepNumber: 1,
        title: 'Identifique oportunidades de schema',
        description: 'Determine quais tipos de schema são relevantes para seu conteúdo e negócio.',
        tips: [
          'Article schema para blog posts e artigos',
          'Organization schema para informações da empresa',
          'LocalBusiness schema para negócios locais',
          'Product/Review schema para e-commerce',
          'FAQ schema para páginas com perguntas frequentes'
        ]
      },
      {
        stepNumber: 2,
        title: 'Implementação do código JSON-LD',
        description: 'Adicione o schema markup usando JSON-LD, o formato recomendado pelo Google.',
        tips: [
          'Use JSON-LD em vez de Microdata ou RDFa',
          'Coloque o código no <head> ou antes do </body>',
          'Mantenha os dados sincronizados com o conteúdo visível',
          'Use o schema.org como referência oficial'
        ],
        tools: [
          {
            name: 'Schema.org',
            url: 'https://schema.org/',
            type: 'free'
          },
          {
            name: 'Google Schema Markup Generator',
            url: 'https://technicalseo.com/tools/schema-markup-generator/',
            type: 'free'
          }
        ]
      },
      {
        stepNumber: 3,
        title: 'Validação e teste',
        description: 'Use ferramentas oficiais do Google para validar e testar seu schema markup.',
        tips: [
          'Teste com Rich Results Test do Google',
          'Valide com Structured Data Testing Tool',
          'Monitore erros no Google Search Console',
          'Teste diferentes tipos de rich snippets'
        ],
        tools: [
          {
            name: 'Rich Results Test',
            url: 'https://search.google.com/test/rich-results',
            type: 'free'
          },
          {
            name: 'Structured Data Testing Tool',
            url: 'https://validator.schema.org/',
            type: 'free'
          }
        ]
      }
    ],
    resources: [
      {
        title: 'Guia de dados estruturados do Google',
        url: 'https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data',
        type: 'Documentação oficial',
        officialSource: true
      },
      {
        title: 'Schema.org Documentation',
        url: 'https://schema.org/docs/documents.html',
        type: 'Documentação técnica',
        officialSource: true
      }
    ],
    commonMistakes: [
      'Adicionar dados que não estão visíveis na página',
      'Usar schema markup para tentar manipular resultados',
      'Não manter dados estruturados atualizados',
      'Implementar schema incorretamente sem validação'
    ]
  }
};

// Função para buscar tópico por título ou palavras-chave
export function findTopicByKeywords(query: string): SeoTopic | null {
  const normalizedQuery = query.toLowerCase();
  
  for (const topic of Object.values(seoKnowledgeBase)) {
    if (topic.title.toLowerCase().includes(normalizedQuery) ||
        topic.description.toLowerCase().includes(normalizedQuery)) {
      return topic;
    }
  }
  
  return null;
}

// Função para obter tópicos por categoria
export function getTopicsByCategory(category: SeoTopic['category']): SeoTopic[] {
  return Object.values(seoKnowledgeBase).filter(topic => topic.category === category);
}

// Função para obter tópicos por pilar E-E-A-T
export function getTopicsByEEATPillar(pillar: 'experience' | 'expertise' | 'authority' | 'trust'): SeoTopic[] {
  return Object.values(seoKnowledgeBase).filter(topic => 
    topic.eeatPillars.includes(pillar)
  );
}