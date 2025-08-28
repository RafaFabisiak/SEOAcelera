import React, { useState, useEffect, useRef } from 'react';

interface Answer {
    [key: number]: string;
}

interface Point {
    [key: string]: number;
}

interface Option {
    value: string;
    text: string;
    points: Point;
}

interface Question {
    id: number;
    question: string;
    options: Option[];
}

interface Scores {
    [key: string]: number;
}

interface SEOAnalysis {
    maturityLevel: string;
    strategicFocus: string;
    estimatedTime: string;
    scores: Scores;
}

interface SEAAnalysis {
    experienceLevel: string;
    platformFocus: string;
    budgetRange: string;
    scores: Scores;
}
import Chart from 'chart.js/auto';

const GoogleStrategies = () => {
    const [section, setSection] = useState('home'); // home, seo-quiz, sea-quiz, seo-results, sea-results
    const [currentSEOQuestion, setCurrentSEOQuestion] = useState(0);
    const [currentSEAQuestion, setCurrentSEAQuestion] = useState(0);
    const [seoAnswers, setSeoAnswers] = useState<Answer>({});
    const [seaAnswers, setSeaAnswers] = useState<Answer>({});

    const seoRadarChartRef = useRef<HTMLCanvasElement>(null);
    const seaRadarChartRef = useRef<HTMLCanvasElement>(null);
    const seoChartInstance = useRef<Chart | null>(null);
    const seaChartInstance = useRef<Chart | null>(null);

    // Data for questions and analysis (converted from the original script)
    const seoQuestions = [
        {
            id: 1,
            question: "Qual o principal objetivo do seu negócio with SEO?",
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
    const seaQuestions = [
        {
            id: 1,
            question: "Qual o principal objetivo dos seus anúncios pagos?",
            options: [
                { value: "awareness", text: "Aumentar conhecimento da marca", points: { awareness: 3, display: 2 } },
                { value: "leads", text: "Gerar mais leads qualificados", points: { conversion: 3, search: 2 } },
                { value: "sales", text: "Aumentar vendas online", points: { conversion: 4, search: 3 } },
                { value: "traffic", text: "Direcionar tráfego para o site", points: { search: 2, social: 2 } },
                { value: "app", text: "Instalar aplicativo ou inscrições", points: { mobile: 3, social: 2 } }
            ]
        },
        {
            id: 2,
            question: "Qual sua experiência atual com anúncios pagos?",
            options: [
                { value: "none", text: "Nunca fiz anúncios pagos", points: { experience: 0 } },
                { value: "basic", text: "Já tentei, mas sem muito sucesso", points: { experience: 1 } },
                { value: "some", text: "Tenho alguma experiência e alguns resultados", points: { experience: 2 } },
                { value: "good", text: "Experiência boa, quero otimizar", points: { experience: 3 } },
                { value: "expert", text: "Muito experiente, busco estratégias avançadas", points: { experience: 4 } }
            ]
        },
        {
            id: 3,
            question: "Qual seu orçamento mensal para anúncios pagos?",
            options: [
                { value: "minimal", text: "Até R$ 500", points: { budget: 1, search: 2 } },
                { value: "small", text: "R$ 500 a R$ 2.000", points: { budget: 2, search: 3 } },
                { value: "medium", text: "R$ 2.000 a R$ 10.000", points: { budget: 3, display: 2 } },
                { value: "large", text: "Acima de R$ 10.000", points: { budget: 4, display: 3 } }
            ]
        },
        {
            id: 4,
            question: "Qual plataforma de anúncios você tem maior interesse?",
            options: [
                { value: "google", text: "Google Ads (Busca e Display)", points: { search: 4, display: 2 } },
                { value: "facebook", text: "Facebook e Instagram Ads", points: { social: 4, mobile: 2 } },
                { value: "multiple", text: "Múltiplas plataformas integradas", points: { search: 2, social: 2, display: 2 } },
                { value: "youtube", text: "YouTube Ads (Vídeo)", points: { video: 4, awareness: 2 } },
                { value: "linkedin", text: "LinkedIn Ads (B2B)", points: { b2b: 4, social: 2 } }
            ]
        },
        {
            id: 5,
            question: "Que tipo de negócio você tem?",
            options: [
                { value: "ecommerce", text: "E-commerce/Loja Virtual", points: { conversion: 3, search: 3 } },
                { value: "service", text: "Prestação de Serviços", points: { leads: 3, local: 2 } },
                { value: "b2b", text: "Negócio B2B", points: { b2b: 4, leads: 2 } },
                { value: "content", text: "Blog/Conteúdo", points: { awareness: 3, display: 2 } },
                { value: "app", text: "Aplicativo Mobile", points: { mobile: 4, social: 2 } }
            ]
        },
        {
            id: 6,
            question: "Como você acompanha conversões atualmente?",
            options: [
                { value: "none", text: "Não acompanho conversões", points: { tracking: 0 } },
                { value: "basic", text: "Analytics básico", points: { tracking: 1 } },
                { value: "pixels", text: "Pixels do Facebook/Google configurados", points: { tracking: 2 } },
                { value: "advanced", text: "Tracking completo com eventos personalizados", points: { tracking: 3 } }
            ]
        },
        {
            id: 7,
            question: "Qual sua maior dificuldade com anúncios pagos?",
            options: [
                { value: "setup", text: "Não sei como configurar campanhas", points: { search: 2, social: 2 } },
                { value: "optimization", text: "Otimizar campanhas para melhor ROI", points: { conversion: 3 } },
                { value: "targeting", text: "Encontrar o público-alvo certo", points: { social: 3, display: 2 } },
                { value: "creative", text: "Criar anúncios que convertem", points: { creative: 3, video: 2 } },
                { value: "budget", text: "Gerenciar orçamento eficientemente", points: { budget_mgmt: 3 } }
            ]
        },
        {
            id: 8,
            question: "Quanto tempo por semana você pode dedicar aos anúncios?",
            options: [
                { value: "minimal", text: "Menos de 2 horas", points: { time: 1 } },
                { value: "some", text: "2 a 5 horas", points: { time: 2 } },
                { value: "good", text: "5 a 10 horas", points: { time: 3 } },
                { value: "dedicated", text: "Mais de 10 horas (dedicação total)", points: { time: 4 } }
            ]
        }
    ];

    const analyzeSEOAnswers = (): SEOAnalysis => {
        const scores: Scores = { maturity: 0, content: 0, technical: 0, authority: 0, conversion: 0, local: 0, budget: 0, time: 0 };
        seoQuestions.forEach(q => {
            const answer = seoAnswers[q.id];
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
        const focusMap: { [key: string]: string } = { content: 'Conteúdo', technical: 'Técnico', authority: 'Autoridade', conversion: 'Conversão', local: 'Local SEO' };

        let estimatedTime = '3-6 meses';
        if (scores.maturity >= 6 && scores.budget >= 2) estimatedTime = '2-4 meses';
        else if (scores.maturity <= 2) estimatedTime = '6-12 meses';

        return { maturityLevel, strategicFocus: focusMap[strategicFocus], estimatedTime, scores };
    };

    const analyzeSEAAnswers = (): SEAAnalysis => {
        const scores: Scores = { experience: 0, budget: 0, search: 0, social: 0, display: 0, video: 0, mobile: 0, b2b: 0, tracking: 0, time: 0 };
        seaQuestions.forEach(q => {
            const answer = seaAnswers[q.id];
            const selectedOption = q.options.find(opt => opt.value === answer);
            if (selectedOption?.points) {
                Object.keys(selectedOption.points).forEach(key => {
                    scores[key] = (scores[key] || 0) + selectedOption.points[key];
                });
            }
        });

        let experienceLevel = 'Iniciante';
        if (scores.experience >= 10) experienceLevel = 'Avançado';
        else if (scores.experience >= 5) experienceLevel = 'Intermediário';

        const platforms = ['search', 'social', 'display', 'video'];
        let platformFocus = platforms.reduce((a, b) => scores[a] > scores[b] ? a : b);
        const platformMap: { [key: string]: string } = { search: 'Google Ads', social: 'Social Media', display: 'Display Ads', video: 'YouTube Ads' };

        let budgetRange = 'Até R$ 500';
        if (scores.budget >= 10) budgetRange = 'R$ 10.000+';
        else if (scores.budget >= 6) budgetRange = 'R$ 2.000-10.000';
        else if (scores.budget >= 4) budgetRange = 'R$ 500-2.000';

        return { experienceLevel, platformFocus: platformMap[platformFocus], budgetRange, scores };
    };

    const seoAnalysis: SEOAnalysis | null = section === 'seo-results' ? analyzeSEOAnswers() : null;
    const seaAnalysis: SEAAnalysis | null = section === 'sea-results' ? analyzeSEAAnswers() : null;

    useEffect(() => {
        if (section === 'seo-results' && seoRadarChartRef.current && seoAnalysis) {
            if (seoChartInstance.current) {
                seoChartInstance.current.destroy();
            }
            const ctx = seoRadarChartRef.current.getContext('2d');
            if (ctx) {
                seoChartInstance.current = new Chart(ctx, {
                    type: 'radar',
                    data: {
                        labels: ['Maturidade', 'Conteúdo', 'Técnico', 'Autoridade', 'Conversão'],
                        datasets: [{
                            label: 'Pontuação SEO',
                            data: [seoAnalysis.scores.maturity, seoAnalysis.scores.content, seoAnalysis.scores.technical, seoAnalysis.scores.authority, seoAnalysis.scores.conversion],
                            backgroundColor: 'rgba(34, 197, 94, 0.2)',
                            borderColor: 'rgba(34, 197, 94, 1)',
                            pointBackgroundColor: 'rgba(34, 197, 94, 1)',
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            r: {
                                angleLines: {
                                    color: 'rgba(0, 0, 0, 0.1)'
                                },
                                grid: {
                                    color: 'rgba(0, 0, 0, 0.1)'
                                },
                                pointLabels: {
                                    font: {
                                        size: 14,
                                        weight: 'bold'
                                    }
                                },
                                suggestedMin: 0,
                                suggestedMax: 12
                            }
                        },
                        plugins: {
                            legend: {
                                position: 'bottom'
                            }
                        }
                    }
                });
            }
        }
    }, [section, seoAnalysis]);

    useEffect(() => {
        if (section === 'sea-results' && seaRadarChartRef.current && seaAnalysis) {
            if (seaChartInstance.current) {
                seaChartInstance.current.destroy();
            }
            const ctx = seaRadarChartRef.current.getContext('2d');
            if (ctx) {
                seaChartInstance.current = new Chart(ctx, {
                    type: 'radar',
                    data: {
                        labels: ['Experiência', 'Orçamento', 'Search', 'Social', 'Tracking'],
                        datasets: [{
                            label: 'Pontuação SEA',
                            data: [seaAnalysis.scores.experience, seaAnalysis.scores.budget, seaAnalysis.scores.search, seaAnalysis.scores.social, seaAnalysis.scores.tracking],
                            backgroundColor: 'rgba(59, 130, 246, 0.2)',
                            borderColor: 'rgba(59, 130, 246, 1)',
                            pointBackgroundColor: 'rgba(59, 130, 246, 1)',
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        scales: {
                            r: {
                                angleLines: {
                                    color: 'rgba(0, 0, 0, 0.1)'
                                },
                                grid: {
                                    color: 'rgba(0, 0, 0, 0.1)'
                                },
                                pointLabels: {
                                    font: {
                                        size: 14,
                                        weight: 'bold'
                                    }
                                },
                                suggestedMin: 0,
                                suggestedMax: 12
                            }
                        },
                        plugins: {
                            legend: {
                                position: 'bottom'
                            }
                        }
                    }
                });
            }
        }
    }, [section, seaAnalysis]);


    const handleNextSEOQuestion = (): void => {
        if (!seoAnswers[seoQuestions[currentSEOQuestion].id]) {
            alert('Por favor, selecione uma opção.');
            return;
        }
        if (currentSEOQuestion < seoQuestions.length - 1) {
            setCurrentSEOQuestion(currentSEOQuestion + 1);
        } else {
            setSection('seo-results');
        }
    };

    const handleNextSEAQuestion = (): void => {
        if (!seaAnswers[seaQuestions[currentSEAQuestion].id]) {
            alert('Por favor, selecione uma opção.');
            return;
        }
        if (currentSEAQuestion < seaQuestions.length - 1) {
            setCurrentSEAQuestion(currentSEAQuestion + 1);
        } else {
            setSection('sea-results');
        }
    };

    const renderSEOActionPlan = (): JSX.Element | null => {
        if (!seoAnalysis) return null;
        const plans = {
            'Iniciante': {
                steps: [
                    { title: 'Configuração Básica e Auditoria', time: '2 semanas', priority: 'Alta', description: 'Instalar ferramentas essenciais e fazer diagnóstico técnico inicial.', example: 'Configure Google Analytics, Search Console, instale Yoast SEO (WordPress)', icon: 'fa-wrench' },
                    { title: 'Pesquisa de Palavras-chave', time: '1 semana', priority: 'Alta', description: 'Identificar palavras-chave relevantes com baixa competição.', example: 'Use "como fazer SEO para dentistas" ao invés de apenas "SEO"', icon: 'fa-search' },
                    { title: 'Otimização On-Page Básica', time: '3 semanas', priority: 'Alta', description: 'Otimizar títulos, meta descriptions e estrutura de headings.', example: 'Título: "Guia Completo de SEO para Iniciantes [2024]"', icon: 'fa-file-alt' },
                    { title: 'Criação de Conteúdo Inicial', time: '4 semanas', priority: 'Média', description: 'Produzir 8-12 artigos otimizados focados nas palavras-chave selecionadas.', example: 'Blog posts de 1000+ palavras respondendo dúvidas do seu público', icon: 'fa-feather-alt' }
                ],
                risks: ['Falta de conhecimento técnico', 'Tempo limitado para produção de conteúdo'],
                alternatives: ['Contratar freelancer SEO', 'Usar templates de conteúdo', 'Focar em long tail keywords']
            },
            'Emergente': {
                steps: [
                    { title: 'Auditoria Técnica Completa', time: '2 semanas', priority: 'Alta', description: 'Identificar e corrigir problemas técnicos que impedem o crescimento.', example: 'Melhorar Core Web Vitals, corrigir erros 404, implementar schema markup', icon: 'fa-tasks' },
                    { title: 'Estratégia de Content Clusters', time: '3 semanas', priority: 'Alta', description: 'Criar clusters de conteúdo interligado para construir autoridade topical.', example: 'Página pilar "Marketing Digital" + 10 subtópicos relacionados', icon: 'fa-sitemap' },
                    { title: 'Otimização para Conversão', time: '2 semanas', priority: 'Média', description: 'Implementar CTAs, landing pages e funis de conversão.', example: 'Adicionar formulários de lead magnet em posts de alta performance', icon: 'fa-bullseye' },
                    { title: 'Link Building Inicial', time: '4 semanas', priority: 'Média', description: 'Começar estratégia de construção de backlinks de qualidade.', example: 'Guest posts em blogs do nicho, parcerias e menções', icon: 'fa-link' }
                ],
                risks: ['Competição crescente', 'Necessidade de investimento em ferramentas'],
                alternatives: ['Automatizar parte da produção', 'Parcerias estratégicas', 'Foco em nichos específicos']
            },
            'Avançado': {
                steps: [
                    { title: 'Otimização Técnica Avançada', time: '3 semanas', priority: 'Alta', description: 'Implementar técnicas avançadas de SEO técnico e performance.', example: 'Core Web Vitals otimizados, JavaScript SEO, estrutura de dados avançada', icon: 'fa-cogs' },
                    { title: 'Estratégia de Autoridade', time: '6 semanas', priority: 'Alta', description: 'Escalar link building e construir autoridade de domínio.', example: 'Campanhas de RP digital, colaborações com influenciadores', icon: 'fa-crown' },
                    { title: 'SEO Internacional/Multilíngue', time: '4 semanas', priority: 'Média', description: 'Expandir para novos mercados e idiomas.', example: 'Implementar hreflang, adaptar conteúdo para diferentes regiões', icon: 'fa-globe-americas' },
                    { title: 'Automação e Escalabilidade', time: '3 semanas', priority: 'Média', description: 'Implementar ferramentas e processos para escalar operações.', example: 'APIs para monitoramento, automação de relatórios, IA para conteúdo', icon: 'fa-robot' }
                ],
                risks: ['Saturação do mercado', 'Mudanças de algoritmo'],
                alternatives: ['Diversificar canais', 'Investir em novas tecnologias', 'Expandir equipe']
            }
        };
        const plan = plans[seoAnalysis.maturityLevel];
        if (!plan) return null;

        return (
            <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-3xl font-extrabold text-gray-800 mb-8 flex items-center gap-3"><i className="fas fa-tasks text-green-600"></i>Plano de Ação SEO</h3>
                <div className="space-y-6">
                    {plan.steps.map((step, index) => (
                        <div key={index} className="bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden transition-all hover:shadow-xl">
                            <div className="p-6">
                                <div className="flex items-start gap-6">
                                    <div className="bg-green-100 text-green-600 rounded-full w-12 h-12 flex items-center justify-center text-xl">
                                        <i className={`fas ${step.icon}`}></i>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-2">
                                            <h4 className="text-xl font-bold text-gray-900">{step.title}</h4>
                                            <div className="flex items-center gap-4">
                                                <span className={`px-3 py-1 text-sm font-semibold rounded-full ${step.priority === 'Alta' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>{step.priority}</span>
                                                <span className="text-sm text-gray-600 flex items-center gap-1.5"><i className="fas fa-clock"></i>{step.time}</span>
                                            </div>
                                        </div>
                                        <p className="text-gray-600 mb-4">{step.description}</p>
                                        <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
                                            <p className="text-sm text-green-800"><strong><i className="fas fa-lightbulb mr-2"></i>Exemplo prático:</strong> {step.example}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="grid md:grid-cols-2 gap-8 mt-10">
                    <div className="bg-red-50 border-2 border-dashed border-red-200 rounded-xl p-6">
                        <h4 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-3"><i className="fas fa-exclamation-triangle"></i>Riscos Potenciais</h4>
                        <ul className="space-y-2">
                            {plan.risks.map((risk, i) => <li key={i} className="text-red-700 flex items-start gap-2"><i className="fas fa-shield-alt mt-1"></i><span>{risk}</span></li>)}
                        </ul>
                    </div>
                    <div className="bg-blue-50 border-2 border-dashed border-blue-200 rounded-xl p-6">
                        <h4 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-3"><i className="fas fa-lightbulb"></i>Alternativas Inteligentes</h4>
                        <ul className="space-y-2">
                            {plan.alternatives.map((alt, i) => <li key={i} className="text-blue-700 flex items-start gap-2"><i className="fas fa-check-circle mt-1"></i><span>{alt}</span></li>)}
                        </ul>
                    </div>
                </div>
            </div>
        );
    };

    const renderSEAActionPlan = (): JSX.Element | null => {
        if (!seaAnalysis) return null;
        const plans = {
            'Iniciante': {
                steps: [
                    { title: 'Configuração de Contas e Pixels', time: '1 semana', priority: 'Alta', description: 'Configurar contas nas plataformas e implementar tracking básico.', example: 'Criar conta Google Ads, instalar Google Tag Manager e Facebook Pixel', icon: 'fa-tools' },
                    { title: 'Pesquisa de Público-Alvo', time: '1 semana', priority: 'Alta', description: 'Definir personas e segmentações para as campanhas.', example: 'Mulheres 25-45 anos interessadas em fitness e alimentação saudável', icon: 'fa-users' },
                    { title: 'Primeira Campanha de Teste', time: '2 semanas', priority: 'Alta', description: 'Lançar campanha com orçamento controlado para validar estratégia.', example: 'Campanha de busca com R$ 20/dia focada em 5-10 palavras-chave', icon: 'fa-vial' },
                    { title: 'Otimização Baseada em Dados', time: '3 semanas', priority: 'Média', description: 'Analisar resultados e otimizar campanhas com base nos dados.', example: 'Pausar keywords com CPA alto, aumentar budget em anúncios com melhor ROI', icon: 'fa-chart-line' }
                ],
                risks: ['Orçamento limitado queimado rapidamente', 'Falta de experiência em otimização'],
                alternatives: ['Começar com campanhas automáticas', 'Contratar consultor freelancer', 'Usar templates prontos']
            },
            'Intermediário': {
                steps: [
                    { title: 'Auditoria e Reestruturação', time: '2 semanas', priority: 'Alta', description: 'Analisar campanhas existentes e reestruturar para melhor performance.', example: 'Segregar campanhas por produto/serviço, implementar estrutura SKAG', icon: 'fa-search-dollar' },
                    { title: 'Implementação de Conversões Avançadas', time: '1 semana', priority: 'Alta', description: 'Configurar tracking de conversões detalhado e eventos personalizados.', example: 'Rastrear micro-conversões: tempo no site, páginas visitadas, downloads', icon: 'fa-crosshairs' },
                    { title: 'Estratégias de Remarketing', time: '3 semanas', priority: 'Média', description: 'Criar campanhas para re-engajar visitantes e clientes anteriores.', example: 'Remarketing para carrinho abandonado com desconto especial', icon: 'fa-retweet' },
                    { title: 'Expansão Multicanal', time: '4 semanas', priority: 'Média', description: 'Expandir para novas plataformas e formatos de anúncios.', example: 'YouTube Ads para vídeos, LinkedIn para B2B, Shopping Ads para e-commerce', icon: 'fa-network-wired' }
                ],
                risks: ['Complexidade crescente das campanhas', 'Competição aumentando custos'],
                alternatives: ['Focar em nichos específicos', 'Automatizar otimizações', 'Testar novos formatos creativos']
            },
            'Avançado': {
                steps: [
                    { title: 'Automação e Machine Learning', time: '3 semanas', priority: 'Alta', description: 'Implementar estratégias automatizadas e usar IA para otimização.', example: 'Smart Bidding, Dynamic Search Ads, Automated Extensions', icon: 'fa-robot' },
                    { title: 'Atribuição Avançada', time: '2 semanas', priority: 'Alta', description: 'Implementar modelos de atribuição personalizados.', example: 'Modelo de atribuição baseado em dados, cross-device tracking', icon: 'fa-project-diagram' },
                    { title: 'Estratégias de Brand Awareness', time: '4 semanas', priority: 'Média', description: 'Campanhas focadas em construção de marca e recall.', example: 'Video campaigns no YouTube, Display campaigns em sites premium', icon: 'fa-bullhorn' },
                    { title: 'Integração com Ferramentas Avançadas', time: '3 semanas', priority: 'Média', description: 'Conectar campanhas com CRM, BI e outras ferramentas empresariais.', example: 'Integração com Salesforce, dashboards personalizados, APIs', icon: 'fa-plug' }
                ],
                risks: ['Mudanças constantes nas plataformas', 'Necessidade de orçamentos altos'],
                alternatives: ['Diversificar plataformas', 'Investir em equipe especializada', 'Automatizar processos']
            }
        };
        const plan = plans[seaAnalysis.experienceLevel];
        if (!plan) return null;

        return (
            <div className="bg-gray-50 rounded-2xl p-8">
                <h3 className="text-3xl font-extrabold text-gray-800 mb-8 flex items-center gap-3"><i className="fas fa-rocket text-blue-600"></i>Plano de Ação SEA</h3>
                <div className="space-y-6">
                    {plan.steps.map((step, index) => (
                        <div key={index} className="bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden transition-all hover:shadow-xl">
                            <div className="p-6">
                                <div className="flex items-start gap-6">
                                    <div className="bg-blue-100 text-blue-600 rounded-full w-12 h-12 flex items-center justify-center text-xl">
                                        <i className={`fas ${step.icon}`}></i>
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-2">
                                            <h4 className="text-xl font-bold text-gray-900">{step.title}</h4>
                                            <div className="flex items-center gap-4">
                                                <span className={`px-3 py-1 text-sm font-semibold rounded-full ${step.priority === 'Alta' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>{step.priority}</span>
                                                <span className="text-sm text-gray-600 flex items-center gap-1.5"><i className="fas fa-clock"></i>{step.time}</span>
                                            </div>
                                        </div>
                                        <p className="text-gray-600 mb-4">{step.description}</p>
                                        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                                            <p className="text-sm text-blue-800"><strong><i className="fas fa-lightbulb mr-2"></i>Exemplo prático:</strong> {step.example}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="grid md:grid-cols-2 gap-8 mt-10">
                    <div className="bg-red-50 border-2 border-dashed border-red-200 rounded-xl p-6">
                        <h4 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-3"><i className="fas fa-exclamation-triangle"></i>Riscos Potenciais</h4>
                        <ul className="space-y-2">
                            {plan.risks.map((risk, i) => <li key={i} className="text-red-700 flex items-start gap-2"><i className="fas fa-shield-alt mt-1"></i><span>{risk}</span></li>)}
                        </ul>
                    </div>
                    <div className="bg-purple-50 border-2 border-dashed border-purple-200 rounded-xl p-6">
                        <h4 className="text-xl font-bold text-purple-800 mb-4 flex items-center gap-3"><i className="fas fa-lightbulb"></i>Alternativas Inteligentes</h4>
                        <ul className="space-y-2">
                            {plan.alternatives.map((alt, i) => <li key={i} className="text-purple-700 flex items-start gap-2"><i className="fas fa-check-circle mt-1"></i><span>{alt}</span></li>)}
                        </ul>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-screen">
            <nav className="bg-white shadow-lg sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-xl">
                                <i className="fas fa-rocket text-white text-xl"></i>
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-800">Digital Strategy Pro</h1>
                                <p className="text-gray-600">SEO e SEA Personalizados</p>
                            </div>
                        </div>
                        <button onClick={() => setSection('home')} className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-all">
                            <i className="fas fa-home mr-2"></i>Início
                        </button>
                    </div>
                </div>
            </nav>

            {section === 'home' && (
                <div className="max-w-6xl mx-auto px-4 py-8">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-800 mb-6">Escolha Sua Estratégia Digital</h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                            Descubra qual estratégia de marketing digital é ideal para o seu negócio:
                            crescimento orgânico com SEO ou resultados imediatos com SEA
                        </p>
                    </div>
                    <div className="grid lg:grid-cols-2 gap-8 mb-16">
                        <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-green-500">
                            <h3 className="text-2xl font-bold text-gray-800">SEO - Search Engine Optimization</h3>
                            <p className="text-gray-700">Estratégia para melhorar o posicionamento natural do seu site nos resultados de busca do Google, sem pagar por anúncios.</p>
                            <button onClick={() => setSection('seo-quiz')} className="w-full mt-6 py-4 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:shadow-lg transition-all font-semibold">
                                <i className="fas fa-chart-line mr-2"></i>Avaliar Estratégia SEO
                            </button>
                        </div>
                        <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-blue-500">
                            <h3 className="text-2xl font-bold text-gray-800">SEA - Search Engine Advertising</h3>
                            <p className="text-gray-700">Estratégia de anúncios pagos no Google Ads, Facebook Ads e outras plataformas para gerar tráfego e vendas imediatas.</p>
                            <button onClick={() => setSection('sea-quiz')} className="w-full mt-6 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg transition-all font-semibold">
                                <i className="fas fa-bullhorn mr-2"></i>Avaliar Estratégia SEA
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {section === 'seo-quiz' && (
                <div className="max-w-4xl mx-auto px-4 py-12">
                    <div className="bg-white rounded-2xl shadow-2xl p-8">
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-extrabold text-gray-800">Diagnóstico SEO Strategy</h2>
                            <p className="text-gray-600 mt-2">Responda às perguntas para obter sua estratégia de SEO personalizada.</p>
                        </div>
                        <div className="mb-8">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium text-gray-600">Progresso</span>
                                <span className="text-sm font-bold text-green-600">{currentSEOQuestion + 1} de {seoQuestions.length}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                                <div className="bg-gradient-to-r from-green-400 to-teal-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${((currentSEOQuestion + 1) / seoQuestions.length) * 100}%` }}></div>
                            </div>
                        </div>
                        <div className="text-center">
                            <h3 className="text-2xl font-bold text-gray-800 mb-8">{seoQuestions[currentSEOQuestion].question}</h3>
                            <div className="grid md:grid-cols-2 gap-4">
                                {seoQuestions[currentSEOQuestion].options.map(option => (
                                    <label key={option.value} className={`block p-6 rounded-lg border-2 cursor-pointer transition-all ${seoAnswers[seoQuestions[currentSEOQuestion].id] === option.value ? 'bg-green-100 border-green-500 shadow-lg' : 'bg-white border-gray-200 hover:border-green-400'}`}>
                                        <input
                                            type="radio"
                                            name={`seo-q${seoQuestions[currentSEOQuestion].id}`}
                                            value={option.value}
                                            checked={seoAnswers[seoQuestions[currentSEOQuestion].id] === option.value}
                                            onChange={(e) => setSeoAnswers({ ...seoAnswers, [seoQuestions[currentSEOQuestion].id]: e.target.value })}
                                            className="sr-only"
                                        />
                                        <span className="text-lg font-medium text-gray-800">{option.text}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                        <div className="flex justify-between mt-10">
                            <button onClick={() => setCurrentSEOQuestion(currentSEOQuestion - 1)} disabled={currentSEOQuestion === 0} className="px-8 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed">
                                <i className="fas fa-arrow-left mr-2"></i>Anterior
                            </button>
                            <button onClick={handleNextSEOQuestion} className="px-8 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg hover:shadow-lg transition-all font-semibold">
                                {currentSEOQuestion === seoQuestions.length - 1 ? 'Ver Resultado' : 'Próxima'}<i className={`fas ${currentSEOQuestion === seoQuestions.length - 1 ? 'fa-chart-line' : 'fa-arrow-right'} ml-2`}></i>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {section === 'sea-quiz' && (
                <div className="max-w-4xl mx-auto px-4 py-12">
                    <div className="bg-white rounded-2xl shadow-2xl p-8">
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-extrabold text-gray-800">Diagnóstico SEA Strategy</h2>
                            <p className="text-gray-600 mt-2">Responda às perguntas para obter sua estratégia de SEA personalizada.</p>
                        </div>
                        <div className="mb-8">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm font-medium text-gray-600">Progresso</span>
                                <span className="text-sm font-bold text-blue-600">{currentSEAQuestion + 1} de {seaQuestions.length}</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2.5">
                                <div className="bg-gradient-to-r from-blue-400 to-indigo-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${((currentSEAQuestion + 1) / seaQuestions.length) * 100}%` }}></div>
                            </div>
                        </div>
                        <div className="text-center">
                            <h3 className="text-2xl font-bold text-gray-800 mb-8">{seaQuestions[currentSEAQuestion].question}</h3>
                            <div className="grid md:grid-cols-2 gap-4">
                                {seaQuestions[currentSEAQuestion].options.map(option => (
                                    <label key={option.value} className={`block p-6 rounded-lg border-2 cursor-pointer transition-all ${seaAnswers[seaQuestions[currentSEAQuestion].id] === option.value ? 'bg-blue-100 border-blue-500 shadow-lg' : 'bg-white border-gray-200 hover:border-blue-400'}`}>
                                        <input
                                            type="radio"
                                            name={`sea-q${seaQuestions[currentSEAQuestion].id}`}
                                            value={option.value}
                                            checked={seaAnswers[seaQuestions[currentSEAQuestion].id] === option.value}
                                            onChange={(e) => setSeaAnswers({ ...seaAnswers, [seaQuestions[currentSEAQuestion].id]: e.target.value })}
                                            className="sr-only"
                                        />
                                        <span className="text-lg font-medium text-gray-800">{option.text}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                        <div className="flex justify-between mt-10">
                            <button onClick={() => setCurrentSEAQuestion(currentSEAQuestion - 1)} disabled={currentSEAQuestion === 0} className="px-8 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed">
                                <i className="fas fa-arrow-left mr-2"></i>Anterior
                            </button>
                            <button onClick={handleNextSEAQuestion} className="px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg hover:shadow-lg transition-all font-semibold">
                                {currentSEAQuestion === seaQuestions.length - 1 ? 'Ver Resultado' : 'Próxima'}<i className={`fas ${currentSEAQuestion === seaQuestions.length - 1 ? 'fa-chart-line' : 'fa-arrow-right'} ml-2`}></i>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {section === 'seo-results' && seoAnalysis && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                        <div className="p-8 bg-gradient-to-r from-green-500 to-teal-500">
                            <h2 className="text-4xl font-extrabold text-white tracking-tight">Resultado do Diagnóstico SEO</h2>
                            <p className="mt-2 text-lg text-green-100">Análise completa da sua estratégia de SEO e plano de ação personalizado.</p>
                        </div>
                        <div className="p-8">
                            <div className="grid md:grid-cols-2 gap-8 items-center">
                                <div className="bg-gray-50 rounded-xl p-6">
                                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Análise de Maturidade</h3>
                                    <div className="relative h-80 w-80 mx-auto"><canvas ref={seoRadarChartRef}></canvas></div>
                                </div>
                                <div className="space-y-6">
                                    <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
                                        <h4 className="font-bold text-green-800">Nível de Maturidade</h4>
                                        <p className="text-2xl font-bold text-green-600">{seoAnalysis.maturityLevel}</p>
                                    </div>
                                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                                        <h4 className="font-bold text-blue-800">Foco Estratégico Principal</h4>
                                        <p className="text-2xl font-bold text-blue-600">{seoAnalysis.strategicFocus}</p>
                                    </div>
                                    <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
                                        <h4 className="font-bold text-yellow-800">Tempo Estimado para Resultados</h4>
                                        <p className="text-2xl font-bold text-yellow-600">{seoAnalysis.estimatedTime}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-12">
                                {renderSEOActionPlan()}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {section === 'sea-results' && seaAnalysis && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                        <div className="p-8 bg-gradient-to-r from-blue-500 to-indigo-500">
                            <h2 className="text-4xl font-extrabold text-white tracking-tight">Resultado do Diagnóstico SEA</h2>
                            <p className="mt-2 text-lg text-blue-100">Análise completa da sua estratégia de SEA e plano de ação personalizado.</p>
                        </div>
                        <div className="p-8">
                            <div className="grid md:grid-cols-2 gap-8 items-center">
                                <div className="bg-gray-50 rounded-xl p-6">
                                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Análise de Prontidão</h3>
                                    <div className="relative h-80 w-80 mx-auto"><canvas ref={seaRadarChartRef}></canvas></div>
                                </div>
                                <div className="space-y-6">
                                    <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                                        <h4 className="font-bold text-blue-800">Nível de Experiência</h4>
                                        <p className="text-2xl font-bold text-blue-600">{seaAnalysis.experienceLevel}</p>
                                    </div>
                                    <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded-r-lg">
                                        <h4 className="font-bold text-purple-800">Plataforma Principal</h4>
                                        <p className="text-2xl font-bold text-purple-600">{seaAnalysis.platformFocus}</p>
                                    </div>
                                    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
                                        <h4 className="font-bold text-red-800">Orçamento Mensal Recomendado</h4>
                                        <p className="text-2xl font-bold text-red-600">{seaAnalysis.budgetRange}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-12">
                                {renderSEAActionPlan()}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default GoogleStrategies;