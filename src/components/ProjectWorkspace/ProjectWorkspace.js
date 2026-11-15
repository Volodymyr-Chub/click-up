import { useState } from 'react';
import CreateProjectDialog from '../CreateProjectDialog/CreateProjectDialog';
import HomePage from '../HomePage/HomePage';
import ProjectPage from '../ProjectPage/ProjectPage';
import ProjectTabs from '../ProjectTabs/ProjectTabs';
import './ProjectWorkspace.css';

const projectColors = ['#8b5cf6', '#16a085', '#ed7d3a', '#3979e8', '#db4f83'];

function ProjectWorkspace({ activeProjectId, onActiveTabChange }) {
  const [projects, setProjects] = useState([]);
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
    setProjects((currentProjects) => [...currentProjects, project]);
    setIsDialogOpen(false);
    selectTab(project.id);
  }

  function closeProject(projectId) {
    setProjects((currentProjects) => currentProjects.filter((project) => project.id !== projectId));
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
