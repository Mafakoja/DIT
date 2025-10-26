import React, { useState, useEffect } from 'react';
import type { Document } from '../../types';
import Button from '../common/Button';
import Input from '../common/form/Input';
import Select from '../common/form/Select';

interface DocumentFormProps {
  docToEdit: Document | null;
  onSave: (docData: Omit<Document, 'id' | 'upload_date' | 'file_url'>) => void;
  onCancel: () => void;
}

const DocumentForm: React.FC<DocumentFormProps> = ({ docToEdit, onSave, onCancel }) => {
  const [documentType, setDocumentType] = useState<Document['document_type']>('Техническое задание');
  const [fileName, setFileName] = useState('');
  
  useEffect(() => {
    if (docToEdit) {
      setDocumentType(docToEdit.document_type);
      setFileName(docToEdit.file_name);
    } else {
      setDocumentType('Техническое задание');
      setFileName('');
    }
  }, [docToEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ document_type: documentType, file_name: fileName });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input id="fileName" label="Имя файла" value={fileName} onChange={e => setFileName(e.target.value)} required placeholder="document.pdf" />
      <Select id="documentType" label="Тип документа" value={documentType} onChange={e => setDocumentType(e.target.value as any)} required>
        <option value="Техническое задание">Техническое задание</option>
        <option value="Акт ввода в опытную эксплуатацию">Акт ввода в опытную эксплуатацию</option>
        <option value="Акт ввода в промышленную эксплуатацию">Акт ввода в промышленную эксплуатацию</option>
        <option value="Инструкция пользователя">Инструкция пользователя</option>
      </Select>
      <div className="flex justify-end space-x-4 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Отмена</Button>
        <Button type="submit">Сохранить</Button>
      </div>
    </form>
  );
};

export default DocumentForm;