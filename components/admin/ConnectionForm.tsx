import React, { useState, useEffect } from 'react';
import type { ConnectionMap } from '../../types';
import Button from '../common/Button';
import Input from '../common/form/Input';
import Select from '../common/form/Select';
import Textarea from '../common/form/Textarea';

interface ConnectionFormProps {
  connToEdit: ConnectionMap | null;
  onSave: (connData: Omit<ConnectionMap, 'id'>) => void;
  onCancel: () => void;
}

const ConnectionForm: React.FC<ConnectionFormProps> = ({ connToEdit, onSave, onCancel }) => {
  const [sourceSystem, setSourceSystem] = useState('');
  const [targetSystem, setTargetSystem] = useState('');
  const [ipAddressPort, setIpAddressPort] = useState('');
  const [protocol, setProtocol] = useState<ConnectionMap['protocol']>('TCP');
  const [connectionType, setConnectionType] = useState<ConnectionMap['connection_type']>('внутреннее');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (connToEdit) {
      setSourceSystem(connToEdit.source_system);
      setTargetSystem(connToEdit.target_system);
      setIpAddressPort(connToEdit.ip_address_port);
      setProtocol(connToEdit.protocol);
      setConnectionType(connToEdit.connection_type);
      setDescription(connToEdit.description);
    } else {
      setSourceSystem('');
      setTargetSystem('');
      setIpAddressPort('');
      setProtocol('TCP');
      setConnectionType('внутреннее');
      setDescription('');
    }
  }, [connToEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ 
        source_system: sourceSystem, 
        target_system: targetSystem,
        ip_address_port: ipAddressPort,
        protocol,
        connection_type: connectionType,
        description
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input id="source" label="Источник" value={sourceSystem} onChange={e => setSourceSystem(e.target.value)} required />
            <Input id="target" label="Назначение" value={targetSystem} onChange={e => setTargetSystem(e.target.value)} required />
        </div>
      <Input id="ip_port" label="IP:Порт" value={ipAddressPort} onChange={e => setIpAddressPort(e.target.value)} required placeholder="127.0.0.1:5432" />
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select id="protocol" label="Протокол" value={protocol} onChange={e => setProtocol(e.target.value as any)} required>
                <option value="TCP">TCP</option>
                <option value="HTTP">HTTP</option>
                <option value="HTTPS">HTTPS</option>
                <option value="RDP">RDP</option>
                <option value="JDBC">JDBC</option>
            </Select>
            <Select id="connectionType" label="Тип" value={connectionType} onChange={e => setConnectionType(e.target.value as any)} required>
                <option value="внутреннее">внутреннее</option>
                <option value="внешнее">внешнее</option>
            </Select>
       </div>
      <Textarea id="description" label="Описание" value={description} onChange={e => setDescription(e.target.value)} required rows={3} />
      <div className="flex justify-end space-x-4 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Отмена</Button>
        <Button type="submit">Сохранить</Button>
      </div>
    </form>
  );
};

export default ConnectionForm;