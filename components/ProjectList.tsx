
import React, { useState, useEffect } from 'react';
import { getProjects } from '../services/mockApi';
import type { Project } from '../types';
import { ChevronRightIcon } from './icons/ChevronRightIcon';
import Spinner from './common/Spinner';

interface ProjectListProps {
  onSelectProject: (id: number) => void;
}

const statusStyles: { [key: string]: string } = {
  'В эксплуатации': 'bg-green-500/10 text-green-400 ring-green-500/20',
  'В разработке': 'bg-yellow-500/10 text-yellow-400 ring-yellow-500/20',
  'Архив': 'bg-slate-600/10 text-slate-400 ring-slate-600/20',
};

const ProjectList: React.FC<ProjectListProps> = ({ onSelectProject }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (error) {
        console.error("Failed to fetch projects", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const groupedProjects = projects.reduce((acc, project) => {
    const categoryName = project.category.name;
    if (!acc[categoryName]) {
      acc[categoryName] = [];
    }
    acc[categoryName].push(project);
    return acc;
  }, {} as Record<string, Project[]>);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Fix: Replaced Object.entries with Object.keys to avoid a potential type inference issue. */}
      {Object.keys(groupedProjects).map((categoryName) => (
        <div key={categoryName}>
          <h2 className="text-2xl font-bold text-slate-100 mb-6 border-b-2 border-slate-700 pb-2">
            {categoryName}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {groupedProjects[categoryName].map((project) => (
              <div
                key={project.id}
                onClick={() => onSelectProject(project.id)}
                className="group relative cursor-pointer bg-slate-800/50 rounded-lg shadow-lg hover:shadow-cyan-500/20 transition-all duration-300 overflow-hidden ring-1 ring-slate-700 hover:ring-cyan-500"
              >
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-semibold text-slate-100 group-hover:text-cyan-400 transition-colors">
                      {project.name}
                    </h3>
                    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${statusStyles[project.status]}`}>
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-400 line-clamp-3">
                    {project.description}
                  </p>
                </div>
                <div className="bg-slate-800 px-6 py-3">
                    <div className="text-sm font-medium text-cyan-400 flex items-center">
                        <span>Подробнее</span>
                        <ChevronRightIcon className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                    </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectList;
