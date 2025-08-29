import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { LearningModal } from '@/components/learning/learning-modal';

interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'Alta' | 'Média' | 'Baixa';
  status: 'pending' | 'in_progress' | 'completed';
  dueDate?: string;
  completedAt?: string;
}

export default function Implementation() {
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [learningModalOpen, setLearningModalOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>('');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ['/api/seo-tasks/default-user'], // In real app, use actual user ID
    enabled: false // Using mock data for now
  });

  const updateTaskMutation = useMutation({
    mutationFn: async ({ taskId, status }: { taskId: string; status: string }) => {
      const response = await apiRequest('PATCH', `/api/seo-tasks/${taskId}`, {
        status,
        completedAt: status === 'completed' ? new Date().toISOString() : null
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/seo-tasks/default-user'] });
      toast({
        title: "Tarefa atualizada!",
        description: "O status da tarefa foi atualizado com sucesso.",
      });
    },
    onError: () => {
      toast({
        title: "Erro ao atualizar tarefa",
        description: "Não foi possível atualizar o status da tarefa.",
        variant: "destructive"
      });
    }
  });

  // Mock tasks for demonstration
  const mockTasks: Task[] = [
    {
      id: '1',
      title: 'Configurar Google Search Console',
      description: 'Adicionar e verificar propriedade no Google Search Console para monitorar performance.',
      priority: 'Alta',
      status: 'pending',
      dueDate: '2025-01-15'
    },
    {
      id: '2',
      title: 'Otimizar Title Tags principais',
      description: 'Revisar e otimizar títulos das 10 páginas mais importantes do site.',
      priority: 'Alta',
      status: 'in_progress',
      dueDate: '2025-01-20'
    },
    {
      id: '3',
      title: 'Melhorar velocidade de carregamento',
      description: 'Otimizar imagens e implementar cache para melhorar Core Web Vitals.',
      priority: 'Média',
      status: 'pending',
      dueDate: '2025-01-25'
    },
    {
      id: '4',
      title: 'Criar conteúdo para palavra-chave principal',
      description: 'Escrever artigo de 1500+ palavras sobre tema estratégico identificado.',
      priority: 'Média',
      status: 'completed',
      completedAt: '2025-01-05'
    },
    {
      id: '5',
      title: 'Implementar Schema Markup',
      description: 'Adicionar dados estruturados para melhorar rich snippets nos resultados.',
      priority: 'Baixa',
      status: 'pending',
      dueDate: '2025-02-01'
    }
  ];

  const displayTasks: Task[] = Array.isArray(tasks) && tasks.length > 0 ? tasks as Task[] : mockTasks;
  const filteredTasks = selectedPriority === 'all' 
    ? displayTasks 
    : displayTasks.filter((task: Task) => task.priority === selectedPriority);

  const completedTasks = displayTasks.filter((task: Task) => task.status === 'completed').length;
  const totalTasks = displayTasks.length;
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const handleTaskStatusChange = (taskId: string, completed: boolean) => {
    const newStatus = completed ? 'completed' : 'pending';
    updateTaskMutation.mutate({ taskId, status: newStatus });
  };

  const handleLearnClick = (taskTitle: string) => {
    setSelectedTopic(taskTitle);
    setLearningModalOpen(true);
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Alta': return 'destructive';
      case 'Média': return 'default';
      case 'Baixa': return 'secondary';
      default: return 'outline';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return 'fa-check-circle text-green-500';
      case 'in_progress': return 'fa-clock text-yellow-500';
      default: return 'fa-circle text-gray-400';
    }
  };

  if (isLoading) {
    return (
      <div className="text-center py-8" data-testid="implementation-loading">
        <p className="text-muted-foreground">Carregando tarefas...</p>
      </div>
    );
  }

  return (
    <div className="fade-in space-y-6" data-testid="implementation-page">
      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <i className="fas fa-tasks text-primary"></i>
            Progresso da Implementação
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Tarefas Concluídas</span>
              <span className="text-sm text-muted-foreground">{completedTasks} de {totalTasks}</span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {displayTasks.filter((t) => t.status === 'completed').length}
                </div>
                <div className="text-sm text-green-600">Concluídas</div>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">
                  {displayTasks.filter((t) => t.status === 'in_progress').length}
                </div>
                <div className="text-sm text-yellow-600">Em Progresso</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  {displayTasks.filter((t) => t.status === 'pending').length}
                </div>
                <div className="text-sm text-blue-600">Pendentes</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Filtrar por prioridade:</span>
            <div className="flex gap-2">
              {['all', 'Alta', 'Média', 'Baixa'].map((priority) => (
                <Button
                  key={priority}
                  variant={selectedPriority === priority ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedPriority(priority)}
                  data-testid={`filter-${priority.toLowerCase()}`}
                >
                  {priority === 'all' ? 'Todas' : priority}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tasks List */}
      <div className="space-y-4">
        {filteredTasks.map((task) => (
          <Card key={task.id} className="card-hover" data-testid={`task-${task.id}`}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Checkbox
                  checked={task.status === 'completed'}
                  onCheckedChange={(checked) => handleTaskStatusChange(task.id, checked as boolean)}
                  className="mt-1"
                  data-testid={`checkbox-task-${task.id}`}
                />
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className={`text-lg font-semibold ${task.status === 'completed' ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                      {task.title}
                    </h3>
                    <div className="flex items-center gap-3">
                      <Badge variant={getPriorityColor(task.priority)}>
                        {task.priority}
                      </Badge>
                      <i className={`fas ${getStatusIcon(task.status)}`}></i>
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-3">{task.description}</p>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-4">
                      {task.dueDate && (
                        <span className="text-muted-foreground">
                          <i className="fas fa-calendar mr-1"></i>
                          Prazo: {new Date(task.dueDate).toLocaleDateString('pt-BR')}
                        </span>
                      )}
                      {task.completedAt && (
                        <span className="text-green-600">
                          <i className="fas fa-check mr-1"></i>
                          Concluída: {new Date(task.completedAt).toLocaleDateString('pt-BR')}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => handleLearnClick(task.title)}
                        data-testid={`button-learn-task-${task.id}`}
                      >
                        <i className="fas fa-graduation-cap mr-1"></i>
                        Aprenda
                      </Button>
                      {task.status !== 'completed' && (
                        <Button size="sm" variant="outline" data-testid={`button-start-task-${task.id}`}>
                          {task.status === 'in_progress' ? 'Continuar' : 'Iniciar'}
                        </Button>
                      )}
                      <Button size="sm" variant="ghost" data-testid={`button-details-task-${task.id}`}>
                        <i className="fas fa-info-circle"></i>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTasks.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <i className="fas fa-tasks text-4xl text-muted-foreground mb-4"></i>
            <p className="text-muted-foreground">Nenhuma tarefa encontrada para o filtro selecionado.</p>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4">
        <Button data-testid="button-add-task">
          <i className="fas fa-plus mr-2"></i>
          Adicionar Tarefa
        </Button>
        <Button variant="outline" data-testid="button-export-tasks">
          <i className="fas fa-download mr-2"></i>
          Exportar Lista
        </Button>
      </div>

      {/* Learning Modal */}
      <LearningModal
        isOpen={learningModalOpen}
        onClose={() => setLearningModalOpen(false)}
        topic={selectedTopic}
      />
    </div>
  );
}
