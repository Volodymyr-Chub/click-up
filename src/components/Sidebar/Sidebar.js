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
  onProjectsClick,
  isProjects,
  onInboxClick,
  isInbox,
  onCalendarClick,
  isCalendar,
  onMyTasksClick,
  isMyTasks,
  onProfileClick,
  isProfile,
  onSettingsClick,
  isSettings,
  language,
  user,
  projects,
  activeProjectId,
  onProjectClick,
}) {
  const labels = language === 'Українська'
    ? {
      Inbox: 'Вхідні',
      Calendar: 'Календар',
      MyTasks: 'Мої завдання',
      Favorites: 'Обране',
      Notifications: 'Сповіщення',
      workspace: 'РОБОЧИЙ ПРОСТІР',
      Projects: 'Проєкти',
      Docs: 'Документи',
      Objectives: 'Цілі',
      Settings: 'Налаштування',
      Home: 'Головна',
    }
    : language === 'Русский'
      ? {
        Inbox: 'Входящие',
        Calendar: 'Календарь',
        MyTasks: 'Мои задачи',
        Favorites: 'Избранное',
        Notifications: 'Уведомления',
        workspace: 'РАБОЧЕЕ ПРОСТРАНСТВО',
        Projects: 'Проекты',
        Docs: 'Документы',
        Objectives: 'Цели',
        Settings: 'Настройки',
        Home: 'Главная',
      }
      : null;
  const primaryItems = [
    { label: labels?.Inbox || 'Inbox', Icon: LuInbox, onClick: onInboxClick, active: isInbox },
    { label: labels?.Calendar || 'Calendar', Icon: LuCalendarDays, onClick: onCalendarClick, active: isCalendar },
    { label: labels?.MyTasks || 'My Tasks', Icon: LuListTodo, onClick: onMyTasksClick, active: isMyTasks },
    { label: labels?.Favorites || 'Favorites', Icon: LuStar },
    { label: labels?.Notifications || 'Notifications', Icon: LuBell },
  ];
  const workspaceItems = [
    { label: labels?.Docs || 'Docs', Icon: LuFileText },
    { label: labels?.Objectives || 'Objectives', Icon: LuTarget },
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
          <span>{labels?.Home || 'Home'}</span>
        </button>
        {primaryItems.map(({ label, Icon, onClick, active }) => (
          <button
            className={`nav-item${active ? ' is-active' : !onClick ? ' nav-item-placeholder' : ''}`}
            key={label}
            type="button"
            disabled={!onClick}
            onClick={onClick}
            aria-current={active ? 'page' : undefined}
          >
            <span className="nav-icon" aria-hidden="true"><Icon /></span>
            <span>{label}</span>
          </button>
        ))}
        <p className="nav-section-label">{labels?.workspace || 'WORKSPACE'}</p>
        <button
          className={`nav-item${isProjects ? ' is-active' : ''}`}
          type="button"
          onClick={onProjectsClick}
          aria-current={isProjects ? 'page' : undefined}
        >
          <span className="nav-icon" aria-hidden="true"><LuFolderKanban /></span>
          <span>{labels?.Projects || 'Projects'}</span>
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
        <button
          className={`nav-item${isSettings ? ' is-active' : ''}`}
          type="button"
          onClick={onSettingsClick}
          aria-current={isSettings ? 'page' : undefined}
        >
          <span className="nav-icon" aria-hidden="true"><LuSettings /></span>
          <span>{labels?.Settings || 'Settings'}</span>
        </button>
        <Profile onClick={onProfileClick} isActive={isProfile} user={user} />
      </div>
    </aside>
  );
}

export default Sidebar;
