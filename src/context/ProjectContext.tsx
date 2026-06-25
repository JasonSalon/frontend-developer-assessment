import React, { createContext, useContext, useState, useEffect } from 'react';
import initialData from '../data/test_data.json';

export type ProjectStatus = 'Planning' | 'In Progress' | 'On Hold' | 'Completed';
export type ProjectPriority = 'Low' | 'Medium' | 'High';

export interface Project {
  id: number;
  clientName: string;
  projectName: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  startDate: string;
  dueDate: string;
}

export type SortField = 'projectName' | 'clientName' | 'startDate' | 'dueDate' | 'priority' | 'status';
export type SortOrder = 'asc' | 'desc';

interface ProjectContextType {
  projects: Project[];
  filteredProjects: Project[];
  loading: boolean;
  error: string | null;
  searchQuery: string;
  statusFilter: string;
  priorityFilter: string;
  sortBy: SortField;
  sortOrder: SortOrder;
  
  setSearchQuery: (query: string) => void;
  setStatusFilter: (status: string) => void;
  setPriorityFilter: (priority: string) => void;
  setSortBy: (field: SortField) => void;
  setSortOrder: (order: SortOrder) => void;
  
  addProject: (project: Omit<Project, 'id'>) => void;
  updateProject: (project: Project) => void;
  deleteProject: (id: number) => void;
  
  triggerReload: () => void;
  triggerError: () => void;
  clearError: () => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'client_project_tracker_projects';

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filters & Sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [sortBy, setSortBy] = useState<SortField>('dueDate');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  // Load initial data
  const loadData = (simulateDelay = 800) => {
    setLoading(true);
    setError(null);
    setTimeout(() => {
      try {
        const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (stored) {
          setProjects(JSON.parse(stored));
        } else {
          setProjects(initialData as Project[]);
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(initialData));
        }
      } catch (err) {
        setError('Failed to load project data. Please try resetting your data.');
      } finally {
        setLoading(false);
      }
    }, simulateDelay);
  };

  useEffect(() => {
    loadData();
  }, []);

  const saveProjects = (updatedProjects: Project[]) => {
    setProjects(updatedProjects);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updatedProjects));
  };

  const addProject = (newProj: Omit<Project, 'id'>) => {
    const nextId = projects.length > 0 ? Math.max(...projects.map(p => p.id)) + 1 : 1;
    const projectWithId: Project = { ...newProj, id: nextId };
    saveProjects([projectWithId, ...projects]);
  };

  const updateProject = (updatedProj: Project) => {
    const updated = projects.map(p => p.id === updatedProj.id ? updatedProj : p);
    saveProjects(updated);
  };

  const deleteProject = (id: number) => {
    const updated = projects.filter(p => p.id !== id);
    saveProjects(updated);
  };

  const triggerReload = () => {
    loadData(1000);
  };

  const triggerError = () => {
    setError('Simulated Database Connection Timeout. Please reload projects to try again.');
  };

  const clearError = () => {
    setError(null);
  };

  // Derived state for filtering and sorting
  const filteredProjects = projects
    .filter(project => {
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        project.projectName.toLowerCase().includes(query) ||
        project.clientName.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query);
      
      const matchesStatus = statusFilter ? project.status === statusFilter : true;
      const matchesPriority = priorityFilter ? project.priority === priorityFilter : true;
      
      return matchesSearch && matchesStatus && matchesPriority;
    })
    .sort((a, b) => {
      let comparison = 0;
      
      if (sortBy === 'priority') {
        const priorityWeight = { 'High': 3, 'Medium': 2, 'Low': 1 };
        comparison = (priorityWeight[a.priority] || 0) - (priorityWeight[b.priority] || 0);
      } else if (sortBy === 'status') {
        const statusWeight = { 'Planning': 1, 'In Progress': 2, 'On Hold': 3, 'Completed': 4 };
        comparison = (statusWeight[a.status] || 0) - (statusWeight[b.status] || 0);
      } else {
        const valA = String(a[sortBy]).toLowerCase();
        const valB = String(b[sortBy]).toLowerCase();
        comparison = valA.localeCompare(valB);
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });

  return (
    <ProjectContext.Provider
      value={{
        projects,
        filteredProjects,
        loading,
        error,
        searchQuery,
        statusFilter,
        priorityFilter,
        sortBy,
        sortOrder,
        setSearchQuery,
        setStatusFilter,
        setPriorityFilter,
        setSortBy,
        setSortOrder,
        addProject,
        updateProject,
        deleteProject,
        triggerReload,
        triggerError,
        clearError,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return context;
};
