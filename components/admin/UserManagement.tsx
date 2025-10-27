import React, { useState, useEffect, useCallback } from 'react';
import { getUsers, deleteUser, addUser, updateUser } from '../../services/mockApi';
import type { User } from '../../types';
import Spinner from '../common/Spinner';
import Button from '../common/Button';
import Card from '../common/Card';
import Modal from '../common/Modal';
import UserForm from './UserForm';
import { PlusIcon } from '../icons/PlusIcon';
import { EditIcon } from '../icons/EditIcon';
import { TrashIcon } from '../icons/TrashIcon';
import { UsersIcon } from '../icons/UsersIcon';
import { UserCircleIcon } from '../icons/UserCircleIcon';


const roleStyles: { [key: string]: string } = {
  'Администратор': 'bg-cyan-500/10 text-cyan-400 ring-cyan-500/20',
  'Пользователь': 'bg-slate-600/10 text-slate-400 ring-slate-600/20',
};

const UserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      console.error("Failed to fetch users", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleOpenAddModal = () => {
    setEditingUser(null);
    setIsFormOpen(true);
  };
  
  const handleOpenEditModal = (user: User) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  const handleCloseModal = () => {
    setIsFormOpen(false);
    setEditingUser(null);
  };
  
  const handleSaveUser = async (userData: Omit<User, 'id'>) => {
    try {
        if (editingUser) {
            await updateUser({ ...userData, id: editingUser.id });
        } else {
            await addUser(userData);
        }
        fetchUsers();
        handleCloseModal();
    } catch (err) {
        if (err instanceof Error) {
            alert(`Ошибка: ${err.message}`);
        } else {
            alert('Произошла неизвестная ошибка.');
        }
    }
  };
  
  const handleDelete = async (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    if (window.confirm('Вы уверены, что хотите удалить этого пользователя?')) {
        await deleteUser(id);
        fetchUsers();
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner />
      </div>
    );
  }

  return (
    <Card title="Все пользователи" icon={<UsersIcon className="w-6 h-6" />}>
        <div className="flex justify-end mb-4">
            <Button onClick={handleOpenAddModal}>
                <PlusIcon className="w-5 h-5 mr-2" />
                Добавить пользователя
            </Button>
        </div>
         <div className="divide-y divide-slate-700">
            {users.map(user => (
                <div key={user.id} className="p-4 flex items-center justify-between hover:bg-slate-800/30">
                    <div className="flex items-center">
                        <UserCircleIcon className="w-10 h-10 text-slate-500" />
                        <div className="ml-4">
                            <p className="font-semibold text-slate-100">{user.name}</p>
                            <p className="text-sm text-slate-400">{user.email}</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                         <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${roleStyles[user.role]}`}>
                            {user.role}
                        </span>
                        <div className="flex items-center space-x-2">
                             <Button type="button" variant="secondary" onClick={() => handleOpenEditModal(user)} aria-label={`Редактировать пользователя ${user.name}`}>
                                <EditIcon className="w-4 h-4 pointer-events-none" />
                            </Button>
                            <Button type="button" variant="secondary" onClick={(e) => handleDelete(e, user.id)} aria-label={`Удалить пользователя ${user.name}`}>
                                <TrashIcon className="w-4 h-4 pointer-events-none" />
                            </Button>
                        </div>
                    </div>
                </div>
            ))}
        </div>
         <Modal 
            isOpen={isFormOpen} 
            onClose={handleCloseModal}
            title={editingUser ? "Редактировать пользователя" : "Добавить пользователя"}
        >
            <UserForm 
                userToEdit={editingUser}
                onSave={handleSaveUser}
                onCancel={handleCloseModal}
            />
        </Modal>
    </Card>
  );
};

export default UserManagement;