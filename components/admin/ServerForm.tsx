import React, { useState, useEffect } from 'react';
import type { Server } from '../../types';
import Button from '../common/Button';
import Input from '../common/form/Input';
import Select from '../common/form/Select';
import Textarea from '../common/form/Textarea';

interface ServerFormProps {
  serverToEdit: Server | null;
  onSave: (serverData: Omit<Server, 'id'>) => void;
  onCancel: () => void;
}

const ServerForm: React.FC<ServerFormProps> = ({ serverToEdit, onSave, onCancel }) => {
  const [hostname, setHostname] = useState('');
  const [ipAddress, setIpAddress] = useState('');
  const [environment, setEnvironment] = useState<'Production' | 'Test' | 'Development'>('Development');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (serverToEdit) {
      setHostname(serverToEdit.hostname);
      setIpAddress(serverToEdit.ip_address);
      setEnvironment(serverToEdit.environment);
      setDescription(serverToEdit.description);
    } else {
      setHostname('');
      setIpAddress('');
      setEnvironment('Development');
      setDescription('');
    }
  }, [serverToEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ hostname, ip_address: ipAddress, environment, description });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input id="hostname" label="Hostname" value={hostname} onChange={e => setHostname(e.target.value)} required />
      <Input id="ip_address" label="IP Адрес" value={ipAddress} onChange={e => setIpAddress(e.target.value)} required />
      <Textarea id="description" label="Описание" value={description} onChange={e => setDescription(e.target.value)} required rows={3} />
      <Select id="environment" label="Окружение" value={environment} onChange={e => setEnvironment(e.target.value as any)} required>
        <option value="Production">Production</option>
        <option value="Test">Test</option>
        <option value="Development">Development</option>
      </Select>
      <div className="flex justify-end space-x-4 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Отмена</Button>
        <Button type="submit">Сохранить</Button>
      </div>
    </form>
  );
};

export default ServerForm;