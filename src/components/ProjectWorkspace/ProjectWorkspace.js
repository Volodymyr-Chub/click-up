import { useEffect, useState } from 'react';
import CreateProjectDialog from '../CreateProjectDialog/CreateProjectDialog';
import HomePage from '../HomePage/HomePage';
import ProjectPage from '../ProjectPage/ProjectPage';
import ProjectTabs from '../ProjectTabs/ProjectTabs';
import './ProjectWorkspace.css';

const projectColors = ['#ffd21f', '#e6b800', '#f0ca55', '#c89f00', '#f5d76e'];

function ProjectWorkspace({ projects, onProjectsChange, activeProjectId, onActiveTabChange, language, user }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [openProjectIds, setOpenProjectIds] = useState([]);

  const activeProject = projects.find((project) => project.id === activeProjectId);
  const openProjects = openProjectIds
    .map((projectId) => projects.find((project) => project.id === projectId))
    .filter(Boolean);

  useEffect(() => {
    if (activeProjectId !== null) {
      setOpenProjectIds((currentIds) => (
        currentIds.includes(activeProjectId)
          ? currentIds
          : [...currentIds, activeProjectId]
      ));
    }
  }, [activeProjectId]);

  function selectTab(projectId) {
    if (projectId !== null) {
      const lastOpenedAt = new Date().toISOString();
      setOpenProjectIds((currentIds) => (
        currentIds.includes(projectId)
          ? currentIds
          : [...currentIds, projectId]
      ));
      onProjectsChange((currentProjects) => currentProjects.map((project) => (
        project.id === projectId ? { ...project, lastOpenedAt } : project
      )));
    }
    onActiveTabChange(projectId);
  }

  function createProject(name) {
    if (!name) {
      return;
    }

    const createdAt = new Date().toISOString();
    const project = {
      id: `${Date.now()}`,
      name,
      color: projectColors[projects.length % projectColors.length],
      createdAt,
      lastOpenedAt: createdAt,
    };
    onProjectsChange((currentProjects) => [...currentProjects, project]);
    setOpenProjectIds((currentIds) => [...currentIds, project.id]);
    setIsDialogOpen(false);
    selectTab(project.id);
  }

  function closeProject(projectId) {
    setOpenProjectIds((currentIds) => currentIds.filter((id) => id !== projectId));
    if (activeProjectId === projectId) {
      selectTab(null);
    }
  }

  return (
    <div className="project-workspace">
      <ProjectTabs
        projects={openProjects}
        activeProjectId={activeProjectId}
        onSelect={selectTab}
        onCreate={() => setIsDialogOpen(true)}
        onClose={closeProject}
        language={language}
      />

      <div className="workspace-content">
        {activeProject ? (
          <ProjectPage project={activeProject} language={language} />
        ) : (
          <HomePage
            projects={projects}
            onCreateProject={() => setIsDialogOpen(true)}
            onSelectProject={selectTab}
            language={language}
            user={user}
          />
        )}
      </div>

      {isDialogOpen && (
        <CreateProjectDialog
          onClose={() => setIsDialogOpen(false)}
          onCreate={createProject}
          language={language}
        />
      )}
    </div>
  );
}

export default ProjectWorkspace;
