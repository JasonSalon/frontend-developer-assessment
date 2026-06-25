import React from 'react';
import { useProjects } from '../../../../context/ProjectContext';
import type { SortField } from '../../../../context/ProjectContext';
import { Search, Plus, ArrowUpDown, RefreshCw, AlertTriangle } from 'lucide-react';
import styles from './FiltersBar.module.css';

interface FiltersBarProps {
  onAddClick: () => void;
}

export const FiltersBar: React.FC<FiltersBarProps> = ({ onAddClick }) => {
  const {
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    triggerReload,
    triggerError,
  } = useProjects();

  const handleSortOrderToggle = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  return (
    <div className={styles.barContainer}>
      <div className={styles.topRow}>
        <div className={styles.controlsGrid}>
          {/* Search Field */}
          <div className={styles.inputGroup}>
            <Search className={styles.searchIcon} size={18} />
            <input
              type="text"
              className={styles.inputField}
              placeholder="Search projects or clients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Status Filter */}
          <select
            className={styles.selectField}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="Planning">Planning</option>
            <option value="In Progress">In Progress</option>
            <option value="On Hold">On Hold</option>
            <option value="Completed">Completed</option>
          </select>

          {/* Priority Filter */}
          <select
            className={styles.selectField}
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>

          {/* Sort Field */}
          <div className={styles.sortGroup}>
            <select
              className={styles.selectField}
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortField)}
            >
              <option value="dueDate">Sort by Due Date</option>
              <option value="startDate">Sort by Start Date</option>
              <option value="projectName">Sort by Project Name</option>
              <option value="clientName">Sort by Client Name</option>
              <option value="priority">Sort by Priority</option>
              <option value="status">Sort by Status</option>
            </select>
            <button
              onClick={handleSortOrderToggle}
              className={styles.iconButton}
              title={`Toggle sort order to ${sortOrder === 'asc' ? 'descending' : 'ascending'}`}
            >
              <ArrowUpDown size={16} />
            </button>
          </div>

          {/* Create Button */}
          <button onClick={onAddClick} className={styles.btnPrimary}>
            <Plus size={18} />
            <span>New Project</span>
          </button>
        </div>
      </div>

      {/* Simulator Buttons */}
      <div className={styles.simulationTools}>
        <span>Simulation Controls:</span>
        <button onClick={() => triggerReload()} className={styles.btnText} title="Simulate reload delay">
          <RefreshCw size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
          Simulate Loading
        </button>
        <button onClick={triggerError} className={styles.btnText} title="Simulate error UI screen">
          <AlertTriangle size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
          Simulate Error
        </button>
      </div>
    </div>
  );
};
