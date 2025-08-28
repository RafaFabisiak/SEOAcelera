import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { learningModules } from '@/lib/seo-data';
import { useToast } from '@/hooks/use-toast';

interface LearningModule {
  id: string;
  title: string;
  description: string;
  duration: string;
  videos: number;
  completed: boolean;
  progress: number;
  icon: string;
  color: string;
  locked?: boolean;
}

interface QuickReference {
  title: string;
  description: string;
  icon: string;
  color: string;
}

export default function Learning() {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: userProgress = [] } = useQuery({
    queryKey: ['/api/progress/default-user'], // In real app, use actual user ID
    enabled: false // Disabled for now, using mock data
  });

  const updateProgressMutation = useMutation({
    mutationFn: async ({ moduleId, progress, completed }: { moduleId: string; progress: number; completed: boolean }) => {
      const response = await apiRequest('PATCH', `/api/progress/${moduleId}`, {
        progress,
        completed,
        completedAt: completed ? new Date().toISOString() : null
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/progress/default-user'] });
      toast({
        title: "Progresso atualizado!",
        description: "Seu progresso no módulo foi salvo com sucesso.",
      });
    },
    onError: () => {
      toast({
        title: "Erro ao salvar progresso",
        description: "Não foi possível salvar seu progresso. Tente novamente.",
        variant: "destructive"
      });
    }
  });

  const quickReference: QuickReference[] = [
    {
      title: 'Title Tag',
      description: '50-60 caracteres, palavra-chave no início',
      icon: 'fa-heading',
      color: 'bg-primary'
    },
    {
      title: 'Meta Description',
      description: '150-160 caracteres, call-to-action claro',
      icon: 'fa-align-left',
      color: 'bg-secondary'
    },
    {
      title: 'URL Structure',
      description: 'Clara, curta e com palavra-chave',
      icon: 'fa-link',
      color: 'bg-accent'
    },
    {
      title: 'Alt Text',
      description: 'Descreva a imagem de forma natural',
      icon: 'fa-image',
      color: 'bg-yellow-500'
    }
  ];

  const completedLessons = learningModules.filter(module => module.completed).length;
  const totalLessons = learningModules.length;
  const overallProgress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;

  const handleModuleClick = (moduleId: string, isLocked: boolean) => {
    if (isLocked) {
      toast({
        title: "Módulo bloqueado",
        description: "Complete o módulo anterior para desbloquear este conteúdo.",
        variant: "destructive"
      });
      return;
    }
    setSelectedModule(moduleId);
  };

  const handleStartModule = (moduleId: string) => {
    updateProgressMutation.mutate({ moduleId, progress: 10, completed: false });
    toast({
      title: "Módulo iniciado!",
      description: "Você começou um novo módulo de aprendizado.",
    });
  };

  const getModuleButtonText = (module: LearningModule) => {
    if (module.locked) return 'Bloqueado';
    if (module.completed) return 'Revisar Módulo';
    if (module.progress > 0) return 'Continuar Aprendendo';
    return 'Iniciar Módulo';
  };

  const getModuleButtonVariant = (module: LearningModule) => {
    if (module.locked) return 'secondary';
    if (module.completed) return 'outline';
    if (module.progress > 0) return 'default';
    return 'default';
  };

  return (
    <div className="fade-in space-y-6" data-testid="learning-page">
      {/* Learning Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-bold text-foreground mb-2">
                Centro de Aprendizado SEO
              </CardTitle>
              <p className="text-muted-foreground">
                Domine os conceitos fundamentais do SEO com explicações didáticas
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary" data-testid="completed-lessons">
                {completedLessons}
              </div>
              <div className="text-sm text-muted-foreground">de {totalLessons} lições</div>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Progresso Geral</span>
              <span className="text-sm text-muted-foreground">{Math.round(overallProgress)}%</span>
            </div>
            <Progress value={overallProgress} className="h-2" />
          </div>
        </CardHeader>
      </Card>

      {/* Learning Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {learningModules.map((module) => (
          <Card 
            key={module.id} 
            className={`card-hover cursor-pointer ${module.locked ? 'opacity-60' : ''}`}
            onClick={() => handleModuleClick(module.id, module.locked || false)}
            data-testid={`module-${module.id}`}
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 ${module.color === 'muted' ? 'bg-muted' : `bg-${module.color}`} rounded-lg flex items-center justify-center`}>
                  <i className={`fas ${module.icon} ${module.color === 'muted' ? 'text-muted-foreground' : 'text-white'}`}></i>
                </div>
                <Badge variant={
                  module.completed ? 'secondary' :
                  module.progress > 0 ? 'default' :
                  module.locked ? 'outline' : 'outline'
                }>
                  {module.completed ? 'Completo' :
                   module.progress > 0 ? 'Em Progresso' :
                   module.locked ? 'Bloqueado' : 'Novo'}
                </Badge>
              </div>
              
              <h3 className={`font-semibold mb-2 ${module.locked ? 'text-muted-foreground' : 'text-foreground'}`}>
                {module.title}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-4">
                {module.description}
              </p>
              
              <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-4">
                <i className="fas fa-clock"></i>
                <span>{module.duration}</span>
                <i className="fas fa-play-circle ml-2"></i>
                <span>{module.videos} vídeos</span>
              </div>
              
              {!module.completed && module.progress > 0 && (
                <div className="mb-4">
                  <Progress value={module.progress} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-1">{module.progress}% concluído</p>
                </div>
              )}
              
              <Button 
                className="w-full" 
                variant={getModuleButtonVariant(module)}
                disabled={module.locked}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!module.locked && module.progress === 0) {
                    handleStartModule(module.id);
                  }
                }}
                data-testid={`button-module-${module.id}`}
              >
                {module.locked && <i className="fas fa-lock mr-2"></i>}
                {getModuleButtonText(module)}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Reference */}
      <Card data-testid="quick-reference">
        <CardHeader>
          <CardTitle>Referência Rápida SEO</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickReference.map((item, index) => (
              <div key={index} className="text-center" data-testid={`reference-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <div className={`w-16 h-16 ${item.color} rounded-lg flex items-center justify-center mx-auto mb-3`}>
                  <i className={`fas ${item.icon} text-white text-xl`}></i>
                </div>
                <h4 className="font-medium text-foreground mb-2">{item.title}</h4>
                <p className="text-xs text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Learning Tips */}
      <Card data-testid="learning-tips">
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <i className="fas fa-lightbulb text-yellow-500"></i>
            Dicas de Aprendizado
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-calendar-alt text-primary text-sm"></i>
                </div>
                <div>
                  <h5 className="font-medium text-foreground">Consistência é a chave</h5>
                  <p className="text-sm text-muted-foreground">Dedique pelo menos 30 minutos por dia para estudar SEO</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-practice text-secondary text-sm"></i>
                </div>
                <div>
                  <h5 className="font-medium text-foreground">Pratique o que aprender</h5>
                  <p className="text-sm text-muted-foreground">Aplique os conceitos em projetos reais para fixar o conhecimento</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-users text-accent text-sm"></i>
                </div>
                <div>
                  <h5 className="font-medium text-foreground">Participe da comunidade</h5>
                  <p className="text-sm text-muted-foreground">Troque experiências com outros profissionais de SEO</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-yellow-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-chart-line text-yellow-600 text-sm"></i>
                </div>
                <div>
                  <h5 className="font-medium text-foreground">Acompanhe suas métricas</h5>
                  <p className="text-sm text-muted-foreground">Monitore constantemente os resultados das suas otimizações</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button data-testid="button-learning-path">
          <i className="fas fa-route mr-2"></i>
          Trilha de Aprendizado Personalizada
        </Button>
        <Button variant="outline" data-testid="button-download-materials">
          <i className="fas fa-download mr-2"></i>
          Baixar Materiais
        </Button>
        <Button variant="outline" data-testid="button-certificates">
          <i className="fas fa-certificate mr-2"></i>
          Meus Certificados
        </Button>
      </div>
    </div>
  );
}
