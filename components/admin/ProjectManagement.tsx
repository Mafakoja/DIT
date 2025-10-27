import React, { useState, useEffect, useCallback } from 'react';
import { getProjects, deleteProject, addProject, updateProject } from '../../services/mockApi';
import type { Project, ProjectCategory } from '../../types';
import Spinner from '../common/Spinner';
import Button from '../common/Button';
import Card from '../common/Card';
import Modal from '../common/Modal';
import ProjectForm from './ProjectForm';
import AdminProjectDetail from './AdminProjectDetail';
import { DatabaseIcon } from '../icons/DatabaseIcon';
import { PlusIcon } from '../icons/PlusIcon';
import { EditIcon } from '../icons/EditIcon';
import { TrashIcon } from '../icons/TrashIcon';
import { Cog6ToothIcon } from '../icons/Cog6ToothIcon';

const statusStyles: { [key: string]: string } = {
  'В эксплуатации': 'bg-green-500/10 text-green-400 ring-green-500/20',
  'В разработке': 'bg-yellow-500/10 text-yellow-400 ring-yellow-500/20',
  'Архив': 'bg-slate-600/10 text-slate-400 ring-slate-600/20',
};

const ProjectManagement: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [currentView, setCurrentView] = useState<'list' | 'detail'>('list');
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getProjects();
      setProjects(data);
    } catch (error) {
      console.error("Failed to fetch projects", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (currentView === 'list') {
        fetchProjects();
    }
  }, [fetchProjects, currentView]);

  const handleOpenAddModal = () => {
    setEditingProject(null);
    setIsFormOpen(true);
  };

  const handleOpenEditModal = (project: Project) => {
    setEditingProject(project);
    setIsFormOpen(true);
  };

  const handleCloseModal = () => {
    setIsFormOpen(false);
    setEditingProject(null);
  };

  const handleSaveProject = async (projectData: Omit<Project, 'id' | 'servers' | 'documents' | 'connections'>, category: ProjectCategory) => {
    if (editingProject) {
        const projectToUpdate: Project = {
            ...editingProject,
            ...projectData,
            category: category,
        };
        await updateProject(projectToUpdate);
    } else {
        await addProject(projectData, category);
    }
    fetchProjects();
    handleCloseModal();
  };


  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (window.confirm('Вы уверены, что хотите удалить этот проект?')) {
        await deleteProject(id);
        fetchProjects();
    }
  };
  
  const handleManageProject = (id: number) => {
    setSelectedProjectId(id);
    setCurrentView('detail');
  };

  const handleBackToList = () => {
    setSelectedProjectId(null);
    setCurrentView('list');
  };


  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner />
      </div>
    );
  }

  if (currentView === 'detail' && selectedProjectId) {
    return <AdminProjectDetail projectId={selectedProjectId} onBack={handleBackToList} />;
  }

  return (
    <Card title="Все проекты" icon={<DatabaseIcon className="w-6 h-6" />}>
        <div className="flex justify-end mb-4">
            <Button onClick={handleOpenAddModal}>
                <PlusIcon className="w-5 h-5 mr-2" />
                Добавить проект
            </Button>
        </div>
        <div className="overflow-x-auto">
            <table className="min-w-full text-sm text-left">
                <thead className="text-xs text-slate-400 uppercase bg-slate-800/50">
                    <tr>
                        <th scope="col" className="px-4 py-3">Название</th>
                        <th scope="col" className="px-4 py-3">Категория</th>
                        <th scope="col" className="px-4 py-3">Статус</th>
                        <th scope="col" className="px-4 py-3 text-right">Действия</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                    {projects.map(project => (
                        <tr key={project.id} className="hover:bg-slate-800/30">
                            <td className="px-4 py-3 font-medium text-slate-100">{project.name}</td>
                            <td className="px-4 py-3 text-slate-400">{project.category.name}</td>
                            <td className="px-4 py-3">
                                <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${statusStyles[project.status]}`}>
                                    {project.status}
                                </span>
                            </td>
                            <td className="px-4 py-3 text-right space-x-2">
                                <Button type="button" variant="secondary" onClick={() => handleManageProject(project.id)} aria-label={`Управлять проектом ${project.name}`}>
                                    <Cog6ToothIcon className="w-4 h-4 pointer-events-none" />
                                </Button>
                                <Button type="button" variant="secondary" onClick={() => handleOpenEditModal(project)} aria-label={`Редактировать проект ${project.name}`}>
                                    <EditIcon className="w-4 h-4 pointer-events-none" />
                                </Button>
                                <Button type="button" variant="secondary" onClick={(e) => handleDelete(e, project.id)} aria-label={`Удалить проект ${project.name}`}>
                                    <TrashIcon className="w-4 h-4 pointer-events-none" />
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        <Modal 
            isOpen={isFormOpen} 
            onClose={handleCloseModal}
            title={editingProject ? "Редактировать проект" : "Добавить проект"}
        >
            <ProjectForm 
                projectToEdit={editingProject}
                onSave={handleSaveProject}
                onCancel={handleCloseModal}
            />
        </Modal>
    </Card>
  );
};

export default ProjectManagement;