import React, { useState } from 'react';
import type { Project, Document } from '../../types';
import { addDocument, updateDocument, deleteDocument } from '../../services/mockApi';
import Card from '../common/Card';
import Button from '../common/Button';
import Modal from '../common/Modal';
import DocumentForm from './DocumentForm';
import { DocumentIcon } from '../icons/DocumentIcon';
import { PlusIcon } from '../icons/PlusIcon';
import { EditIcon } from '../icons/EditIcon';
import { TrashIcon } from '../icons/TrashIcon';

interface DocumentManagementProps {
  project: Project;
  onDataChange: () => void;
}

const DocumentManagement: React.FC<DocumentManagementProps> = ({ project, onDataChange }) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingDoc, setEditingDoc] = useState<Document | null>(null);

  const handleOpenAddModal = () => {
    setEditingDoc(null);
    setIsFormOpen(true);
  };
  
  const handleOpenEditModal = (doc: Document) => {
    setEditingDoc(doc);
    setIsFormOpen(true);
  };

  const handleCloseModal = () => {
    setIsFormOpen(false);
    setEditingDoc(null);
  };

  const handleSave = async (docData: Omit<Document, 'id' | 'upload_date' | 'file_url'>) => {
    if (editingDoc) {
      await updateDocument(project.id, { ...editingDoc, ...docData });
    } else {
      await addDocument(project.id, { ...docData, file_url: '#' });
    }
    onDataChange();
    handleCloseModal();
  };

  const handleDelete = async (docId: number) => {
    if (window.confirm('Вы уверены, что хотите удалить этот документ?')) {
        await deleteDocument(project.id, docId);
        onDataChange();
    }
  };

  return (
    <Card title="Управление документацией" icon={<DocumentIcon className="w-6 h-6" />}>
      <div className="flex justify-end mb-4">
        <Button onClick={handleOpenAddModal}>
          <PlusIcon className="w-5 h-5 mr-2" />
          Добавить документ
        </Button>
      </div>
      <div className="divide-y divide-slate-700">
        {project.documents.map(doc => (
          <div key={doc.id} className="p-4 flex items-center justify-between hover:bg-slate-800/30">
            <div>
              <p className="font-semibold text-slate-100">{doc.document_type}</p>
              <p className="text-sm text-slate-400">{doc.file_name}</p>
            </div>
            <div className="text-right space-x-2">
              <Button variant="secondary" onClick={() => handleOpenEditModal(doc)}><EditIcon className="w-4 h-4" /></Button>
              <Button variant="secondary" onClick={() => handleDelete(doc.id)}><TrashIcon className="w-4 h-4" /></Button>
            </div>
          </div>
        ))}
        {project.documents.length === 0 && <p className="text-slate-400 p-4 text-center">Документы не добавлены.</p>}
      </div>
      <Modal isOpen={isFormOpen} onClose={handleCloseModal} title={editingDoc ? "Редактировать документ" : "Добавить документ"}>
        <DocumentForm docToEdit={editingDoc} onSave={handleSave} onCancel={handleCloseModal} />
      </Modal>
    </Card>
  );
};

export default DocumentManagement;