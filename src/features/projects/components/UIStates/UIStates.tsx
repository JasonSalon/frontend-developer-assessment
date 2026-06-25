import React from 'react';
import { Inbox, AlertCircle, Plus, RotateCcw } from 'lucide-react';
import styles from './UIStates.module.css';

export const LoadingState: React.FC = () => {
  return (
    <div className={styles.loadingContainer}>
      <div className={styles.spinner}></div>
      <div className={styles.title}>Loading Project Dashboard</div>
      <p className={styles.description}>Retrieving agency client project lists...</p>
    </div>
  );
};

interface EmptyStateProps {
  isSearch: boolean;
  onClearFilters?: () => void;
  onAddClick?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ isSearch, onClearFilters, onAddClick }) => {
  return (
    <div className={styles.container}>
      <div className={`${styles.iconWrapper} ${styles.emptyIcon}`}>
        <Inbox size={32} />
      </div>
      <h3 className={styles.title}>
        {isSearch ? 'No matching projects found' : 'No projects tracked yet'}
      </h3>
      <p className={styles.description}>
        {isSearch 
          ? 'Try adjusting your search keywords, status, or priority filters to find what you need.' 
          : 'Get started by creating your very first client project tracker now.'
        }
      </p>
      
      {isSearch && onClearFilters && (
        <button onClick={onClearFilters} className={styles.btnAction}>
          <RotateCcw size={16} />
          Reset All Filters
        </button>
      )}

      {!isSearch && onAddClick && (
        <button onClick={onAddClick} className={styles.btnAction}>
          <Plus size={16} />
          Add First Project
        </button>
      )}
    </div>
  );
};

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry }) => {
  return (
    <div className={styles.errorContainer}>
      <div className={`${styles.iconWrapper} ${styles.errorIcon}`}>
        <AlertCircle size={32} />
      </div>
      <h3 className={styles.title}>Something went wrong</h3>
      <p className={styles.description}>{message}</p>
      <button onClick={onRetry} className={styles.btnRetry}>
        <RotateCcw size={16} />
        Retry Connection
      </button>
    </div>
  );
};
