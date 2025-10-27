import React, { useState } from 'react';
import type { Project, ConnectionMap } from '../../types';
import { addConnection, updateConnection, deleteConnection } from '../../services/mockApi';
import Card from '../common/Card';
import Button from '../common/Button';
import Modal from '../common/Modal';
import ConnectionForm from './ConnectionForm';
import { LinkIcon } from '../icons/LinkIcon';
import { PlusIcon } from '../icons/PlusIcon';
import { EditIcon } from '../icons/EditIcon';
import { TrashIcon } from '../icons/TrashIcon';

interface ConnectionManagementProps {
  project: Project;
  onDataChange: () => void;
}

const ConnectionManagement: React.FC<ConnectionManagementProps> = ({ project, onDataChange }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingConn, setEditingConn] = useState<ConnectionMap | null>(null);

  const handleOpenAddModal = () => {
    setEditingConn(null);
    setIsFormOpen(true);
  };
  
  const handleOpenEditModal = (conn: ConnectionMap) => {
    setEditingConn(conn);
    setIsFormOpen(true);
  };

  const handleCloseModal = () => {
    setIsFormOpen(false);
    setEditingConn(null);
  };

  const handleSave = async (connData: Omit<ConnectionMap, 'id'>) => {
    if (editingConn) {
        await updateConnection(project.id, { ...connData, id: editingConn.id });
    } else {
        await addConnection(project.id, connData);
    }
    onDataChange();
    handleCloseModal();
  };

  const handleDelete = async (e: React.MouseEvent, connId: number) => {
    e.stopPropagation();
    if (window.confirm('Вы уверены, что хотите удалить это подключение?')) {
        await deleteConnection(project.id, connId);
        onDataChange();
    }
  };

  return (
    <Card title="Управление подключениями" icon={<LinkIcon className="w-6 h-6" />}>
      <div className="flex justify-end mb-4">
        <Button onClick={handleOpenAddModal}>
          <PlusIcon className="w-5 h-5 mr-2" />
          Добавить подключение
        </Button>
      </div>
       <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead className="text-xs text-slate-400 uppercase bg-slate-800/50">
            <tr>
              <th scope="col" className="px-4 py-3">Источник</th>
              <th scope="col" className="px-4 py-3">Назначение</th>
              <th scope="col" className="px-4 py-3">IP:Порт</th>
              <th scope="col" className="px-4 py-3">Протокол</th>
              <th scope="col" className="px-4 py-3 text-right">Действия</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {project.connections.map(conn => (
              <tr key={conn.id} className="hover:bg-slate-800/30">
                <td className="px-4 py-3 font-medium text-slate-100">{conn.source_system}</td>
                <td className="px-4 py-3 text-slate-300">{conn.target_system}</td>
                <td className="px-4 py-3 font-mono text-slate-400">{conn.ip_address_port}</td>
                <td className="px-4 py-3"><span className="bg-cyan-900/50 text-cyan-300 text-xs font-medium px-2 py-0.5 rounded-full">{conn.protocol}</span></td>
                <td className="px-4 py-3 text-right space-x-2">
                  <Button type="button" variant="secondary" onClick={() => handleOpenEditModal(conn)} aria-label={`Редактировать подключение от ${conn.source_system}`}><EditIcon className="w-4 h-4 pointer-events-none" /></Button>
                  <Button type="button" variant="secondary" onClick={(e) => handleDelete(e, conn.id)} aria-label={`Удалить подключение от ${conn.source_system}`}><TrashIcon className="w-4 h-4 pointer-events-none" /></Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
         {project.connections.length === 0 && <p className="text-slate-400 p-4 text-center">Подключения не добавлены.</p>}
      </div>
      <Modal isOpen={isFormOpen} onClose={handleCloseModal} title={editingConn ? "Редактировать подключение" : "Добавить подключение"}>
        <ConnectionForm connToEdit={editingConn} onSave={handleSave} onCancel={handleCloseModal} />
      </Modal>
    </Card>
  );
};

export default ConnectionManagement;