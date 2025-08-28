export interface Option {
  value: string;
  text: string;
  points: { [key: string]: number };
}

export interface Question {
  id: number;
  question: string;
  options: Option[];
}

export const seoQuestions: Question[] = [
  {
    id: 1,
    question: "Qual o principal objetivo do seu negócio com SEO?",
    options: [
      { value: "traffic", text: "Aumentar visitas no site/blog", points: { content: 3, technical: 1 } },
      { value: "leads", text: "Gerar mais leads ou contatos", points: { conversion: 3, content: 2 } },
      { value: "sales", text: "Vender mais online", points: { conversion: 3, technical: 2 } },
      { value: "authority", text: "Melhorar a autoridade/marca no Google", points: { authority: 3, content: 2 } },
      { value: "local", text: "Posicionar meu negócio localmente (Google Maps)", points: { local: 3, technical: 1 } }
    ]
  },
  {
    id: 2,
    question: "Como você avalia o nível atual da sua presença no Google?",
    options: [
      { value: "none", text: "Nunca fiz nada de SEO", points: { maturity: 0 } },
      { value: "basic", text: "Tenho site, mas não aparece nas buscas", points: { maturity: 1 } },
      { value: "some", text: "Já ranqueio em algumas palavras, mas quero melhorar", points: { maturity: 2 } },
      { value: "good", text: "Tenho bom tráfego orgânico, quero escalar", points: { maturity: 3 } },
      { value: "advanced", text: "Tenho equipe/agência cuidando, quero otimizar", points: { maturity: 4 } }
    ]
  },
  {
    id: 3,
    question: "Você já produz conteúdos otimizados para SEO?",
    options: [
      { value: "no-content", text: "Não produzo conteúdo", points: { maturity: 0, content: 1 } },
      { value: "no-seo", text: "Sim, mas sem foco em SEO", points: { maturity: 1, content: 2 } },
      { value: "keywords", text: "Sim, com foco em palavras-chave específicas", points: { maturity: 2, content: 3 } },
      { value: "calendar", text: "Tenho calendário editorial baseado em SEO", points: { maturity: 3, content: 4 } }
    ]
  },
  {
    id: 4,
    question: "Seu site está tecnicamente preparado para SEO?",
    options: [
      { value: "unknown", text: "Não sei dizer", points: { maturity: 0, technical: 1 } },
      { value: "no", text: "Acho que não", points: { maturity: 1, technical: 1 } },
      { value: "ok", text: "Está OK, mas pode melhorar", points: { maturity: 2, technical: 2 } },
      { value: "optimized", text: "Sim, já foi otimizado tecnicamente", points: { maturity: 3, technical: 4 } }
    ]
  },
  {
    id: 5,
    question: "Você acompanha resultados com alguma ferramenta?",
    options: [
      { value: "none", text: "Não acompanho nada", points: { maturity: 0 } },
      { value: "analytics", text: "Só vejo o Google Analytics básico", points: { maturity: 1 } },
      { value: "both", text: "Uso Google Search Console e Analytics juntos", points: { maturity: 2 } },
      { value: "advanced", text: "Tenho dashboards e métricas de SEO configuradas", points: { maturity: 3 } }
    ]
  },
  {
    id: 6,
    question: "Qual é a sua maior dificuldade com SEO hoje?",
    options: [
      { value: "start", text: "Não sei por onde começar", points: { content: 2, technical: 2 } },
      { value: "time", text: "Falta de tempo ou equipe", points: { content: 3, authority: 1 } },
      { value: "understanding", text: "Não entendo o que está funcionando", points: { technical: 2, conversion: 2 } },
      { value: "content-quality", text: "Dificuldade em produzir conteúdo bom", points: { content: 4 } },
      { value: "competition", text: "Concorrência forte nos resultados", points: { authority: 3, content: 2 } }
    ]
  },
  {
    id: 7,
    question: "Qual seu orçamento mensal para investir em SEO?",
    options: [
      { value: "none", text: "Nenhum por enquanto", points: { budget: 0 } },
      { value: "low", text: "Até R$ 500", points: { budget: 1 } },
      { value: "medium", text: "R$ 500 a R$ 2.000", points: { budget: 2 } },
      { value: "high", text: "Acima de R$ 2.000", points: { budget: 3 } }
    ]
  },
  {
    id: 8,
    question: "Quanto tempo por semana você pode dedicar ao SEO?",
    options: [
      { value: "minimal", text: "Menos de 2 horas", points: { time: 1 } },
      { value: "some", text: "2 a 5 horas", points: { time: 2 } },
      { value: "good", text: "5 a 10 horas", points: { time: 3 } },
      { value: "dedicated", text: "Mais de 10 horas", points: { time: 4 } }
    ]
  }
];

