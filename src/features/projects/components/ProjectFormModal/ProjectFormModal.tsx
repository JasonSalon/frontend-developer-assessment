import React, { useState, useEffect } from 'react';
import { useProjects } from '../../../../context/ProjectContext';
import type { Project, ProjectStatus, ProjectPriority } from '../../../../context/ProjectContext';
import { X } from 'lucide-react';
import { DatePicker } from '../../../../components/ui/DatePicker';
import styles from './ProjectFormModal.module.css';

interface ProjectFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectToEdit?: Project | null;
}

interface FormErrors {
  clientName?: string;
  projectName?: string;
  status?: string;
  priority?: string;
  startDate?: string;
  dueDate?: string;
}

export const ProjectFormModal: React.FC<ProjectFormModalProps> = ({
  isOpen,
  onClose,
  projectToEdit,
}) => {
  const { addProject, updateProject } = useProjects();

  const [clientName, setClientName] = useState('');
  const [projectName, setProjectName] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<ProjectStatus>('Planning');
  const [priority, setPriority] = useState<ProjectPriority>('Medium');
  const [startDate, setStartDate] = useState('');
  const [dueDate, setDueDate] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});

  // Reset or fill form when projectToEdit changes or modal opens
  useEffect(() => {
    if (projectToEdit) {
      setClientName(projectToEdit.clientName);
      setProjectName(projectToEdit.projectName);
      setDescription(projectToEdit.description || '');
      setStatus(projectToEdit.status);
      setPriority(projectToEdit.priority);
      setStartDate(projectToEdit.startDate);
      setDueDate(projectToEdit.dueDate);
    } else {
      const today = new Date().toISOString().split('T')[0];
      setClientName('');
      setProjectName('');
      setDescription('');
      setStatus('Planning');
      setPriority('Medium');
      setStartDate(today);
      setDueDate('');
    }
    setErrors({});
  }, [projectToEdit, isOpen]);

  if (!isOpen) return null;

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!clientName.trim()) {
      newErrors.clientName = 'Client Name is required';
    }
    if (!projectName.trim()) {
      newErrors.projectName = 'Project Name is required';
    }
    if (!status) {
      newErrors.status = 'Status is required';
    }
    if (!priority) {
      newErrors.priority = 'Priority is required';
    }
    if (!startDate) {
      newErrors.startDate = 'Start Date is required';
    }
    if (!dueDate) {
      newErrors.dueDate = 'Due Date is required';
    } else if (startDate && new Date(dueDate) < new Date(startDate)) {
      newErrors.dueDate = 'Due Date cannot be earlier than Start Date';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const projectData = {
      clientName: clientName.trim(),
      projectName: projectName.trim(),
      description: description.trim(),
      status,
      priority,
      startDate,
      dueDate,
    };

    if (projectToEdit) {
      updateProject({
        ...projectData,
        id: projectToEdit.id,
      });
    } else {
      addProject(projectData);
    }

    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            {projectToEdit ? 'Edit Client Project' : 'Create New Project'}
          </h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          {/* Client Name */}
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="clientName">Client Name *</label>
            <input
              type="text"
              id="clientName"
              className={`${styles.input} ${errors.clientName ? styles.inputInvalid : ''}`}
              placeholder="e.g. Acme Corporation"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />
            {errors.clientName && <span className={styles.errorText}>{errors.clientName}</span>}
          </div>

          {/* Project Name */}
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="projectName">Project Name *</label>
            <input
              type="text"
              id="projectName"
              className={`${styles.input} ${errors.projectName ? styles.inputInvalid : ''}`}
              placeholder="e.g. Website Redesign"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
            />
            {errors.projectName && <span className={styles.errorText}>{errors.projectName}</span>}
          </div>

          {/* Description */}
          <div className={styles.formGroup}>
            <label className={styles.label} htmlFor="description">Description</label>
            <textarea
              id="description"
              className={styles.textarea}
              placeholder="Describe the scope, objectives, or comments..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Status & Priority Row */}
          <div className={styles.gridRow}>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="status">Status *</label>
              <select
                id="status"
                className={`${styles.select} ${errors.status ? styles.inputInvalid : ''}`}
                value={status}
                onChange={(e) => setStatus(e.target.value as ProjectStatus)}
              >
                <option value="Planning">Planning</option>
                <option value="In Progress">In Progress</option>
                <option value="On Hold">On Hold</option>
                <option value="Completed">Completed</option>
              </select>
              {errors.status && <span className={styles.errorText}>{errors.status}</span>}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="priority">Priority *</label>
              <select
                id="priority"
                className={`${styles.select} ${errors.priority ? styles.inputInvalid : ''}`}
                value={priority}
                onChange={(e) => setPriority(e.target.value as ProjectPriority)}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
              {errors.priority && <span className={styles.errorText}>{errors.priority}</span>}
            </div>
          </div>

          {/* Start Date & Due Date Row */}
          <div className={styles.gridRow}>
            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="startDate">Start Date *</label>
              <DatePicker
                value={startDate}
                onChange={setStartDate}
                isInvalid={!!errors.startDate}
              />
              {errors.startDate && <span className={styles.errorText}>{errors.startDate}</span>}
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label} htmlFor="dueDate">Due Date *</label>
              <DatePicker
                value={dueDate}
                onChange={setDueDate}
                isInvalid={!!errors.dueDate}
                placeholder="Select due date"
                align="right"
              />
              {errors.dueDate && <span className={styles.errorText}>{errors.dueDate}</span>}
            </div>
          </div>

          <div className={styles.footer}>
            <button type="button" className={styles.btnCancel} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className={styles.btnSubmit}>
              {projectToEdit ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
