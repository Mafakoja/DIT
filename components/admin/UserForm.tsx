import React, { useState, useEffect } from 'react';
import type { User } from '../../types';
import Button from '../common/Button';
import Input from '../common/form/Input';
import Select from '../common/form/Select';

interface UserFormProps {
  userToEdit: User | null;
  onSave: (userData: Omit<User, 'id'>) => void;
  onCancel: () => void;
}

const UserForm: React.FC<UserFormProps> = ({ userToEdit, onSave, onCancel }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'Администратор' | 'Пользователь'>('Пользователь');

  useEffect(() => {
    if (userToEdit) {
      setName(userToEdit.name);
      setEmail(userToEdit.email);
      setRole(userToEdit.role);
    } else {
        setName('');
        setEmail('');
        setRole('Пользователь');
    }
  }, [userToEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ name, email, role });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="userName"
        label="Имя пользователя"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <Input
        id="userEmail"
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Select
        id="userRole"
        label="Роль"
        value={role}
        onChange={(e) => setRole(e.target.value as any)}
        required
      >
        <option value="Пользователь">Пользователь</option>
        <option value="Администратор">Администратор</option>
      </Select>
      <div className="flex justify-end space-x-4 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Отмена
        </Button>
        <Button type="submit">
          Сохранить
        </Button>
      </div>
    </form>
  );
};

export default UserForm;
