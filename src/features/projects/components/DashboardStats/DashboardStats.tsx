import React from 'react';
import { useProjects } from '../../../../context/ProjectContext';
import { Briefcase, FileText, PlayCircle, AlertCircle, CheckCircle2 } from 'lucide-react';
import styles from './DashboardStats.module.css';

export const DashboardStats: React.FC = () => {
  const { projects, statusFilter, setStatusFilter } = useProjects();

  const total = projects.length;
  const planning = projects.filter(p => p.status === 'Planning').length;
  const inProgress = projects.filter(p => p.status === 'In Progress').length;
  const onHold = projects.filter(p => p.status === 'On Hold').length;
  const completed = projects.filter(p => p.status === 'Completed').length;

  const stats = [
    { label: 'Total Projects', value: total, icon: Briefcase, colorClass: styles.total, statusValue: '' },
    { label: 'Planning', value: planning, icon: FileText, colorClass: styles.planning, statusValue: 'Planning' },
    { label: 'In Progress', value: inProgress, icon: PlayCircle, colorClass: styles.inProgress, statusValue: 'In Progress' },
    { label: 'On Hold', value: onHold, icon: AlertCircle, colorClass: styles.onHold, statusValue: 'On Hold' },
    { label: 'Completed', value: completed, icon: CheckCircle2, colorClass: styles.completed, statusValue: 'Completed' },
  ];

  return (
    <div className={styles.statsGrid}>
      {stats.map((stat, i) => {
        const IconComponent = stat.icon;
        const isActive = statusFilter === stat.statusValue;
        
        return (
          <div 
            key={i} 
            className={`${styles.statCard} ${isActive ? styles.activeCard : ''}`}
            onClick={() => setStatusFilter(stat.statusValue)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                setStatusFilter(stat.statusValue);
              }
            }}
            aria-pressed={isActive}
            title={`Filter by ${stat.label}`}
          >
            <div className={`${styles.iconWrapper} ${stat.colorClass}`}>
              <IconComponent size={24} />
            </div>
            <div className={styles.statInfo}>
              <span className={styles.statLabel}>{stat.label}</span>
              <span className={styles.statValue}>{stat.value}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
