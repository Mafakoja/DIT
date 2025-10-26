
import React, { useState, useEffect, useCallback } from 'react';
import { getProjectById } from '../services/mockApi';
import { summarizeProject } from '../services/geminiService';
import type { Project, Server, Document, ConnectionMap } from '../types';
import Spinner from './common/Spinner';
import Card from './common/Card';
import Button from './common/Button';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
import { ServerIcon } from './icons/ServerIcon';
import { DocumentIcon } from './icons/DocumentIcon';
import { LinkIcon } from './icons/LinkIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface ProjectDetailProps {
  projectId: number;
  onBack: () => void;
}

const statusStyles: { [key: string]: string } = {
  'В эксплуатации': 'bg-green-500/10 text-green-400 ring-green-500/20',
  'В разработке': 'bg-yellow-500/10 text-yellow-400 ring-yellow-500/20',
  'Архив': 'bg-slate-600/10 text-slate-400 ring-slate-600/20',
};

const ProjectDetail: React.FC<ProjectDetailProps> = ({ projectId, onBack }) => {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [aiSummary, setAiSummary] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  useEffect(() => {
    const fetchProject = async () => {
      setLoading(true);
      try {
        const data = await getProjectById(projectId);
        if (data) {
          setProject(data);
        }
      } catch (error) {
        console.error(`Failed to fetch project with id ${projectId}`, error);
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [projectId]);

  const handleGenerateSummary = useCallback(async () => {
    if (!project) return;
    setIsAiLoading(true);
    setAiSummary('');
    try {
      const summary = await summarizeProject(project);
      setAiSummary(summary);
    } catch (error) {
      console.error('Error in handleGenerateSummary:', error);
      setAiSummary('Не удалось сгенерировать сводку.');
    } finally {
      setIsAiLoading(false);
    }
  }, [project]);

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
        <p className="text-sm font-medium text-cyan-400">{project.category.name}</p>
        <div className="flex items-center justify-between mt-2">
            <h1 className="text-4xl font-extrabold text-slate-100">{project.name}</h1>
             <span className={`inline-flex items-center rounded-full px-4 py-1.5 text-sm font-semibold ring-1 ring-inset ${statusStyles[project.status]}`}>
                {project.status}
            </span>
        </div>
        <p className="mt-4 text-lg text-slate-400 max-w-4xl">{project.description}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
            <Card title="Серверы" icon={<ServerIcon />}>
                <div className="divide-y divide-slate-700">
                    {project.servers.length > 0 ? project.servers.map(server => <ServerItem key={server.id} server={server} />) : <p className="text-slate-400 p-4">Нет информации о серверах.</p>}
                </div>
            </Card>

            <Card title="Технологическая карта / Подключения" icon={<LinkIcon />}>
                <div className="overflow-x-auto">
                    {project.connections.length > 0 ? <ConnectionTable connections={project.connections} /> : <p className="text-slate-400 p-4">Нет информации о подключениях.</p>}
                </div>
            </Card>
        </div>

        <div className="lg:col-span-1 space-y-8">
            <Card title="Документация" icon={<DocumentIcon />}>
                <div className="space-y-3">
                    {project.documents.length > 0 ? project.documents.map(doc => <DocumentItem key={doc.id} doc={doc} />) : <p className="text-slate-400">Нет документов.</p>}
                </div>
            </Card>
            <Card title="AI-Аналитика" icon={<SparklesIcon />} >
                 <Button onClick={handleGenerateSummary} disabled={isAiLoading}>
                    {isAiLoading ? <Spinner size="sm" /> : <SparklesIcon className="w-5 h-5 mr-2" />}
                    Сгенерировать AI-сводку
                </Button>
                {aiSummary && (
                     <div className="mt-4 p-4 bg-slate-800/50 rounded-lg prose prose-invert prose-sm text-slate-300 max-w-none" dangerouslySetInnerHTML={{ __html: aiSummary.replace(/\n/g, '<br />') }}></div>
                )}
            </Card>
        </div>
      </div>
    </div>
  );
};


const ServerItem: React.FC<{ server: Server }> = ({ server }) => {
    const envColor = server.environment === 'Production' ? 'text-red-400' : server.environment === 'Test' ? 'text-yellow-400' : 'text-blue-400';
    return (
        <div className="p-4 flex items-start justify-between">
            <div>
                <p className="font-semibold text-slate-200">{server.hostname}</p>
                <p className="text-sm text-slate-400">{server.ip_address}</p>
                <p className="text-xs text-slate-500 mt-1">{server.description}</p>
            </div>
            <span className={`text-sm font-bold ${envColor}`}>{server.environment}</span>
        </div>
    );
};

const DocumentItem: React.FC<{ doc: Document }> = ({ doc }) => (
    <a href={doc.file_url} download className="flex items-center p-3 bg-slate-800 hover:bg-slate-700 rounded-md transition-colors group">
        <DocumentIcon className="w-6 h-6 text-slate-400 group-hover:text-cyan-400"/>
        <div className="ml-3 flex-grow">
            <p className="text-sm font-medium text-slate-200 group-hover:text-cyan-400">{doc.document_type}</p>
            <p className="text-xs text-slate-500">{doc.file_name} - {new Date(doc.upload_date).toLocaleDateString()}</p>
        </div>
    </a>
);

const ConnectionTable: React.FC<{ connections: ConnectionMap[] }> = ({ connections }) => (
    <table className="min-w-full text-sm text-left">
        <thead className="text-xs text-slate-400 uppercase bg-slate-800/50">
            <tr>
                <th scope="col" className="px-4 py-3">Источник</th>
                <th scope="col" className="px-4 py-3">Назначение</th>
                <th scope="col" className="px-4 py-3">IP:Порт</th>
                <th scope="col" className="px-4 py-3">Протокол</th>
            </tr>
        </thead>
        <tbody className="divide-y divide-slate-700">
            {connections.map(c => (
                <tr key={c.id} className="hover:bg-slate-800/30">
                    <td className="px-4 py-3 font-medium">{c.source_system}</td>
                    <td className="px-4 py-3">{c.target_system}</td>
                    <td className="px-4 py-3 font-mono text-slate-400">{c.ip_address_port}</td>
                    <td className="px-4 py-3"><span className="bg-cyan-900/50 text-cyan-300 text-xs font-medium px-2 py-0.5 rounded-full">{c.protocol}</span></td>
                </tr>
            ))}
        </tbody>
    </table>
);

export default ProjectDetail;
