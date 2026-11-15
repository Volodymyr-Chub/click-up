import { FaCirclePlus } from 'react-icons/fa6';
import { FaHome } from 'react-icons/fa';
import './ProjectTabs.css';

function ProjectTabs({ projects, activeProjectId, onSelect, onCreate, onClose }) {
  function handleTabKeyDown(event, projectId) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(projectId);
    }
  }

  return (
    <div className="project-tabs-bar" role="tablist" aria-label="Workspace tabs">
      <button
        className={`project-tab home-tab${activeProjectId === null ? ' is-active' : ''}`}
        onClick={() => onSelect(null)}
        role="tab"
        aria-selected={activeProjectId === null}
      >
        <span className="tab-home-icon" aria-hidden="true"><FaHome /></span>
        <span>Home</span>
      </button>
      {projects.map((project) => (
        <div
          className={`project-tab${activeProjectId === project.id ? ' is-active' : ''}`}
          key={project.id}
          style={{ '--project-color': project.color }}
          onClick={() => onSelect(project.id)}
          onKeyDown={(event) => handleTabKeyDown(event, project.id)}
          role="tab"
          tabIndex={0}
          aria-selected={activeProjectId === project.id}
        >
          <span className="project-tab-dot" aria-hidden="true" />
          <span className="project-tab-name">{project.name}</span>
          <button
            className="close-project"
            type="button"
            aria-label={`Close ${project.name}`}
            onClick={(event) => {
              event.stopPropagation();
              onClose(project.id);
            }}
          >
            ×
          </button>
        </div>
      ))}
      <button
        className="add-project-tab"
        onClick={onCreate}
        aria-label="Create new project"
        title="Create new project"
      >
        <FaCirclePlus />
      </button>
    </div>
  );
}

export default ProjectTabs;
