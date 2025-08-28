import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

const navigation = [
  { 
    name: 'Dashboard', 
    href: '/', 
    icon: 'fa-chart-line',
    description: 'Visão geral do seu SEO'
  },
  { 
    name: 'Diagnóstico', 
    href: '/diagnosis', 
    icon: 'fa-clipboard-check',
    description: 'Analise seu nível atual'
  },
  { 
    name: 'Estratégia IA', 
    href: '/strategy', 
    icon: 'fa-lightbulb',
    description: 'Plano personalizado'
  },
  { 
    name: 'Implementação', 
    href: '/implementation', 
    icon: 'fa-tasks',
    description: 'Execute as ações'
  },
  { 
    name: 'Monitoramento', 
    href: '/monitoring', 
    icon: 'fa-analytics',
    description: 'Acompanhe resultados'
  },
  { 
    name: 'Aprendizado', 
    href: '/learning', 
    icon: 'fa-graduation-cap',
    description: 'Domine os conceitos'
  }
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="w-80 bg-card border-r border-border flex flex-col shadow-lg sidebar-transition" data-testid="sidebar">
      {/* Logo and Brand */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
            <i className="fas fa-search text-white text-lg"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">SEO Estratégias</h1>
            <p className="text-sm text-muted-foreground">Domine o Google</p>
          </div>
        </div>
      </div>
      
      {/* Progress Overview */}
      <div className="p-6 border-b border-border">
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Progresso Geral</span>
            <span className="text-sm text-muted-foreground" data-testid="overall-progress">25%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div className="bg-primary h-2 rounded-full progress-bar" style={{width: '25%'}}></div>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">Continue aprendendo para melhorar seu SEO</p>
      </div>
      
      {/* Navigation Menu */}
      <nav className="flex-1 p-6 space-y-2">
        {navigation.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.name} href={item.href} data-testid={`nav-${item.name.toLowerCase().replace(' ', '-')}`}>
              <a className={cn(
                "flex items-center space-x-3 p-3 rounded-lg transition-colors",
                isActive 
                  ? "bg-primary text-primary-foreground" 
                  : "hover:bg-muted text-muted-foreground"
              )}>
                <i className={cn("fas", item.icon, isActive ? "text-primary-foreground" : "text-muted-foreground")}></i>
                <div className="flex-1">
                  <span className={cn("font-medium", isActive ? "text-primary-foreground" : "text-foreground")}>
                    {item.name}
                  </span>
                  <p className={cn("text-xs", isActive ? "text-primary-foreground/80" : "text-muted-foreground")}>
                    {item.description}
                  </p>
                </div>
              </a>
            </Link>
          );
        })}
      </nav>
      
      {/* Help Section */}
      <div className="p-6 border-t border-border">
        <div className="bg-accent rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <i className="fas fa-question-circle text-accent-foreground"></i>
            <span className="text-sm font-medium text-accent-foreground">Precisa de ajuda?</span>
          </div>
          <p className="text-xs text-accent-foreground opacity-90 mb-3">Nossa IA está aqui para te ajudar</p>
          <button 
            className="w-full bg-white bg-opacity-20 text-accent-foreground text-sm py-2 rounded-md hover:bg-opacity-30 transition-colors"
            data-testid="button-help-ai"
          >
            Falar com IA
          </button>
        </div>
      </div>
    </div>
  );
}
