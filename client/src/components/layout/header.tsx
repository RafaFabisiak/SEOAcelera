import { useLocation } from "wouter";

const pageTitles: { [key: string]: { title: string; subtitle: string } } = {
  '/': { title: 'Dashboard SEO', subtitle: 'Acompanhe seu progresso e resultados' },
  '/diagnosis': { title: 'Diagnóstico SEO', subtitle: 'Descubra o nível atual do seu SEO' },
  '/strategy': { title: 'Estratégia Personalizada', subtitle: 'Plano criado especialmente para você' },
  '/implementation': { title: 'Implementação', subtitle: 'Execute as ações recomendadas' },
  '/monitoring': { title: 'Monitoramento', subtitle: 'Acompanhe seus resultados' },
  '/learning': { title: 'Centro de Aprendizado', subtitle: 'Domine os conceitos fundamentais do SEO' }
};

export default function Header() {
  const [location] = useLocation();
  const currentPage = pageTitles[location] || pageTitles['/'];

  return (
    <header className="bg-card border-b border-border p-6 flex items-center justify-between" data-testid="header">
      <div>
        <h2 className="text-2xl font-bold text-foreground" data-testid="page-title">
          {currentPage.title}
        </h2>
        <p className="text-muted-foreground" data-testid="page-subtitle">
          {currentPage.subtitle}
        </p>
      </div>
      <div className="flex items-center space-x-4">
        <button 
          className="relative p-2 text-muted-foreground hover:text-foreground transition-colors"
          data-testid="button-notifications"
        >
          <i className="fas fa-bell"></i>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full"></span>
        </button>
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-primary-foreground text-sm font-medium" data-testid="user-initials">
              JS
            </span>
          </div>
          <span className="text-sm font-medium text-foreground" data-testid="user-name">
            João Silva
          </span>
        </div>
      </div>
    </header>
  );
}
