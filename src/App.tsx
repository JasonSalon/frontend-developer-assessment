import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { ProjectProvider, useProjects } from './context/ProjectContext';
import type { Project } from './context/ProjectContext';
import { DashboardStats, FiltersBar, ProjectCard, ProjectFormModal, DeleteConfirmModal, ProjectDetailsModal, LoadingState, EmptyState, ErrorState } from './features/projects';
import './App.css';

const DashboardContent: React.FC = () => {
  const {
    filteredProjects,
    loading,
    error,
    searchQuery,
    statusFilter,
    priorityFilter,
    clearError,
    setSearchQuery,
    setStatusFilter,
    setPriorityFilter,
    deleteProject,
  } = useProjects();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingProject, setDeletingProject] = useState<Project | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [detailsProject, setDetailsProject] = useState<Project | null>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as 'light' | 'dark') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleEditClick = (project: Project) => {
    setEditingProject(project);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (project: Project) => {
    setDeletingProject(project);
    setIsDeleteModalOpen(true);
  };

  const handleViewDetailsClick = (project: Project) => {
    setDetailsProject(project);
    setIsDetailsModalOpen(true);
  };

  const handleCloseDetailsModal = () => {
    setIsDetailsModalOpen(false);
    setDetailsProject(null);
  };

  const handleConfirmDelete = () => {
    if (deletingProject) {
      deleteProject(deletingProject.id);
      setIsDeleteModalOpen(false);
      setDeletingProject(null);
    }
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeletingProject(null);
  };

  const handleAddClick = () => {
    setEditingProject(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProject(null);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setStatusFilter('');
    setPriorityFilter('');
  };

  const isFiltered = searchQuery !== '' || statusFilter !== '' || priorityFilter !== '';

  return (
    <div className="appContainer">
      <header className="header">
        <div className="brand">
          <h1 className="title">Client Project Tracker</h1>
          <p className="subtitle">Digital Agency Project Management Dashboard</p>
        </div>
        <button 
          onClick={toggleTheme} 
          className="themeToggle"
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </header>

      {error ? (
        <ErrorState message={error} onRetry={clearError} />
      ) : (
        <>
          <section className="statsSection">
            <DashboardStats />
          </section>

          <section className="mainContent">
            <FiltersBar onAddClick={handleAddClick} />

            {loading ? (
              <LoadingState />
            ) : filteredProjects.length === 0 ? (
              <EmptyState 
                isSearch={isFiltered} 
                onClearFilters={handleClearFilters}
                onAddClick={handleAddClick}
              />
            ) : (
              <>
                <div className="gridHeader">
                  <span className="resultCount">
                    Showing {filteredProjects.length} of {filteredProjects.length === 1 ? '1 project' : `${filteredProjects.length} projects`}
                  </span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                  {filteredProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      onEdit={handleEditClick}
                      onDelete={handleDeleteClick}
                      onViewDetails={handleViewDetailsClick}
                    />
                  ))}
                </div>
              </>
            )}
          </section>
        </>
      )}

      <footer className="footer">
        <div>&copy; {new Date().getFullYear()} Client Project Tracker. All rights reserved.</div>
        <div className="footerLinks">
          <a href="#readme">Documentation</a>
          <a href="#github">Repository</a>
          <a href="#privacy">Privacy Policy</a>
        </div>
      </footer>

      <ProjectFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        projectToEdit={editingProject}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
        project={deletingProject}
      />

      <ProjectDetailsModal
        isOpen={isDetailsModalOpen}
        onClose={handleCloseDetailsModal}
        project={detailsProject}
        onEdit={() => {
          if (detailsProject) {
            setEditingProject(detailsProject);
            setIsModalOpen(true);
            setIsDetailsModalOpen(false);
          }
        }}
        onDelete={() => {
          if (detailsProject) {
            setDeletingProject(detailsProject);
            setIsDeleteModalOpen(true);
            setIsDetailsModalOpen(false);
          }
        }}
      />
    </div>
  );
};

function App() {
  return (
    <ProjectProvider>
      <DashboardContent />
    </ProjectProvider>
  );
}

export default App;
