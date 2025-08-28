import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import Quiz from '@/components/seo/quiz';
import ActionPlan from '@/components/seo/action-plan';
import RadarChart from '@/components/seo/radar-chart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function Diagnosis() {
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [showQuiz, setShowQuiz] = useState(true);
  const { toast } = useToast();

  const saveAnalysisMutation = useMutation({
    mutationFn: async (analysisData: any) => {
      const response = await apiRequest('POST', '/api/seo-analysis', {
        userId: 'default-user', // In a real app, get from auth context
        answers: analysisData.answers,
        scores: analysisData.scores,
        maturityLevel: analysisData.maturityLevel,
        strategicFocus: analysisData.strategicFocus,
        estimatedTime: analysisData.estimatedTime
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Análise salva com sucesso!",
        description: "Sua análise SEO foi salva e você pode visualizar os resultados a qualquer momento.",
      });
    },
    onError: () => {
      toast({
        title: "Erro ao salvar análise",
        description: "Ocorreu um erro ao salvar sua análise. Tente novamente.",
        variant: "destructive"
      });
    }
  });

  const handleQuizComplete = (result: any) => {
    setAnalysisResult(result);
    setShowQuiz(false);
    saveAnalysisMutation.mutate(result);
  };

  const handleRetakeQuiz = () => {
    setAnalysisResult(null);
    setShowQuiz(true);
  };

  if (showQuiz) {
    return (
      <div className="fade-in" data-testid="diagnosis-quiz">
        <Quiz onComplete={handleQuizComplete} />
      </div>
    );
  }

  if (!analysisResult) {
    return (
      <div className="text-center py-8" data-testid="diagnosis-loading">
        <p className="text-muted-foreground">Carregando análise...</p>
      </div>
    );
  }

  const radarData = {
    labels: ['Maturidade', 'Conteúdo', 'Técnico', 'Autoridade', 'Conversão'],
    datasets: [{
      label: 'Pontuação SEO',
      data: [
        analysisResult.scores.maturity || 0,
        analysisResult.scores.content || 0,
        analysisResult.scores.technical || 0,
        analysisResult.scores.authority || 0,
        analysisResult.scores.conversion || 0
      ],
      backgroundColor: 'rgba(34, 197, 94, 0.2)',
      borderColor: 'rgba(34, 197, 94, 1)',
      pointBackgroundColor: 'rgba(34, 197, 94, 1)',
    }]
  };

  return (
    <div className="fade-in space-y-6" data-testid="diagnosis-results">
      {/* Results Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-bold text-foreground mb-2">
                Resultado do Diagnóstico SEO
              </CardTitle>
              <p className="text-muted-foreground">
                Análise completa do seu nível atual de SEO
              </p>
            </div>
            <Button variant="outline" onClick={handleRetakeQuiz} data-testid="button-retake-quiz">
              <i className="fas fa-redo mr-2"></i>
              Refazer Quiz
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Analysis Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="text-center" data-testid="analysis-maturity">
          <CardContent className="p-6">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-chart-line text-primary-foreground text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Nível de Maturidade</h3>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {analysisResult.maturityLevel}
            </Badge>
          </CardContent>
        </Card>

        <Card className="text-center" data-testid="analysis-focus">
          <CardContent className="p-6">
            <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-bullseye text-secondary-foreground text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Foco Estratégico</h3>
            <Badge variant="outline" className="text-lg px-4 py-2">
              {analysisResult.strategicFocus}
            </Badge>
          </CardContent>
        </Card>

        <Card className="text-center" data-testid="analysis-time">
          <CardContent className="p-6">
            <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-clock text-accent-foreground text-2xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Tempo Estimado</h3>
            <Badge variant="destructive" className="text-lg px-4 py-2">
              {analysisResult.estimatedTime}
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Radar Chart */}
      <Card data-testid="analysis-radar">
        <CardHeader>
          <CardTitle>Análise Detalhada por Área</CardTitle>
        </CardHeader>
        <CardContent>
          <RadarChart data={radarData} height={400} />
        </CardContent>
      </Card>

      {/* Action Plan */}
      <ActionPlan 
        maturityLevel={analysisResult.maturityLevel}
        strategicFocus={analysisResult.strategicFocus}
        estimatedTime={analysisResult.estimatedTime}
      />
    </div>
  );
}
