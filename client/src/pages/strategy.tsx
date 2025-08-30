import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

export default function Strategy() {
  const [businessDescription, setBusinessDescription] = useState('');
  const [strategy, setStrategy] = useState<any>(null);
  const { toast } = useToast();

  const generateStrategyMutation = useMutation({
    mutationFn: async ({ businessDescription }: { businessDescription: string }) => {
      // Create mock analysis first, then generate strategy
      const analysisResponse = await apiRequest('POST', '/api/seo-analysis', {
        answers: {
          websiteUrl: 'https://exemplo.com',
          businessDescription: businessDescription,
          targetAudience: 'Público geral',
          mainGoals: ['Aumentar tráfego', 'Melhorar conversões']
        },
        scores: {
          technical: 65,
          content: 70,
          authority: 45,
          user_experience: 75
        },
        maturityLevel: 'Intermediário',
        strategicFocus: 'Conteúdo e técnico',
        estimatedTime: '3-4 meses'
      });
      
      const analysis = await analysisResponse.json();
      
      const strategyResponse = await apiRequest('POST', '/api/generate-strategy', {
        analysisId: analysis.id,
        businessDescription
      });
      return strategyResponse.json();
    },
    onSuccess: (data) => {
      setStrategy(data);
      toast({
        title: "Estratégia gerada com sucesso!",
        description: "Sua estratégia SEO personalizada foi criada pela IA.",
      });
    },
    onError: () => {
      toast({
        title: "Erro ao gerar estratégia",
        description: "Não foi possível gerar a estratégia. Verifique sua conexão e tente novamente.",
        variant: "destructive"
      });
    }
  });

  const generateContentIdeasMutation = useMutation({
    mutationFn: async ({ keywords, niche, goal }: { keywords: string[], niche: string, goal: string }) => {
      const response = await apiRequest('POST', '/api/content-ideas', {
        targetKeywords: keywords,
        businessNiche: niche,
        contentGoal: goal
      });
      return response.json();
    }
  });

  const handleGenerateStrategy = () => {
    if (!businessDescription.trim()) {
      toast({
        title: "Descrição necessária",
        description: "Por favor, descreva seu negócio para gerar uma estratégia personalizada.",
        variant: "destructive"
      });
      return;
    }
    generateStrategyMutation.mutate({ businessDescription });
  };

  return (
    <div className="fade-in space-y-6" data-testid="strategy-page">
      {/* Strategy Header */}
      <Card className="gradient-bg text-white">
        <CardContent className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <i className="fas fa-robot text-2xl"></i>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Estratégia SEO Personalizada</h2>
              <p className="opacity-90">Criada especialmente para o seu negócio com IA</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Business Description Form */}
      {!strategy && (
        <Card data-testid="business-form">
          <CardHeader>
            <CardTitle>Descreva seu Negócio</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="business-description">Descrição do Negócio</Label>
              <Textarea
                id="business-description"
                placeholder="Ex: Sou dentista em São Paulo e atendo pacientes particulares e convênios. Quero atrair mais pacientes interessados em tratamentos estéticos como clareamento e lentes de contato..."
                value={businessDescription}
                onChange={(e) => setBusinessDescription(e.target.value)}
                rows={4}
                data-testid="input-business-description"
              />
            </div>
            <Button 
              onClick={handleGenerateStrategy}
              disabled={generateStrategyMutation.isPending}
              className="w-full"
              data-testid="button-generate-strategy"
            >
              {generateStrategyMutation.isPending ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  Gerando Estratégia...
                </>
              ) : (
                <>
                  <i className="fas fa-magic mr-2"></i>
                  Gerar Estratégia com IA
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Loading State */}
      {generateStrategyMutation.isPending && (
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-1/3" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-2/3" />
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Strategy Results */}
      {strategy && (
        <div className="space-y-6" data-testid="strategy-results">
          {/* Keywords Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <i className="fas fa-search text-primary"></i>
                Palavras-chave Estratégicas
              </CardTitle>
            </CardHeader>
            <CardContent>
              {strategy.keywords && strategy.keywords.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {strategy.keywords.slice(0, 6).map((keyword: any, index: number) => (
                    <div key={index} className="border border-border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-foreground">{keyword.keyword}</h4>
                        <Badge variant="outline">{keyword.intent}</Badge>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Volume: {keyword.searchVolume || 'N/A'}</span>
                        <span>Dificuldade: {keyword.difficulty || 'N/A'}/10</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">Nenhuma palavra-chave encontrada na estratégia.</p>
              )}
            </CardContent>
          </Card>

          {/* Content Plan */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <i className="fas fa-edit text-secondary"></i>
                Plano de Conteúdo
              </CardTitle>
            </CardHeader>
            <CardContent>
              {strategy.contentPlan && strategy.contentPlan.length > 0 ? (
                <div className="space-y-4">
                  {strategy.contentPlan.slice(0, 4).map((content: any, index: number) => (
                    <div key={index} className="border border-border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-foreground">{content.topic}</h4>
                        <Badge variant={content.priority === 'Alta' ? 'destructive' : content.priority === 'Média' ? 'default' : 'secondary'}>
                          {content.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{content.contentType}</p>
                      <div className="flex justify-between text-sm">
                        <span>Palavras: {content.wordCount || 'N/A'}</span>
                        <span>Timeline: {content.timeline || 'N/A'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">Nenhum plano de conteúdo encontrado na estratégia.</p>
              )}
            </CardContent>
          </Card>

          {/* Technical Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <i className="fas fa-cogs text-accent"></i>
                Ações Técnicas
              </CardTitle>
            </CardHeader>
            <CardContent>
              {strategy.technicalActions && strategy.technicalActions.length > 0 ? (
                <div className="space-y-4">
                  {strategy.technicalActions.slice(0, 4).map((action: any, index: number) => (
                    <div key={index} className="border border-border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-foreground">{action.title}</h4>
                        <div className="flex gap-2">
                          <Badge variant="outline">Esforço: {action.effort || 'N/A'}</Badge>
                          <Badge variant="secondary">Impacto: {action.impact || 'N/A'}</Badge>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{action.description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">Nenhuma ação técnica encontrada na estratégia.</p>
              )}
            </CardContent>
          </Card>

          {/* AI Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <i className="fas fa-lightbulb text-yellow-500"></i>
                Recomendações da IA
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-foreground whitespace-pre-wrap">
                  {strategy.aiRecommendations || 'Nenhuma recomendação específica disponível.'}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button onClick={() => setStrategy(null)} variant="outline" data-testid="button-new-strategy">
              <i className="fas fa-plus mr-2"></i>
              Nova Estratégia
            </Button>
            <Button data-testid="button-export-strategy">
              <i className="fas fa-download mr-2"></i>
              Exportar PDF
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
