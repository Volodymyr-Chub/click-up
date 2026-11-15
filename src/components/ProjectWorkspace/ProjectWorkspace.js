import { useState } from 'react';
import CreateProjectDialog from '../CreateProjectDialog/CreateProjectDialog';
import HomePage from '../HomePage/HomePage';
import ProjectPage from '../ProjectPage/ProjectPage';
import ProjectTabs from '../ProjectTabs/ProjectTabs';
import './ProjectWorkspace.css';

const projectColors = ['#ffd21f', '#e6b800', '#f0ca55', '#c89f00', '#f5d76e'];

function ProjectWorkspace({ projects, onProjectsChange, activeProjectId, onActiveTabChange }) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const activeProject = projects.find((project) => project.id === activeProjectId);

  function selectTab(projectId) {
    onActiveTabChange(projectId);
  }

  function createProject(name) {
    if (!name) {
      return;
    }

    const project = {
      id: `${Date.now()}`,
      name,
      color: projectColors[projects.length % projectColors.length],
    };
    onProjectsChange((currentProjects) => [...currentProjects, project]);
    setIsDialogOpen(false);
    selectTab(project.id);
  }

  function closeProject(projectId) {
    onProjectsChange((currentProjects) => currentProjects.filter((project) => project.id !== projectId));
    if (activeProjectId === projectId) {
      selectTab(null);
    }
  }

  return (
    <div className="project-workspace">
      <ProjectTabs
        projects={projects}
        activeProjectId={activeProjectId}
        onSelect={selectTab}
        onCreate={() => setIsDialogOpen(true)}
        onClose={closeProject}
      />

      <div className="workspace-content">
        {activeProject ? (
          <ProjectPage project={activeProject} />
        ) : (
          <HomePage
            projects={projects}
            onCreateProject={() => setIsDialogOpen(true)}
            onSelectProject={selectTab}
          />
        )}
      </div>

      {isDialogOpen && (
        <CreateProjectDialog
          onClose={() => setIsDialogOpen(false)}
          onCreate={createProject}
        />
      )}
    </div>
  );
}

export default ProjectWorkspace;
