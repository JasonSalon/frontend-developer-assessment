import React from 'react';
import type { Project } from '../../../../context/ProjectContext';
import { AlertTriangle } from 'lucide-react';
import styles from './DeleteConfirmModal.module.css';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  project: Project | null;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  project,
}) => {
  if (!isOpen || !project) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.body}>
          <div className={styles.warningIcon}>
            <AlertTriangle size={32} />
          </div>
          <h2 className={styles.title}>Delete Project?</h2>
          <p className={styles.message}>
            Are you sure you want to permanently delete:
            <span className={styles.projectName}>"{project.projectName}"</span>
            This action cannot be undone.
          </p>
        </div>

        <div className={styles.footer}>
          <button type="button" className={styles.btnCancel} onClick={onClose}>
            Cancel
          </button>
          <button type="button" className={styles.btnDelete} onClick={onConfirm}>
            Delete Project
          </button>
        </div>
      </div>
    </div>
  );
};
