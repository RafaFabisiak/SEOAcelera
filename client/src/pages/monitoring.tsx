import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import RadarChart from '@/components/seo/radar-chart';

interface MetricCard {
  title: string;
  value: string;
  change: string;
  changeType: 'positive' | 'negative' | 'neutral';
  icon: string;
  color: string;
}

interface KeywordRanking {
  keyword: string;
  position: number;
  previousPosition: number;
  searchVolume: number;
  difficulty: number;
}

export default function Monitoring() {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');

  // Mock data for demonstration - in real app, this would come from APIs
  const metrics: MetricCard[] = [
    {
      title: 'Tráfego Orgânico',
      value: '2.847',
      change: '+12.5%',
      changeType: 'positive',
      icon: 'fa-users',
      color: 'bg-primary'
    },
    {
      title: 'Palavras-chave Ranqueando',
      value: '127',
      change: '+8',
      changeType: 'positive',
      icon: 'fa-search',
      color: 'bg-secondary'
    },
    {
      title: 'CTR Médio',
      value: '3.2%',
      change: '+0.3%',
      changeType: 'positive',
      icon: 'fa-mouse-pointer',
      color: 'bg-accent'
    },
    {
      title: 'Posição Média',
      value: '12.4',
      change: '-2.1',
      changeType: 'positive',
      icon: 'fa-chart-line',
      color: 'bg-yellow-500'
    }
  ];

  const keywordRankings: KeywordRanking[] = [
    { keyword: 'dentista são paulo', position: 3, previousPosition: 5, searchVolume: 2400, difficulty: 7 },
    { keyword: 'clareamento dental', position: 8, previousPosition: 12, searchVolume: 1800, difficulty: 6 },
    { keyword: 'implante dentário', position: 15, previousPosition: 18, searchVolume: 3200, difficulty: 8 },
    { keyword: 'ortodontia invisível', position: 6, previousPosition: 8, searchVolume: 900, difficulty: 5 },
    { keyword: 'lente de contato dental', position: 11, previousPosition: 15, searchVolume: 1200, difficulty: 6 }
  ];

  const performanceData = {
    labels: ['Conteúdo', 'Técnico', 'Autoridade', 'Conversão', 'Local SEO'],
    datasets: [
      {
        label: 'Performance Atual',
        data: [8, 6, 5, 7, 4],
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        borderColor: 'rgba(59, 130, 246, 1)',
        borderWidth: 2,
        pointBackgroundColor: 'rgba(59, 130, 246, 1)'
      },
      {
        label: 'Mês Anterior',
        data: [6, 5, 4, 6, 3],
        backgroundColor: 'rgba(156, 163, 175, 0.1)',
        borderColor: 'rgba(156, 163, 175, 0.5)',
        borderWidth: 1,
        borderDash: [5, 5],
        pointBackgroundColor: 'rgba(156, 163, 175, 0.5)'
      }
    ]
  };

  const getPositionChange = (current: number, previous: number) => {
    const change = previous - current;
    if (change > 0) return { value: `+${change}`, color: 'text-green-600', icon: 'fa-arrow-up' };
    if (change < 0) return { value: `${change}`, color: 'text-red-600', icon: 'fa-arrow-down' };
    return { value: '0', color: 'text-gray-500', icon: 'fa-minus' };
  };

  return (
    <div className="fade-in space-y-6" data-testid="monitoring-page">
      {/* Page Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-bold text-foreground mb-2">
                Monitoramento SEO
              </CardTitle>
              <p className="text-muted-foreground">
                Acompanhe o desempenho do seu SEO em tempo real
              </p>
            </div>
            <div className="flex items-center gap-3">
              <select 
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="border border-border rounded-md px-3 py-2 text-sm"
                data-testid="period-selector"
              >
                <option value="7d">Últimos 7 dias</option>
                <option value="30d">Últimos 30 dias</option>
                <option value="90d">Últimos 90 dias</option>
              </select>
              <Button data-testid="button-export-report">
                <i className="fas fa-download mr-2"></i>
                Exportar Relatório
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <Card key={index} className="card-hover" data-testid={`metric-${metric.title.toLowerCase().replace(/\s+/g, '-')}`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{metric.title}</p>
                  <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                  <p className={`text-sm ${
                    metric.changeType === 'positive' ? 'text-green-600' : 
                    metric.changeType === 'negative' ? 'text-red-600' : 'text-gray-500'
                  }`}>
                    {metric.change} vs período anterior
                  </p>
                </div>
                <div className={`w-12 h-12 ${metric.color} rounded-lg flex items-center justify-center`}>
                  <i className={`fas ${metric.icon} text-white`}></i>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview" data-testid="tab-overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="keywords" data-testid="tab-keywords">Palavras-chave</TabsTrigger>
          <TabsTrigger value="pages" data-testid="tab-pages">Páginas</TabsTrigger>
          <TabsTrigger value="competitors" data-testid="tab-competitors">Concorrentes</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6" data-testid="overview-content">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Performance Chart */}
            <Card className="lg:col-span-2" data-testid="performance-chart">
              <CardHeader>
                <CardTitle>Evolução da Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <RadarChart data={performanceData} height={300} />
              </CardContent>
            </Card>

            {/* Top Improvements */}
            <Card data-testid="top-improvements">
              <CardHeader>
                <CardTitle>Principais Melhorias</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Core Web Vitals</p>
                      <p className="text-xs text-green-700">Melhorou 15% este mês</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Indexação</p>
                      <p className="text-xs text-blue-700">+23 páginas indexadas</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground">Backlinks</p>
                      <p className="text-xs text-yellow-700">+12 novos links</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Issues and Alerts */}
          <Card data-testid="issues-alerts">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <i className="fas fa-exclamation-triangle text-yellow-500"></i>
                Problemas e Alertas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-red-200 rounded-lg p-4 bg-red-50">
                  <div className="flex items-center space-x-2 mb-2">
                    <i className="fas fa-times-circle text-red-500"></i>
                    <span className="font-medium text-red-800">Erro 404 Encontrado</span>
                  </div>
                  <p className="text-sm text-red-700">5 páginas retornando erro 404</p>
                  <Button size="sm" variant="outline" className="mt-2 border-red-300 text-red-700">
                    Corrigir Agora
                  </Button>
                </div>
                <div className="border border-yellow-200 rounded-lg p-4 bg-yellow-50">
                  <div className="flex items-center space-x-2 mb-2">
                    <i className="fas fa-clock text-yellow-500"></i>
                    <span className="font-medium text-yellow-800">Velocidade Lenta</span>
                  </div>
                  <p className="text-sm text-yellow-700">Algumas páginas com LCP {'>'} 2.5s</p>
                  <Button size="sm" variant="outline" className="mt-2 border-yellow-300 text-yellow-700">
                    Otimizar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="keywords" className="space-y-6" data-testid="keywords-content">
          <Card>
            <CardHeader>
              <CardTitle>Ranking de Palavras-chave</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {keywordRankings.map((keyword, index) => {
                  const change = getPositionChange(keyword.position, keyword.previousPosition);
                  return (
                    <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground">{keyword.keyword}</h4>
                        <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                          <span>Volume: {keyword.searchVolume.toLocaleString()}</span>
                          <span>Dificuldade: {keyword.difficulty}/10</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <div className="text-lg font-bold text-foreground">#{keyword.position}</div>
                          <div className="text-xs text-muted-foreground">Posição</div>
                        </div>
                        <div className={`flex items-center gap-1 ${change.color}`}>
                          <i className={`fas ${change.icon} text-xs`}></i>
                          <span className="text-sm font-medium">{change.value}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pages" className="space-y-6" data-testid="pages-content">
          <Card>
            <CardContent className="text-center py-8">
              <i className="fas fa-file-alt text-4xl text-muted-foreground mb-4"></i>
              <p className="text-muted-foreground">Análise de páginas em desenvolvimento...</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="competitors" className="space-y-6" data-testid="competitors-content">
          <Card>
            <CardContent className="text-center py-8">
              <i className="fas fa-chart-bar text-4xl text-muted-foreground mb-4"></i>
              <p className="text-muted-foreground">Análise de concorrentes em desenvolvimento...</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
