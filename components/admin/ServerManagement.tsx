import React, { useState } from 'react';
import type { Project, Server } from '../../types';
import { addServer, updateServer, deleteServer } from '../../services/mockApi';
import Card from '../common/Card';
import Button from '../common/Button';
import Modal from '../common/Modal';
import ServerForm from './ServerForm';
import { ServerIcon } from '../icons/ServerIcon';
import { PlusIcon } from '../icons/PlusIcon';
import { EditIcon } from '../icons/EditIcon';
import { TrashIcon } from '../icons/TrashIcon';

interface ServerManagementProps {
  project: Project;
  onDataChange: () => void;
}

const ServerManagement: React.FC<ServerManagementProps> = ({ project, onDataChange }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingServer, setEditingServer] = useState<Server | null>(null);

  const handleOpenAddModal = () => {
    setEditingServer(null);
    setIsFormOpen(true);
  };
  
  const handleOpenEditModal = (server: Server) => {
    setEditingServer(server);
    setIsFormOpen(true);
  };

  const handleCloseModal = () => {
    setIsFormOpen(false);
    setEditingServer(null);
  };

  const handleSave = async (serverData: Omit<Server, 'id'>) => {
    if (editingServer) {
        await updateServer(project.id, { ...serverData, id: editingServer.id });
    } else {
        await addServer(project.id, serverData);
    }
    onDataChange();
    handleCloseModal();
  };

  const handleDelete = async (e: React.MouseEvent, serverId: number) => {
    e.stopPropagation();
    if (window.confirm('Вы уверены, что хотите удалить этот сервер?')) {
        await deleteServer(project.id, serverId);
        onDataChange();
    }
  };

  return (
    <Card title="Управление серверами" icon={<ServerIcon className="w-6 h-6" />}>
      <div className="flex justify-end mb-4">
        <Button onClick={handleOpenAddModal}>
          <PlusIcon className="w-5 h-5 mr-2" />
          Добавить сервер
        </Button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead className="text-xs text-slate-400 uppercase bg-slate-800/50">
            <tr>
              <th scope="col" className="px-4 py-3">Hostname</th>
              <th scope="col" className="px-4 py-3">IP Адрес</th>
              <th scope="col" className="px-4 py-3">Окружение</th>
              <th scope="col" className="px-4 py-3 text-right">Действия</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {project.servers.map(server => (
              <tr key={server.id} className="hover:bg-slate-800/30">
                <td className="px-4 py-3 font-medium text-slate-100">{server.hostname}</td>
                <td className="px-4 py-3 font-mono text-slate-400">{server.ip_address}</td>
                <td className="px-4 py-3 text-slate-300">{server.environment}</td>
                <td className="px-4 py-3 text-right space-x-2">
                  <Button type="button" variant="secondary" onClick={() => handleOpenEditModal(server)} aria-label={`Редактировать сервер ${server.hostname}`}><EditIcon className="w-4 h-4 pointer-events-none" /></Button>
                  <Button type="button" variant="secondary" onClick={(e) => handleDelete(e, server.id)} aria-label={`Удалить сервер ${server.hostname}`}><TrashIcon className="w-4 h-4 pointer-events-none" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {project.servers.length === 0 && <p className="text-slate-400 p-4 text-center">Серверы не добавлены.</p>}
      </div>
      <Modal isOpen={isFormOpen} onClose={handleCloseModal} title={editingServer ? "Редактировать сервер" : "Добавить сервер"}>
        <ServerForm serverToEdit={editingServer} onSave={handleSave} onCancel={handleCloseModal} />
      </Modal>
    </Card>
  );
};

export default ServerManagement;