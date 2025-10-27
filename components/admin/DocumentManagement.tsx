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

  const handleSave = async (docData: { document_type: Document['document_type'] }, file: File | null) => {
    if (editingDoc) {
      // Editing: combine old data with new
      const updatedDocData = {
        ...editingDoc,
        document_type: docData.document_type,
        // Use new file name if a new file is uploaded, otherwise keep the old one
        file_name: file ? file.name : editingDoc.file_name,
      };
      await updateDocument(project.id, updatedDocData, file ?? undefined);
    } else {
      // Adding: requires a file
      if (!file) {
        console.error("File is required for adding a new document.");
        alert("Ошибка: файл не был предоставлен.");
        return;
      }
      const newDocData = {
        document_type: docData.document_type,
        file_name: file.name,
      };
      await addDocument(project.id, newDocData, file);
    }
    onDataChange();
    handleCloseModal();
  };


  const handleDelete = async (e: React.MouseEvent, docId: number) => {
    e.stopPropagation();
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
              <Button type="button" variant="secondary" onClick={() => handleOpenEditModal(doc)} aria-label={`Редактировать документ ${doc.file_name}`}><EditIcon className="w-4 h-4 pointer-events-none" /></Button>
              <Button type="button" variant="secondary" onClick={(e) => handleDelete(e, doc.id)} aria-label={`Удалить документ ${doc.file_name}`}><TrashIcon className="w-4 h-4 pointer-events-none" /></Button>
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