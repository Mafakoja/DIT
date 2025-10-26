import React, { useState } from 'react';
import ProjectManagement from './ProjectManagement';
import UserManagement from './UserManagement';
import { DatabaseIcon } from '../icons/DatabaseIcon';
import { UsersIcon } from '../icons/UsersIcon';

type AdminTab = 'projects' | 'users';

interface AdminPanelProps {
  onNavigateToPortal: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ onNavigateToPortal }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('projects');

  const getTabClass = (tabName: AdminTab) => {
    return `flex items-center px-4 py-3 font-semibold text-sm rounded-md transition-colors ${
      activeTab === tabName
        ? 'bg-cyan-500 text-white'
        : 'text-slate-300 hover:bg-slate-700'
    }`;
  };

  return (
    <div className="space-y-8">
      <header className="pb-6 border-b border-slate-700">
        <h1 className="text-4xl font-extrabold text-slate-100">Панель администратора</h1>
        <p className="mt-2 text-lg text-slate-400">Управление проектами и пользователями портала.</p>
      </header>
      
      <div className="flex space-x-2 p-1 bg-slate-800/50 rounded-lg self-start">
        <button onClick={() => setActiveTab('projects')} className={getTabClass('projects')}>
          <DatabaseIcon className="w-5 h-5 mr-2" />
          Управление проектами
        </button>
        <button onClick={() => setActiveTab('users')} className={getTabClass('users')}>
          <UsersIcon className="w-5 h-5 mr-2" />
          Управление пользователями
        </button>
      </div>

      <div>
        {activeTab === 'projects' && <ProjectManagement />}
        {activeTab === 'users' && <UserManagement />}
      </div>
    </div>
  );
};

export default AdminPanel;
