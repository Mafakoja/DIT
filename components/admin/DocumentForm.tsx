import React, { useState, useEffect } from 'react';
import type { Document } from '../../types';
import Button from '../common/Button';
import Input from '../common/form/Input';
import Select from '../common/form/Select';

interface DocumentFormProps {
  docToEdit: Document | null;
  onSave: (docData: { document_type: Document['document_type'] }, file: File | null) => void;
  onCancel: () => void;
}

const DocumentForm: React.FC<DocumentFormProps> = ({ docToEdit, onSave, onCancel }) => {
  const [documentType, setDocumentType] = useState<Document['document_type']>('Техническое задание');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  useEffect(() => {
    if (docToEdit) {
      setDocumentType(docToEdit.document_type);
      setSelectedFile(null);
    } else {
      setDocumentType('Техническое задание');
      setSelectedFile(null);
    }
  }, [docToEdit]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFile(e.target.files[0]);
    } else {
      setSelectedFile(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docToEdit && !selectedFile) {
      alert("Пожалуйста, выберите файл для загрузки.");
      return;
    }
    onSave({ document_type: documentType }, selectedFile);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Select id="documentType" label="Тип документа" value={documentType} onChange={e => setDocumentType(e.target.value as any)} required>
        <option value="Техническое задание">Техническое задание</option>
        <option value="Акт ввода в опытную эксплуатацию">Акт ввода в опытную эксплуатацию</option>
        <option value="Акт ввода в промышленную эксплуатацию">Акт ввода в промышленную эксплуатацию</option>
        <option value="Инструкция пользователя">Инструкция пользователя</option>
      </Select>
      <Input 
        id="fileUpload" 
        label={docToEdit ? "Заменить файл (необязательно)" : "Файл"} 
        type="file" 
        onChange={handleFileChange} 
        required={!docToEdit} 
      />
      
      {docToEdit && !selectedFile && (
        <p className="text-sm text-slate-400">Текущий файл: {docToEdit.file_name}</p>
      )}

      {selectedFile && (
        <div className="text-sm text-slate-400 p-2 bg-slate-700 rounded-md">
            <p className="font-semibold">Выбранный файл:</p>
            <p>{selectedFile.name} ({(selectedFile.size / 1024).toFixed(2)} KB)</p>
        </div>
      )}

      <div className="flex justify-end space-x-4 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>Отмена</Button>
        <Button type="submit">Сохранить</Button>
      </div>
    </form>
  );
};

export default DocumentForm;