import React from 'react';
import type { Project } from '../../../../context/ProjectContext';
import { Calendar, Edit, Trash2, Clock, AlertTriangle, ShieldCheck, HelpCircle } from 'lucide-react';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  project: Project;
  onEdit: (project: Project) => void;
  onDelete: (project: Project) => void;
  onViewDetails: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onEdit, onDelete, onViewDetails }) => {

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

  const isOverdue = () => {
    if (project.status === 'Completed') return false;
    const due = new Date(project.dueDate);
    const today = new Date();
    // Clear hours to compare dates only
    today.setHours(0, 0, 0, 0);
    return due < today;
  };

  const handleDelete = () => {
    onDelete(project);
  };

  return (
    <div 
      className={styles.card} 
      onClick={() => onViewDetails(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onViewDetails(project);
        }
      }}
    >
      <div>
        <div className={styles.clientName}>{project.clientName}</div>
        <div className={styles.cardHeader}>
          <h3 className={styles.projectName}>{project.projectName}</h3>
        </div>
        
        <p className={styles.description}>
          {project.description || 'No description provided.'}
        </p>

        <div className={styles.badgingRow}>
          <span className={`${styles.badge} ${getStatusStyle(project.status)}`}>
            {project.status === 'Planning' && <Clock size={12} />}
            {project.status === 'In Progress' && <AlertTriangle size={12} />}
            {project.status === 'On Hold' && <HelpCircle size={12} />}
            {project.status === 'Completed' && <ShieldCheck size={12} />}
            {project.status}
          </span>
          <span className={`${styles.badge} ${getPriorityStyle(project.priority)}`}>
            Priority: {project.priority}
          </span>
        </div>
      </div>

      <div className={styles.footerRow}>
        <div className={styles.datesCol}>
          <div className={styles.dateItem}>
            <Calendar size={12} />
            <span>Started: {project.startDate}</span>
          </div>
          <div className={`${styles.dateItem} ${isOverdue() ? styles.dueDateOver : ''}`}>
            <Calendar size={12} />
            <span>Due: {project.dueDate} {isOverdue() && '(Overdue)'}</span>
          </div>
        </div>

        <div className={styles.actionButtons}>
          <button 
            onClick={(e) => { e.stopPropagation(); onEdit(project); }} 
            className={`${styles.iconBtn} ${styles.editBtn}`}
            title="Edit Project"
          >
            <Edit size={16} />
          </button>
          <button 
            onClick={(e) => { e.stopPropagation(); handleDelete(); }} 
            className={`${styles.iconBtn} ${styles.deleteBtn}`}
            title="Delete Project"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
