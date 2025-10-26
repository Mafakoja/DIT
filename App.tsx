import React, { useState, useCallback } from 'react';
import ProjectList from './components/ProjectList';
import ProjectDetail from './components/ProjectDetail';
import AdminPanel from './components/admin/AdminPanel';
import LoginPage from './components/auth/LoginPage';
import { DatabaseIcon } from './components/icons/DatabaseIcon';
import { AdminIcon } from './components/icons/AdminIcon';
import { LogoutIcon } from './components/icons/LogoutIcon';
import Button from './components/common/Button';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [view, setView] = useState<'portal' | 'admin'>('portal');
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setView('portal'); // Reset to default view on logout
  };

  const handleSelectProject = useCallback((id: number) => {
    setSelectedProjectId(id);
    window.scrollTo(0, 0);
  }, []);

  const handleBackToList = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  const handleNavigateToAdmin = () => {
    setSelectedProjectId(null); // Reset project selection when going to admin
    setView('admin');
  };
  
  const handleNavigateToPortal = () => {
    setView('portal');
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderPortal = () => {
    if (selectedProjectId === null) {
      return <ProjectList onSelectProject={handleSelectProject} />;
    }
    return <ProjectDetail projectId={selectedProjectId} onBack={handleBackToList} />;
  }

  return (
    <div className="min-h-screen bg-slate-900 font-sans">
      <header className="bg-slate-800/50 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-slate-950/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={handleNavigateToPortal} role="button" aria-label="На главную">
              <DatabaseIcon className="h-8 w-8 text-cyan-400" />
              <h1 className="text-xl font-bold text-slate-100 tracking-tight">
                Портал ИТ-проектов
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              {view === 'portal' ? (
                 <Button onClick={handleNavigateToAdmin} variant="secondary">
                    <AdminIcon className="h-5 w-5 mr-2" />
                    Панель администратора
                 </Button>
              ) : (
                <Button onClick={handleNavigateToPortal} variant="secondary">
                    <DatabaseIcon className="h-5 w-5 mr-2" />
                    Вернуться на портал
                </Button>
              )}
               <Button onClick={handleLogout} variant="secondary">
                <LogoutIcon className="h-5 w-5 mr-2" />
                Выйти
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'portal' ? renderPortal() : <AdminPanel onNavigateToPortal={handleNavigateToPortal} />}
      </main>

      <footer className="bg-slate-950/50 mt-12 py-4">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-slate-500">
              © {new Date().getFullYear()} Департамент информационных технологий. Все права защищены.
          </div>
      </footer>
    </div>
  );
};

export default App;
