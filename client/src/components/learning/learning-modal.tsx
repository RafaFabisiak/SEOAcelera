import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ExternalLink, Clock, BookOpen, CheckCircle } from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';

interface LearningContent {
  title: string;
  description: string;
  steps: Array<{
    stepNumber: number;
    title: string;
    description: string;
    tips?: string[];
  }>;
  resources: Array<{
    title: string;
    url: string;
    type: string;
  }>;
  estimatedTime: string;
  difficulty: string;
}

interface LearningModalProps {
  isOpen: boolean;
  onClose: () => void;
  topic: string;
}

export function LearningModal({ isOpen, onClose, topic }: LearningModalProps) {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const { data: learningContent, isLoading, error } = useQuery<LearningContent>({
    queryKey: ['/api/learning-content', topic],
    queryFn: async () => {
      const response = await apiRequest('POST', '/api/learning-content', { topic });
      return response.json();
    },
    enabled: isOpen && !!topic,
  });

  const toggleStepCompletion = (stepNumber: number) => {
    setCompletedSteps(prev => 
      prev.includes(stepNumber) 
        ? prev.filter(s => s !== stepNumber)
        : [...prev, stepNumber]
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'iniciante': return 'bg-green-100 text-green-800';
      case 'intermediário': return 'bg-yellow-100 text-yellow-800';
      case 'avançado': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (error) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Erro ao Carregar Conteúdo</DialogTitle>
            <DialogDescription>
              Não foi possível carregar o conteúdo educativo. Tente novamente.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end pt-4">
            <Button onClick={onClose} variant="outline">
              Fechar
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            {isLoading ? 'Carregando...' : learningContent?.title || topic}
          </DialogTitle>
          <DialogDescription>
            Guia didático completo com explicações passo-a-passo
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="space-y-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-16 bg-gray-100 rounded"></div>
              ))}
            </div>
          </div>
        ) : learningContent ? (
          <div className="space-y-6">
            {/* Header Info */}
            <div className="flex items-center gap-4 flex-wrap">
              <Badge className={getDifficultyColor(learningContent.difficulty)}>
                {learningContent.difficulty}
              </Badge>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                {learningContent.estimatedTime}
              </div>
              <div className="text-sm text-muted-foreground">
                {completedSteps.length} de {learningContent.steps.length} passos concluídos
              </div>
            </div>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">O que você vai aprender</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {learningContent.description}
                </p>
              </CardContent>
            </Card>

            {/* Steps */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Passos para Implementação</h3>
              {learningContent.steps.map((step) => (
                <Card key={step.stepNumber} className="transition-all duration-200 hover:shadow-md">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Button
                        variant="outline"
                        size="sm"
                        className={`min-w-8 h-8 rounded-full p-0 flex-shrink-0 ${
                          completedSteps.includes(step.stepNumber)
                            ? 'bg-green-500 text-white border-green-500 hover:bg-green-600'
                            : ''
                        }`}
                        onClick={() => toggleStepCompletion(step.stepNumber)}
                        data-testid={`step-${step.stepNumber}-toggle`}
                      >
                        {completedSteps.includes(step.stepNumber) ? (
                          <CheckCircle className="h-4 w-4" />
                        ) : (
                          step.stepNumber
                        )}
                      </Button>

                      <div className="flex-1 space-y-3">
                        <h4 className="font-semibold text-lg">{step.title}</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {step.description}
                        </p>

                        {step.tips && step.tips.length > 0 && (
                          <div className="mt-3">
                            <h5 className="font-medium text-sm mb-2 text-primary">
                              💡 Dicas importantes:
                            </h5>
                            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                              {step.tips.map((tip, index) => (
                                <li key={index}>{tip}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Resources */}
            {learningContent.resources.length > 0 && (
              <>
                <Separator />
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Recursos Úteis</h3>
                  <div className="grid gap-3">
                    {learningContent.resources.map((resource, index) => (
                      <Card key={index} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-medium">{resource.title}</h4>
                              <p className="text-sm text-muted-foreground">{resource.type}</p>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              asChild
                              data-testid={`resource-${index}-link`}
                            >
                              <a
                                href={resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2"
                              >
                                Acessar
                                <ExternalLink className="h-4 w-4" />
                              </a>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Action Buttons */}
            <Separator />
            <div className="flex justify-between items-center">
              <div className="text-sm text-muted-foreground">
                {completedSteps.length === learningContent.steps.length ? (
                  <span className="text-green-600 font-medium">
                    🎉 Parabéns! Você concluiu todos os passos!
                  </span>
                ) : (
                  <span>
                    Continue seguindo os passos para completar a implementação
                  </span>
                )}
              </div>
              <Button onClick={onClose} data-testid="close-learning-modal">
                Fechar
              </Button>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}