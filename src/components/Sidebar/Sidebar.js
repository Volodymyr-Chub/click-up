import {
  LuBell,
  LuCalendarDays,
  LuFileText,
  LuFolderKanban,
  LuHouse,
  LuInbox,
  LuListTodo,
  LuSettings,
  LuSparkles,
  LuStar,
  LuTarget,
} from 'react-icons/lu';
import Profile from '../Profile/Profile';
import './Sidebar.css';

function Sidebar({
  onHomeClick,
  isHome,
  onProfileClick,
  isProfile,
  user,
  projects,
  activeProjectId,
  onProjectClick,
}) {
  const primaryItems = [
    { label: 'Inbox', Icon: LuInbox },
    { label: 'Calendar', Icon: LuCalendarDays },
    { label: 'My Tasks', Icon: LuListTodo },
    { label: 'Favorites', Icon: LuStar },
    { label: 'Notifications', Icon: LuBell },
  ];
  const workspaceItems = [
    { label: 'Docs', Icon: LuFileText },
    { label: 'Goals', Icon: LuTarget },
  ];

  return (
    <aside className="sidebar">
      <a
        className="brand"
        href="/"
        aria-label="ClickUp home"
        onClick={(event) => {
          event.preventDefault();
          onHomeClick();
        }}
      >
        <span className="brand-mark"><LuSparkles /></span>
        <span>clickup</span>
      </a>

      <nav className="primary-nav" aria-label="Main navigation">
        <button
          className={`nav-item${isHome ? ' is-active' : ''}`}
          type="button"
          onClick={onHomeClick}
          aria-current={isHome ? 'page' : undefined}
        >
          <span className="nav-icon" aria-hidden="true"><LuHouse /></span>
          <span>Home</span>
        </button>
        {primaryItems.map(({ label, Icon }) => (
          <button className="nav-item nav-item-placeholder" key={label} type="button" disabled>
            <span className="nav-icon" aria-hidden="true"><Icon /></span>
            <span>{label}</span>
          </button>
        ))}
        <p className="nav-section-label">WORKSPACE</p>
        <button className="nav-item nav-item-placeholder" type="button" disabled>
          <span className="nav-icon" aria-hidden="true"><LuFolderKanban /></span>
          <span>Projects</span>
        </button>
        {projects.map((project) => (
          <button
            className={`nav-item nav-project-item${activeProjectId === project.id ? ' is-active' : ''}`}
            key={project.id}
            type="button"
            onClick={() => onProjectClick(project.id)}
            aria-current={activeProjectId === project.id ? 'page' : undefined}
            title={project.name}
          >
            <span className="nav-project-dot" style={{ backgroundColor: project.color }} aria-hidden="true" />
            <span className="nav-project-name">{project.name}</span>
          </button>
        ))}
        {workspaceItems.map(({ label, Icon }) => (
          <button className="nav-item nav-item-placeholder" key={label} type="button" disabled>
            <span className="nav-icon" aria-hidden="true"><Icon /></span>
            <span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <button className="nav-item nav-item-placeholder" type="button" disabled>
          <span className="nav-icon" aria-hidden="true"><LuSettings /></span>
          <span>Settings</span>
        </button>
        <Profile onClick={onProfileClick} isActive={isProfile} user={user} />
      </div>
    </aside>
  );
}

export default Sidebar;
