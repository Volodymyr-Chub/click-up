import { FaCirclePlus } from 'react-icons/fa6';
import { FaHome } from 'react-icons/fa';
import './ProjectTabs.css';

function ProjectTabs({ projects, activeProjectId, onSelect, onCreate, onClose, language }) {
  const labels = {
    Українська: { home: 'Головна', close: 'Закрити', create: 'Створити новий проєкт', workspace: 'Вкладки робочого простору' },
    Русский: { home: 'Главная', close: 'Закрыть', create: 'Создать новый проект', workspace: 'Вкладки рабочего пространства' },
  }[language] || { home: 'Home', close: 'Close', create: 'Create new project', workspace: 'Workspace tabs' };

  function handleTabKeyDown(event, projectId) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(projectId);
    }
  }

  return (
    <div className="project-tabs-bar" role="tablist" aria-label={labels.workspace}>
      <button
        className={`project-tab home-tab${activeProjectId === null ? ' is-active' : ''}`}
        onClick={() => onSelect(null)}
        role="tab"
        aria-selected={activeProjectId === null}
      >
        <span className="tab-home-icon" aria-hidden="true"><FaHome /></span>
        <span>{labels.home}</span>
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
            aria-label={`${labels.close} ${project.name}`}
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
        aria-label={labels.create}
        title={labels.create}
      >
        <FaCirclePlus />
      </button>
    </div>
  );
}

export default ProjectTabs;
