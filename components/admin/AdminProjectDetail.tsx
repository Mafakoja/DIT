import React, { useState, useEffect, useCallback } from 'react';
import { getProjectById } from '../../services/mockApi';
import type { Project } from '../../types';
import Spinner from '../common/Spinner';
import Button from '../common/Button';
import { ArrowLeftIcon } from '../icons/ArrowLeftIcon';
import ServerManagement from './ServerManagement';
import DocumentManagement from './DocumentManagement';
import ConnectionManagement from './ConnectionManagement';

interface AdminProjectDetailProps {
  projectId: number;
  onBack: () => void;
}

const AdminProjectDetail: React.FC<AdminProjectDetailProps> = ({ projectId, onBack }) => {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchProject = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getProjectById(projectId);
      if (data) {
        setProject(data);
      } else {
        setProject(null);
      }
    } catch (error) {
      console.error(`Failed to fetch project with id ${projectId}`, error);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    fetchProject();
  }, [fetchProject]);
  
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="text-center">
        <h2 className="text-xl text-red-500">Проект не найден</h2>
        <Button onClick={onBack} className="mt-4">
          <ArrowLeftIcon className="w-5 h-5 mr-2" />
          Назад к списку
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <Button onClick={onBack} variant="secondary">
          <ArrowLeftIcon className="w-5 h-5 mr-2" />
          Назад к списку проектов
        </Button>
      </div>
       <header className="pb-6 border-b border-slate-700">
        <p className="text-sm font-medium text-cyan-400">Управление проектом</p>
        <h1 className="text-4xl font-extrabold text-slate-100 mt-2">{project.name}</h1>
      </header>
      
      <div className="space-y-8">
        <ServerManagement project={project} onDataChange={fetchProject} />
        <DocumentManagement project={project} onDataChange={fetchProject} />
        <ConnectionManagement project={project} onDataChange={fetchProject} />
      </div>
    </div>
  );
};

export default AdminProjectDetail;