export interface Scores {
  [key: string]: number;
}

export interface SEOAnalysis {
  maturityLevel: string;
  strategicFocus: string;
  estimatedTime: string;
  scores: Scores;
}

export function analyzeSEOAnswers(answers: { [key: number]: string }): SEOAnalysis {
  const scores: Scores = { maturity: 0, content: 0, technical: 0, authority: 0, conversion: 0, local: 0, budget: 0, time: 0 };
  
  seoQuestions.forEach(q => {
    const answer = answers[q.id];
    const selectedOption = q.options.find(opt => opt.value === answer);
    if (selectedOption?.points) {
      Object.keys(selectedOption.points).forEach(key => {
        scores[key] = (scores[key] || 0) + selectedOption.points[key];
      });
    }
  });

  let maturityLevel = 'Iniciante';
  if (scores.maturity >= 8) maturityLevel = 'Avançado';
  else if (scores.maturity >= 4) maturityLevel = 'Emergente';

  const focusAreas = ['content', 'technical', 'authority', 'conversion', 'local'];
  let strategicFocus = focusAreas.reduce((a, b) => scores[a] > scores[b] ? a : b);
  const focusMap: { [key: string]: string } = { 
    content: 'Conteúdo', 
    technical: 'Técnico', 
    authority: 'Autoridade', 
    conversion: 'Conversão', 
    local: 'Local SEO' 
  };

  let estimatedTime = '3-6 meses';
  if (scores.maturity >= 6 && scores.budget >= 2) estimatedTime = '2-4 meses';
  else if (scores.maturity <= 2) estimatedTime = '6-12 meses';

  return { 
    maturityLevel, 
    strategicFocus: focusMap[strategicFocus], 
    estimatedTime, 
    scores 
  };
}

export const learningModules = [
  {
    id: 'fundamentals',
    title: 'Fundamentos do SEO',
    description: 'Entenda como o Google funciona e os pilares básicos do SEO.',
    duration: '45 min',
    videos: 5,
    completed: true,
    progress: 100,
    icon: 'fa-graduation-cap',
    color: 'secondary'
  },
  {
    id: 'keyword-research',
    title: 'Pesquisa de Palavras-chave',
    description: 'Aprenda a encontrar e analisar palavras-chave estratégicas.',
    duration: '60 min',
    videos: 6,
    completed: false,
    progress: 60,
    icon: 'fa-search',
    color: 'primary'
  },
  {
    id: 'content-optimization',
    title: 'Otimização de Conteúdo',
    description: 'Técnicas para criar conteúdo que ranqueia bem no Google.',
    duration: '75 min',
    videos: 8,
    completed: false,
    progress: 0,
    icon: 'fa-edit',
    color: 'muted',
    locked: true
  },
  {
    id: 'technical-seo',
    title: 'SEO Técnico',
    description: 'Otimizações técnicas para melhorar a performance do site.',
    duration: '90 min',
    videos: 10,
    completed: false,
    progress: 0,
    icon: 'fa-cogs',
    color: 'muted',
    locked: true
  },
  {
    id: 'link-building',
    title: 'Link Building',
    description: 'Estratégias para conseguir backlinks de qualidade.',
    duration: '50 min',
    videos: 6,
    completed: false,
    progress: 0,
    icon: 'fa-link',
    color: 'muted',
    locked: true
  },
  {
    id: 'local-seo',
    title: 'SEO Local',
    description: 'Otimize seu negócio para buscas locais e Google Maps.',
    duration: '40 min',
    videos: 5,
    completed: false,
    progress: 0,
    icon: 'fa-map-marker-alt',
    color: 'muted',
    locked: true
  }
];
