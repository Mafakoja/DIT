import React, { useState, useEffect } from 'react';
import { getCategories } from '../../services/mockApi';
import type { Project, ProjectCategory } from '../../types';
import Button from '../common/Button';
import Input from '../common/form/Input';
import Select from '../common/form/Select';
import Textarea from '../common/form/Textarea';
import Spinner from '../common/Spinner';

interface ProjectFormProps {
  projectToEdit: Project | null;
  onSave: (projectData: Omit<Project, 'id' | 'category' | 'servers' | 'documents' | 'connections'>, category: ProjectCategory) => void;
  onCancel: () => void;
}

const ProjectForm: React.FC<ProjectFormProps> = ({ projectToEdit, onSave, onCancel }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState<string>('');
  const [status, setStatus] = useState<'В разработке' | 'В эксплуатации' | 'Архив'>('В разработке');
  
  const [categories, setCategories] = useState<ProjectCategory[]>([]);
  const [loadingCategories, setLoadingCategories] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      setLoadingCategories(true);
      const cats = await getCategories();
      setCategories(cats);
      if (projectToEdit) {
        setName(projectToEdit.name);
        setDescription(projectToEdit.description);
        setCategoryId(projectToEdit.category.id.toString());
        setStatus(projectToEdit.status);
      } else if (cats.length > 0) {
        setCategoryId(cats[0].id.toString());
      }
      setLoadingCategories(false);
    };
    fetchCategories();
  }, [projectToEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedCategory = categories.find(c => c.id === parseInt(categoryId, 10));
    if (!selectedCategory) {
        alert("Please select a valid category.");
        return;
    }
    onSave({ name, description, status }, selectedCategory);
  };

  if (loadingCategories) {
    return <div className="flex justify-center p-8"><Spinner /></div>
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        id="projectName"
        label="Название проекта"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <Textarea
        id="projectDescription"
        label="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
        rows={4}
      />
      <Select
        id="projectCategory"
        label="Категория"
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
        required
      >
        {categories.map(cat => (
          <option key={cat.id} value={cat.id}>{cat.name}</option>
        ))}
      </Select>
      <Select
        id="projectStatus"
        label="Статус"
        value={status}
        onChange={(e) => setStatus(e.target.value as any)}
        required
      >
        <option value="В разработке">В разработке</option>
        <option value="В эксплуатации">В эксплуатации</option>
        <option value="Архив">Архив</option>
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

export default ProjectForm;
