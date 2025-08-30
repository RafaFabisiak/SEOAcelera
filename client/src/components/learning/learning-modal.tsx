import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ExternalLink, Clock, BookOpen, CheckCircle, AlertTriangle, Shield, Star } from 'lucide-react';
import { apiRequest } from '@/lib/queryClient';
import { findTopicByKeywords } from '@/lib/seo-knowledge-base';

interface LearningContent {
  title: string;
  description: string;
  steps: Array<{
    stepNumber: number;
    title: string;
    description: string;
    tips?: string[];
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
    officialSource?: boolean;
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

  // Primeiro tenta buscar na base de conhecimento local
  const localTopic = findTopicByKeywords(topic);

  const { data: learningContent, isLoading, error } = useQuery<LearningContent>({
    queryKey: ['/api/learning-content', topic],
    queryFn: async () => {
      const response = await apiRequest('POST', '/api/learning-content', { topic });
      return response.json();
    },
    enabled: isOpen && !!topic && !localTopic, // Só busca na IA se não encontrar localmente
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

  const getImportanceIcon = (importance: string) => {
    switch (importance) {
      case 'critical': return <Shield className="h-4 w-4 text-red-500" />;
      case 'high': return <Star className="h-4 w-4 text-orange-500" />;
      case 'medium': return <BookOpen className="h-4 w-4 text-blue-500" />;
      default: return <BookOpen className="h-4 w-4 text-gray-500" />;
    }
  };

  // Usa conteúdo local se disponível, senão usa da IA
  const displayContent = localTopic ? {
    title: localTopic.title,
    description: localTopic.description,
    steps: localTopic.steps,
    resources: localTopic.resources,
    estimatedTime: localTopic.estimatedTime,
    difficulty: localTopic.difficulty
  } : learningContent;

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
            {isLoading ? 'Carregando...' : displayContent?.title || topic}
          </DialogTitle>
          <DialogDescription className="flex items-center gap-2">
            Guia didático completo baseado nas melhores práticas de SEO 2025
            {localTopic && getImportanceIcon(localTopic.importance)}
          </DialogDescription>
        </DialogHeader>

        {isLoading && !localTopic ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="space-y-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-16 bg-gray-100 rounded"></div>
              ))}
            </div>
          </div>
        ) : displayContent ? (
          <div className="space-y-6">
            {/* Header Info */}
            <div className="flex items-center gap-4 flex-wrap">
              <Badge className={getDifficultyColor(displayContent.difficulty)}>
                {displayContent.difficulty}
              </Badge>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                {displayContent.estimatedTime}
              </div>
              <div className="text-sm text-muted-foreground">
                {completedSteps.length} de {displayContent.steps.length} passos concluídos
              </div>
              {localTopic && (
                <div className="flex items-center gap-1">
                  {localTopic.coreWebVitalsImpact && (
                    <Badge variant="outline" className="text-xs">
                      Core Web Vitals
                    </Badge>
                  )}
                  {localTopic.eeatPillars.map(pillar => (
                    <Badge key={pillar} variant="secondary" className="text-xs">
                      {pillar === 'experience' ? 'Experiência' :
                       pillar === 'expertise' ? 'Expertise' :
                       pillar === 'authority' ? 'Autoridade' : 'Confiabilidade'}
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">O que você vai aprender</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {displayContent.description}
                </p>
                {localTopic && localTopic.commonMistakes.length > 0 && (
                  <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
                      <span className="font-medium text-amber-800">Erros Comuns a Evitar:</span>
                    </div>
                    <ul className="text-sm text-amber-700 space-y-1">
                      {localTopic.commonMistakes.slice(0, 3).map((mistake, index) => (
                        <li key={index}>• {mistake}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Steps */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Passos para Implementação</h3>
              {displayContent.steps.map((step) => (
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

                        {/* Warnings para base de conhecimento local */}
                        {localTopic && 'warnings' in step && step.warnings && step.warnings.length > 0 && (
                          <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                            <h5 className="font-medium text-sm mb-2 text-red-800 flex items-center gap-1">
                              <AlertTriangle className="h-3 w-3" />
                              Cuidados importantes:
                            </h5>
                            <ul className="list-disc list-inside space-y-1 text-sm text-red-700">
                              {step.warnings.map((warning: string, index: number) => (
                                <li key={index}>{warning}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Tools para base de conhecimento local */}
                        {localTopic && 'tools' in step && step.tools && step.tools.length > 0 && (
                          <div className="mt-3">
                            <h5 className="font-medium text-sm mb-2 text-blue-800">
                              🔧 Ferramentas recomendadas:
                            </h5>
                            <div className="flex flex-wrap gap-2">
                              {step.tools.map((tool: any, index: number) => (
                                <Button
                                  key={index}
                                  variant="outline"
                                  size="sm"
                                  asChild
                                  className="text-xs"
                                >
                                  <a href={tool.url} target="_blank" rel="noopener noreferrer">
                                    {tool.name} ({tool.type})
                                  </a>
                                </Button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Resources */}
            {displayContent.resources.length > 0 && (
              <>
                <Separator />
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Recursos Úteis</h3>
                  <div className="grid gap-3">
                    {displayContent.resources.map((resource, index) => (
                      <Card key={index} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <h4 className="font-medium">{resource.title}</h4>
                                {localTopic && resource.officialSource && (
                                  <Badge variant="secondary" className="text-xs">
                                    <Shield className="h-3 w-3 mr-1" />
                                    Oficial
                                  </Badge>
                                )}
                              </div>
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
                {completedSteps.length === displayContent.steps.length ? (
                  <div className="text-green-600 font-medium">
                    🎉 Parabéns! Você concluiu todos os passos!
                    {localTopic && (
                      <p className="text-xs mt-1 text-green-500">
                        Baseado nas melhores práticas de SEO 2025 e diretrizes do Google
                      </p>
                    )}
                  </div>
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