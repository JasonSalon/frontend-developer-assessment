import React from 'react';
import type { Project } from '../../../../context/ProjectContext';
import { X, Calendar, Flag, Clock, AlertTriangle, ShieldCheck, Edit, Trash2 } from 'lucide-react';
import styles from './ProjectDetailsModal.module.css';

interface ProjectDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
  onEdit: () => void;
  onDelete: () => void;
}

export const ProjectDetailsModal: React.FC<ProjectDetailsModalProps> = ({
  isOpen,
  onClose,
  project,
  onEdit,
  onDelete,
}) => {
  if (!isOpen || !project) return null;

  const isOverdue = () => {
    if (project.status === 'Completed') return false;
    const due = new Date(project.dueDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return due < today;
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Planning': return styles.planning;
      case 'In Progress': return styles.inProgress;
      case 'On Hold': return styles.onHold;
      case 'Completed': return styles.completed;
      default: return '';
    }
  };

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'High': return styles.prioHigh;
      case 'Medium': return styles.prioMedium;
      case 'Low': return styles.prioLow;
      default: return '';
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div>
            <div className={styles.clientName}>{project.clientName}</div>
            <h2 className={styles.projectName}>{project.projectName}</h2>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <div className={styles.body}>
          {isOverdue() && (
            <div className={styles.overdueWarning}>
              <AlertTriangle size={18} />
              <span>This project has passed its due date and remains incomplete.</span>
            </div>
          )}

          <div className={styles.section}>
            <span className={styles.sectionTitle}>Project Scope / Description</span>
            <p className={styles.description}>
              {project.description || 'No project description has been provided.'}
            </p>
          </div>

          <div className={styles.metaGrid}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Status</span>
              <div className={styles.metaValue}>
                <span className={`${styles.badge} ${getStatusStyle(project.status)}`}>
                  {project.status === 'Planning' && <Clock size={14} />}
                  {project.status === 'In Progress' && <AlertTriangle size={14} />}
                  {project.status === 'On Hold' && <Clock size={14} />}
                  {project.status === 'Completed' && <ShieldCheck size={14} />}
                  {project.status}
                </span>
              </div>
            </div>

            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Priority</span>
              <div className={styles.metaValue}>
                <span className={`${styles.badge} ${getPriorityStyle(project.priority)}`}>
                  <Flag size={14} style={{ marginRight: '2px' }} />
                  {project.priority}
                </span>
              </div>
            </div>

            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Start Date</span>
              <div className={styles.metaValue}>
                <Calendar size={16} style={{ color: 'var(--text-muted)' }} />
                <span>{project.startDate}</span>
              </div>
            </div>

            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Due Date</span>
              <div className={styles.metaValue}>
                <Calendar size={16} style={{ color: 'var(--text-muted)' }} />
                <span style={isOverdue() ? { color: 'var(--priority-high-text)', fontWeight: 600 } : {}}>
                  {project.dueDate}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.footer}>
          <button type="button" className={styles.btnCancel} onClick={onClose}>
            Close
          </button>
          <button type="button" className={styles.btnDelete} onClick={onDelete}>
            <Trash2 size={16} />
            Delete
          </button>
          <button type="button" className={styles.btnEdit} onClick={onEdit}>
            <Edit size={16} />
            Edit Project
          </button>
        </div>
      </div>
    </div>
  );
};
