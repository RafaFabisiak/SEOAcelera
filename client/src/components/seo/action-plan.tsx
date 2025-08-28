import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ActionPlanProps {
  maturityLevel: string;
  strategicFocus: string;
  estimatedTime: string;
}

interface ActionStep {
  title: string;
  time: string;
  priority: 'Alta' | 'Média' | 'Baixa';
  description: string;
  example: string;
  icon: string;
}

interface Plan {
  steps: ActionStep[];
  risks: string[];
  alternatives: string[];
}

const actionPlans: { [key: string]: Plan } = {
  'Iniciante': {
    steps: [
      {
        title: 'Configuração Básica e Auditoria',
        time: '2 semanas',
        priority: 'Alta',
        description: 'Instalar ferramentas essenciais e fazer diagnóstico técnico inicial.',
        example: 'Configure Google Analytics, Search Console, instale Yoast SEO (WordPress)',
        icon: 'fa-wrench'
      },
      {
        title: 'Pesquisa de Palavras-chave',
        time: '1 semana',
        priority: 'Alta',
        description: 'Identificar palavras-chave relevantes com baixa competição.',
        example: 'Use "como fazer SEO para dentistas" ao invés de apenas "SEO"',
        icon: 'fa-search'
      },
      {
        title: 'Otimização On-Page Básica',
        time: '3 semanas',
        priority: 'Alta',
        description: 'Otimizar títulos, meta descriptions e estrutura de headings.',
        example: 'Título: "Guia Completo de SEO para Iniciantes [2024]"',
        icon: 'fa-file-alt'
      },
      {
        title: 'Criação de Conteúdo Inicial',
        time: '4 semanas',
        priority: 'Média',
        description: 'Produzir 8-12 artigos otimizados focados nas palavras-chave selecionadas.',
        example: 'Blog posts de 1000+ palavras respondendo dúvidas do seu público',
        icon: 'fa-feather-alt'
      }
    ],
    risks: ['Falta de conhecimento técnico', 'Tempo limitado para produção de conteúdo'],
    alternatives: ['Contratar freelancer SEO', 'Usar templates de conteúdo', 'Focar em long tail keywords']
  },
  'Emergente': {
    steps: [
      {
        title: 'Auditoria Técnica Completa',
        time: '2 semanas',
        priority: 'Alta',
        description: 'Identificar e corrigir problemas técnicos que impedem o crescimento.',
        example: 'Melhorar Core Web Vitals, corrigir erros 404, implementar schema markup',
        icon: 'fa-tasks'
      },
      {
        title: 'Estratégia de Content Clusters',
        time: '3 semanas',
        priority: 'Alta',
        description: 'Criar clusters de conteúdo interligado para construir autoridade topical.',
        example: 'Página pilar "Marketing Digital" + 10 subtópicos relacionados',
        icon: 'fa-sitemap'
      },
      {
        title: 'Otimização para Conversão',
        time: '2 semanas',
        priority: 'Média',
        description: 'Implementar CTAs, landing pages e funis de conversão.',
        example: 'Adicionar formulários de lead magnet em posts de alta performance',
        icon: 'fa-bullseye'
      },
      {
        title: 'Link Building Inicial',
        time: '4 semanas',
        priority: 'Média',
        description: 'Começar estratégia de construção de backlinks de qualidade.',
        example: 'Guest posts em blogs do nicho, parcerias e menções',
        icon: 'fa-link'
      }
    ],
    risks: ['Competição crescente', 'Necessidade de investimento em ferramentas'],
    alternatives: ['Automatizar parte da produção', 'Parcerias estratégicas', 'Foco em nichos específicos']
  },
  'Avançado': {
    steps: [
      {
        title: 'Otimização Técnica Avançada',
        time: '3 semanas',
        priority: 'Alta',
        description: 'Implementar técnicas avançadas de SEO técnico e performance.',
        example: 'Core Web Vitals otimizados, JavaScript SEO, estrutura de dados avançada',
        icon: 'fa-cogs'
      },
      {
        title: 'Estratégia de Autoridade',
        time: '6 semanas',
        priority: 'Alta',
        description: 'Escalar link building e construir autoridade de domínio.',
        example: 'Campanhas de RP digital, colaborações com influenciadores',
        icon: 'fa-crown'
      },
      {
        title: 'SEO Internacional/Multilíngue',
        time: '4 semanas',
        priority: 'Média',
        description: 'Expandir para novos mercados e idiomas.',
        example: 'Implementar hreflang, adaptar conteúdo para diferentes regiões',
        icon: 'fa-globe-americas'
      },
      {
        title: 'Automação e Escalabilidade',
        time: '3 semanas',
        priority: 'Média',
        description: 'Implementar ferramentas e processos para escalar operações.',
        example: 'APIs para monitoramento, automação de relatórios, IA para conteúdo',
        icon: 'fa-robot'
      }
    ],
    risks: ['Saturação do mercado', 'Mudanças de algoritmo'],
    alternatives: ['Diversificar canais', 'Investir em novas tecnologias', 'Expandir equipe']
  }
};

export default function ActionPlan({ maturityLevel, strategicFocus, estimatedTime }: ActionPlanProps) {
  const plan = actionPlans[maturityLevel];

  if (!plan) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-muted-foreground">Plano de ação não disponível para este nível de maturidade.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6" data-testid="action-plan">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <i className="fas fa-tasks text-primary"></i>
            Plano de Ação SEO - {maturityLevel}
          </CardTitle>
          <div className="flex flex-wrap gap-2 mt-2">
            <Badge variant="secondary">Foco: {strategicFocus}</Badge>
            <Badge variant="outline">Tempo estimado: {estimatedTime}</Badge>
          </div>
        </CardHeader>
      </Card>

      <div className="space-y-4">
        {plan.steps.map((step, index) => (
          <Card key={index} className="card-hover">
            <CardContent className="p-6">
              <div className="flex items-start gap-6">
                <div className="bg-primary/10 text-primary rounded-full w-12 h-12 flex items-center justify-center text-xl">
                  <i className={`fas ${step.icon}`}></i>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-xl font-bold text-foreground">{step.title}</h4>
                    <div className="flex items-center gap-4">
                      <Badge variant={step.priority === 'Alta' ? 'destructive' : step.priority === 'Média' ? 'default' : 'secondary'}>
                        {step.priority}
                      </Badge>
                      <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                        <i className="fas fa-clock"></i>
                        {step.time}
                      </span>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">{step.description}</p>
                  <div className="bg-primary/5 p-4 rounded-lg border-l-4 border-primary/30">
                    <p className="text-sm text-primary">
                      <strong><i className="fas fa-lightbulb mr-2"></i>Exemplo prático:</strong> {step.example}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-destructive/20">
          <CardHeader>
            <CardTitle className="text-destructive flex items-center gap-3">
              <i className="fas fa-exclamation-triangle"></i>
              Riscos Potenciais
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {plan.risks.map((risk, i) => (
                <li key={i} className="text-destructive flex items-start gap-2">
                  <i className="fas fa-shield-alt mt-1"></i>
                  <span>{risk}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-primary/20">
          <CardHeader>
            <CardTitle className="text-primary flex items-center gap-3">
              <i className="fas fa-lightbulb"></i>
              Alternativas Inteligentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {plan.alternatives.map((alt, i) => (
                <li key={i} className="text-primary flex items-start gap-2">
                  <i className="fas fa-check-circle mt-1"></i>
                  <span>{alt}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
