import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import RadarChart from '@/components/seo/radar-chart';

export default function Dashboard() {
  const [seoData] = useState({
    level: 'Emergente',
    score: '65/100',
    focus: 'Conteúdo',
    timeEstimate: '3-6 meses',
    overallProgress: 25
  });

  const radarData = {
    labels: ['Conteúdo', 'Técnico', 'Autoridade', 'Conversão', 'Local SEO'],
    datasets: [
      {
        label: 'Sua Pontuação',
        data: [7, 4, 5, 6, 3],
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(59, 130, 246, 1)'
      },
      {
        label: 'Meta Ideal',
        data: [9, 8, 8, 8, 7],
        backgroundColor: 'rgba(5, 150, 105, 0.1)',
        borderColor: 'rgba(5, 150, 105, 0.5)',
        borderWidth: 1,
        borderDash: [5, 5],
        pointBackgroundColor: 'rgba(5, 150, 105, 0.5)'
      }
    ]
  };

  const actionItems = [
    { title: 'Otimizar Title Tags', priority: 'Alta', color: 'bg-destructive' },
    { title: 'Criar Conteúdo Pillar', priority: 'Média', color: 'bg-yellow-500' },
    { title: 'Melhorar Velocidade', priority: 'Baixa', color: 'bg-secondary' }
  ];

  return (
    <div className="fade-in space-y-6" data-testid="dashboard">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="card-hover" data-testid="stat-seo-level">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Nível SEO</p>
                <p className="text-2xl font-bold text-foreground">{seoData.level}</p>
              </div>
              <div className="w-12 h-12 bg-secondary rounded-lg flex items-center justify-center">
                <i className="fas fa-chart-line text-secondary-foreground"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover" data-testid="stat-seo-score">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pontuação</p>
                <p className="text-2xl font-bold text-foreground">{seoData.score}</p>
              </div>
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                <i className="fas fa-star text-accent-foreground"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover" data-testid="stat-main-focus">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Foco Principal</p>
                <p className="text-2xl font-bold text-foreground">{seoData.focus}</p>
              </div>
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <i className="fas fa-bullseye text-primary-foreground"></i>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover" data-testid="stat-time-estimate">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tempo Estimado</p>
                <p className="text-2xl font-bold text-foreground">{seoData.timeEstimate}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                <i className="fas fa-clock text-white"></i>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Radar Chart */}
        <Card className="lg:col-span-2" data-testid="seo-radar-chart">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Análise de Competências SEO</CardTitle>
              <Button variant="link" size="sm" className="text-accent">
                <i className="fas fa-info-circle mr-1"></i>
                Saiba mais
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <RadarChart data={radarData} height={300} />
          </CardContent>
        </Card>

        {/* Action Items */}
        <Card data-testid="action-items">
          <CardHeader>
            <CardTitle>Próximas Ações</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {actionItems.map((item, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-muted rounded-lg">
                  <div className={`w-2 h-2 ${item.color} rounded-full mt-2`}></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <p className="text-xs text-muted-foreground">Prioridade {item.priority}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4" data-testid="button-view-all-actions">
              Ver Todas as Ações
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Strategy Recommendations */}
      <Card data-testid="ai-recommendations">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recomendações Personalizadas da IA</CardTitle>
            <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-medium">
              <i className="fas fa-robot mr-1"></i>
              Gerado por IA
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                  <i className="fas fa-edit text-secondary-foreground text-sm"></i>
                </div>
                <h4 className="font-medium text-foreground">Estratégia de Conteúdo</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Baseado na sua análise, recomendo focar em conteúdo educativo sobre [seu nicho]. 
                Crie 2-3 artigos por semana com 1500+ palavras.
              </p>
              <Button variant="link" size="sm" className="p-0 text-primary">
                Ver estratégia completa →
              </Button>
            </div>

            <div className="border border-border rounded-lg p-4">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <i className="fas fa-key text-accent-foreground text-sm"></i>
                </div>
                <h4 className="font-medium text-foreground">Palavras-chave Sugeridas</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Encontrei 15 palavras-chave com baixa concorrência e alto potencial 
                para o seu negócio. Volume médio: 1.2K buscas/mês.
              </p>
              <Button variant="link" size="sm" className="p-0 text-primary">
                Ver palavras-chave →
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
