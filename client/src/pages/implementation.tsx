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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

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
  const [dueDateModalOpen, setDueDateModalOpen] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string>('');
  const [newDueDate, setNewDueDate] = useState<string>('');
  const [taskDetailsModalOpen, setTaskDetailsModalOpen] = useState(false);
  const [selectedTaskDetails, setSelectedTaskDetails] = useState<Task | null>(null);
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

  const handleStartTask = (taskId: string) => {
    setSelectedTaskId(taskId);
    setDueDateModalOpen(true);
  };

  const handleTaskDetails = (task: Task) => {
    setSelectedTaskDetails(task);
    setTaskDetailsModalOpen(true);
  };

  const handleSetDueDate = () => {
    if (!newDueDate) {
      toast({
        title: "Data necessária",
        description: "Por favor, selecione uma data para a tarefa.",
        variant: "destructive"
      });
      return;
    }

    // Update task status to in_progress and set due date
    updateTaskMutation.mutate({ taskId: selectedTaskId, status: 'in_progress' });
    toast({
      title: "Tarefa iniciada!",
      description: `Tarefa marcada como iniciada com prazo para ${new Date(newDueDate).toLocaleDateString('pt-BR')}.`,
    });
    
    setDueDateModalOpen(false);
    setNewDueDate('');
    setSelectedTaskId('');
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
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => handleStartTask(task.id)}
                          data-testid={`button-start-task-${task.id}`}
                        >
                          {task.status === 'in_progress' ? 'Definir Prazo' : 'Iniciar'}
                        </Button>
                      )}
                      <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => handleTaskDetails(task)}
                        data-testid={`button-details-task-${task.id}`}
                      >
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

      {/* Due Date Modal */}
      <Dialog open={dueDateModalOpen} onOpenChange={setDueDateModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Definir Prazo da Tarefa</DialogTitle>
            <DialogDescription>
              Escolha uma data limite para concluir esta tarefa
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="due-date">Data Limite</Label>
              <Input
                id="due-date"
                type="date"
                value={newDueDate}
                onChange={(e) => setNewDueDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                data-testid="input-due-date"
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setDueDateModalOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSetDueDate} data-testid="button-confirm-due-date">
                Confirmar
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Task Details Modal */}
      <Dialog open={taskDetailsModalOpen} onOpenChange={setTaskDetailsModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <i className="fas fa-info-circle text-primary"></i>
              Detalhes da Tarefa
            </DialogTitle>
          </DialogHeader>
          {selectedTaskDetails && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">{selectedTaskDetails.title}</h3>
                <Badge variant={getPriorityColor(selectedTaskDetails.priority)}>
                  Prioridade: {selectedTaskDetails.priority}
                </Badge>
              </div>
              
              <div>
                <h4 className="font-medium mb-2">Descrição</h4>
                <p className="text-muted-foreground">{selectedTaskDetails.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium mb-1">Status</h4>
                  <div className="flex items-center gap-2">
                    <i className={`fas ${getStatusIcon(selectedTaskDetails.status)}`}></i>
                    <span className="capitalize">
                      {selectedTaskDetails.status === 'pending' ? 'Pendente' : 
                       selectedTaskDetails.status === 'in_progress' ? 'Em Progresso' : 'Concluída'}
                    </span>
                  </div>
                </div>

                {selectedTaskDetails.dueDate && (
                  <div>
                    <h4 className="font-medium mb-1">Prazo</h4>
                    <span className="text-muted-foreground">
                      {new Date(selectedTaskDetails.dueDate).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                )}
              </div>

              {selectedTaskDetails.completedAt && (
                <div>
                  <h4 className="font-medium mb-1">Concluída em</h4>
                  <span className="text-green-600">
                    {new Date(selectedTaskDetails.completedAt).toLocaleDateString('pt-BR')}
                  </span>
                </div>
              )}

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium mb-2 text-blue-800">💡 Dicas para esta tarefa:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  {selectedTaskDetails.title.includes('Google Search Console') && (
                    <>
                      <li>• Acesse search.google.com/search-console</li>
                      <li>• Adicione sua propriedade usando verificação DNS ou HTML</li>
                      <li>• Aguarde alguns dias para dados aparecerem</li>
                    </>
                  )}
                  {selectedTaskDetails.title.includes('Title Tags') && (
                    <>
                      <li>• Mantenha títulos entre 50-60 caracteres</li>
                      <li>• Inclua palavra-chave principal no início</li>
                      <li>• Torne cada título único e descritivo</li>
                    </>
                  )}
                  {selectedTaskDetails.title.includes('velocidade') && (
                    <>
                      <li>• Use ferramentas como PageSpeed Insights</li>
                      <li>• Otimize imagens (WebP, compressão)</li>
                      <li>• Implemente cache do navegador</li>
                    </>
                  )}
                  {selectedTaskDetails.title.includes('conteúdo') && (
                    <>
                      <li>• Pesquise palavras-chave relacionadas</li>
                      <li>• Crie estrutura com H1, H2, H3</li>
                      <li>• Inclua imagens e links internos</li>
                    </>
                  )}
                  {selectedTaskDetails.title.includes('Schema') && (
                    <>
                      <li>• Use structured-data testing tool do Google</li>
                      <li>• Implemente schema.org relevante</li>
                      <li>• Teste com dados estruturados</li>
                    </>
                  )}
                </ul>
              </div>

              <div className="flex justify-end gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => handleLearnClick(selectedTaskDetails.title)}
                >
                  <i className="fas fa-graduation-cap mr-2"></i>
                  Aprenda Mais
                </Button>
                <Button onClick={() => setTaskDetailsModalOpen(false)}>
                  Fechar
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
