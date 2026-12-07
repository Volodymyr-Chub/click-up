import { useEffect, useMemo, useRef, useState } from 'react';
import {
  LuActivity,
  LuArrowRight,
  LuCalendarDays,
  LuCheck,
  LuChevronDown,
  LuChevronUp,
  LuCircleCheck,
  LuClock3,
  LuFileText,
  LuFlag,
  LuFolderKanban,
  LuInbox,
  LuListTodo,
  LuPlus,
  LuSettings2,
  LuSparkles,
  LuTrash2,
  LuX,
} from 'react-icons/lu';
import { FaCirclePlus } from 'react-icons/fa6';
import { createHomeDashboardData, dashboardBlocks, projectSnapshots } from './homeDashboardData';
import './HomePage.css';

const preferencesKey = 'click-up-home-dashboard';
const defaultOrder = dashboardBlocks;

const translations = {
  English: {
    eyebrow: 'YOUR WORKSPACE',
    welcome: 'Welcome to Home',
    welcomeDescription: 'Keep your projects together and open the one you want from the tabs above.',
    createProject: 'Create a project',
    yourProjects: 'Your projects',
    morning: 'Good morning',
    datePrefix: 'Today is',
    motivation: 'Make today count. One focused step at a time.',
    assigned: 'Tasks assigned to me',
    dueToday: 'Due today',
    overdue: 'Overdue',
    completedWeek: 'Completed this week',
    recent: 'Recent',
    myTasks: 'My Tasks',
    projects: 'Projects',
    agenda: 'Agenda / Calendar',
    activity: 'Activity feed',
    customize: 'Customize',
    done: 'Done',
    newTask: 'New task',
    newDoc: 'New doc',
    newProject: 'New project',
    createDoc: 'Create a document',
    documentName: 'Document name',
    documentPlaceholder: 'e.g. Product brief',
    cancel: 'Cancel',
    save: 'Create document',
    today: 'Today',
    addTaskPlaceholder: 'Add a task for today…',
    addTask: 'Add',
    createCard: '+ Create a project',
    taskCount: 'tasks',
    emptyRecent: 'Your recently opened items will appear here.',
    emptyTasks: 'Nothing planned for today yet.',
    emptyAgenda: 'No events on this day.',
    emptyActivity: 'Team updates will show up here.',
    emptyActionTask: 'Add a task',
    emptyActionProject: 'Create a project',
    emptyActionAgenda: 'Plan a task',
    completed: 'Completed',
    high: 'High priority',
    medium: 'Medium priority',
    low: 'Low priority',
    customizeTitle: 'Customize dashboard',
    customizeHint: 'Show, hide, or drag sections to change their order.',
    show: 'Show section',
    moveUp: 'Move section up',
    moveDown: 'Move section down',
    preferencesError: 'Dashboard settings could not be saved in this browser.',
    documentAdded: 'Document added to Recent.',
    recentProject: 'Project',
    recentTask: 'Task',
    recentDocument: 'Document',
    yesterday: 'Yesterday',
    justNow: 'Just now',
    minutesAgo: (count) => `${count}m ago`,
    hoursAgo: (count) => `${count}h ago`,
    deleteTask: 'Delete task',
  },
  Українська: {
    eyebrow: 'ТВІЙ РОБОЧИЙ ПРОСТІР',
    welcome: 'Ласкаво просимо на головну',
    welcomeDescription: 'Зберігай проєкти разом і відкривай потрібний на вкладках вище.',
    createProject: 'Створити проєкт',
    yourProjects: 'Твої проєкти',
    morning: 'Доброго ранку',
    datePrefix: 'Сьогодні',
    motivation: 'Нехай сьогоднішній день буде продуктивним.',
    assigned: 'Мої завдання',
    dueToday: 'На сьогодні',
    overdue: 'Прострочені',
    completedWeek: 'Виконано цього тижня',
    recent: 'Нещодавні',
    myTasks: 'Мої завдання',
    projects: 'Проєкти',
    agenda: 'План / Календар',
    activity: 'Останні дії',
    customize: 'Налаштувати',
    done: 'Готово',
    newTask: 'Нове завдання',
    newDoc: 'Новий документ',
    newProject: 'Новий проєкт',
    createDoc: 'Створити документ',
    documentName: 'Назва документа',
    documentPlaceholder: 'Наприклад, опис продукту',
    cancel: 'Скасувати',
    save: 'Створити документ',
    today: 'Сьогодні',
    addTaskPlaceholder: 'Додай завдання на сьогодні…',
    addTask: 'Додати',
    createCard: '+ Створити проєкт',
    taskCount: 'завдань',
    emptyRecent: 'Нещодавно відкриті елементи з’являться тут.',
    emptyTasks: 'На сьогодні завдань поки немає.',
    emptyAgenda: 'На цей день подій немає.',
    emptyActivity: 'Тут з’являться оновлення команди.',
    emptyActionTask: 'Додати завдання',
    emptyActionProject: 'Створити проєкт',
    emptyActionAgenda: 'Запланувати завдання',
    completed: 'Виконано',
    high: 'Високий пріоритет',
    medium: 'Середній пріоритет',
    low: 'Низький пріоритет',
    customizeTitle: 'Налаштування панелі',
    customizeHint: 'Показуй, приховуй або перетягуй блоки, щоб змінити порядок.',
    show: 'Показати блок',
    moveUp: 'Перемістити блок вище',
    moveDown: 'Перемістити блок нижче',
    preferencesError: 'Не вдалося зберегти налаштування панелі в цьому браузері.',
    documentAdded: 'Документ додано до нещодавніх.',
    recentProject: 'Проєкт',
    recentTask: 'Завдання',
    recentDocument: 'Документ',
    yesterday: 'Учора',
    justNow: 'Щойно',
    minutesAgo: (count) => `${count} хв тому`,
    hoursAgo: (count) => `${count} год тому`,
    deleteTask: 'Видалити завдання',
  },
  Русский: {
    eyebrow: 'ТВОЁ РАБОЧЕЕ ПРОСТРАНСТВО',
    welcome: 'Добро пожаловать на главную',
    welcomeDescription: 'Храни проекты вместе и открывай нужный на вкладках выше.',
    createProject: 'Создать проект',
    yourProjects: 'Твои проекты',
    morning: 'Доброе утро',
    datePrefix: 'Сегодня',
    motivation: 'Пусть сегодняшний день будет продуктивным.',
    assigned: 'Мои задачи',
    dueToday: 'На сегодня',
    overdue: 'Просрочено',
    completedWeek: 'Выполнено за неделю',
    recent: 'Недавние',
    myTasks: 'Мои задачи',
    projects: 'Проекты',
    agenda: 'План / Календарь',
    activity: 'Последние действия',
    customize: 'Настроить',
    done: 'Готово',
    newTask: 'Новая задача',
    newDoc: 'Новый документ',
    newProject: 'Новый проект',
    createDoc: 'Создать документ',
    documentName: 'Название документа',
    documentPlaceholder: 'Например, описание продукта',
    cancel: 'Отмена',
    save: 'Создать документ',
    today: 'Сегодня',
    addTaskPlaceholder: 'Добавить задачу на сегодня…',
    addTask: 'Добавить',
    createCard: '+ Создать проект',
    taskCount: 'задач',
    emptyRecent: 'Недавно открытые элементы появятся здесь.',
    emptyTasks: 'На сегодня задач пока нет.',
    emptyAgenda: 'На этот день событий нет.',
    emptyActivity: 'Здесь появятся обновления команды.',
    emptyActionTask: 'Добавить задачу',
    emptyActionProject: 'Создать проект',
    emptyActionAgenda: 'Запланировать задачу',
    completed: 'Выполнено',
    high: 'Высокий приоритет',
    medium: 'Средний приоритет',
    low: 'Низкий приоритет',
    customizeTitle: 'Настроить панель',
    customizeHint: 'Показывай, скрывай или перетаскивай блоки, чтобы изменить порядок.',
    show: 'Показать блок',
    moveUp: 'Переместить блок выше',
    moveDown: 'Переместить блок ниже',
    preferencesError: 'Не удалось сохранить настройки панели в этом браузере.',
    documentAdded: 'Документ добавлен в недавние.',
    recentProject: 'Проект',
    recentTask: 'Задача',
    recentDocument: 'Документ',
    yesterday: 'Вчера',
    justNow: 'Только что',
    minutesAgo: (count) => `${count} мин. назад`,
    hoursAgo: (count) => `${count} ч. назад`,
    deleteTask: 'Удалить задачу',
  },
};

const blockKeys = {
  stats: 'assigned',
  recent: 'recent',
  tasks: 'myTasks',
  projects: 'projects',
  agenda: 'agenda',
  activity: 'activity',
};

function localDateKey(value) {
  const date = typeof value === 'string' ? new Date(`${value.slice(0, 10)}T00:00:00`) : new Date(value);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function startOfWeek(date) {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  result.setDate(result.getDate() - ((result.getDay() + 6) % 7));
  return result;
}

function readPreferences() {
  const defaults = {
    order: [...defaultOrder],
    visible: Object.fromEntries(dashboardBlocks.map((block) => [block, true])),
  };

  try {
    const saved = JSON.parse(localStorage.getItem(preferencesKey) || 'null');
    if (!saved || typeof saved !== 'object') return defaults;

    const savedOrder = Array.isArray(saved.order) ? saved.order : [];
    const order = [
      ...savedOrder.filter((block, index) => dashboardBlocks.includes(block) && savedOrder.indexOf(block) === index),
      ...dashboardBlocks.filter((block) => !savedOrder.includes(block)),
    ];
    const visible = Object.fromEntries(dashboardBlocks.map((block) => [
      block,
      saved.visible?.[block] !== false,
    ]));
    return { order, visible };
  } catch {
    return defaults;
  }
}

function formatAge(timestamp, now, labels, locale) {
  const date = new Date(timestamp);
  const elapsedMinutes = Math.max(0, Math.floor((now.getTime() - date.getTime()) / 60000));
  if (elapsedMinutes < 1) return labels.justNow;
  if (elapsedMinutes < 60) return labels.minutesAgo(elapsedMinutes);
  if (elapsedMinutes < 1440) return labels.hoursAgo(Math.floor(elapsedMinutes / 60));

  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);
  if (localDateKey(date) === localDateKey(yesterday)) return labels.yesterday;

  const options = { month: 'short', day: 'numeric' };
  if (date.getFullYear() !== now.getFullYear()) options.year = 'numeric';
  return new Intl.DateTimeFormat(locale, options).format(date);
}

function EmptyState({ Icon, children, action, onAction }) {
  return (
    <div className="home-empty-state">
      <Icon aria-hidden="true" />
      <p>{children}</p>
      <button type="button" className="home-empty-action" onClick={onAction}>{action}</button>
    </div>
  );
}

function HomePage({ projects, onCreateProject, onSelectProject, language, user }) {
  const t = translations[language] || translations.English;
  const locale = language === 'Українська' ? 'uk-UA' : language === 'Русский' ? 'ru-RU' : 'en-US';
  const [today] = useState(() => new Date());
  const [currentTime, setCurrentTime] = useState(() => new Date());
  const [mockData] = useState(() => createHomeDashboardData(today));
  const [tasks, setTasks] = useState(() => mockData.tasks);
  const [recentTasks, setRecentTasks] = useState([]);
  const [recentDocs, setRecentDocs] = useState([]);
  const [preferences, setPreferences] = useState(readPreferences);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(() => localDateKey(today));
  const [taskDraft, setTaskDraft] = useState('');
  const [isDocDialogOpen, setIsDocDialogOpen] = useState(false);
  const [docDraft, setDocDraft] = useState('');
  const [notice, setNotice] = useState('');
  const [draggedBlock, setDraggedBlock] = useState(null);
  const taskInputRef = useRef(null);
  const todayKey = localDateKey(today);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setIsLoading(false), 320);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const intervalId = window.setInterval(() => setCurrentTime(new Date()), 60000);
    return () => window.clearInterval(intervalId);
  }, []);

  const stats = useMemo(() => {
    const weekStart = startOfWeek(today);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 7);
    return {
      assigned: tasks.length,
      dueToday: tasks.filter((task) => !task.completedAt && localDateKey(task.dueDate) === todayKey).length,
      overdue: tasks.filter((task) => !task.completedAt && localDateKey(task.dueDate) < todayKey).length,
      completedWeek: tasks.filter((task) => {
        if (!task.completedAt) return false;
        const completedAt = new Date(task.completedAt);
        return completedAt >= weekStart && completedAt < weekEnd;
      }).length,
    };
  }, [tasks, today, todayKey]);

  const recentItems = useMemo(() => {
    const projectItems = projects.map((project) => ({
      id: `recent-project-${project.id}`,
      type: 'project',
      title: project.name,
      projectId: project.id,
      openedAt: project.lastOpenedAt || project.createdAt || currentTime.toISOString(),
    }));
    return [...projectItems, ...mockData.recent, ...recentTasks, ...recentDocs]
      .sort((first, second) => new Date(second.openedAt).getTime() - new Date(first.openedAt).getTime());
  }, [projects, mockData, recentTasks, recentDocs, currentTime]);

  const weekDays = useMemo(() => {
    const monday = startOfWeek(today);
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      return date;
    });
  }, [today]);

  const todayTasks = tasks
    .filter((task) => localDateKey(task.dueDate) === todayKey)
    .sort((first, second) => Number(Boolean(first.completedAt)) - Number(Boolean(second.completedAt)));
  const selectedEvents = mockData.events.filter((event) => event.date === selectedDate);

  function persistPreferences(next) {
    setPreferences(next);
    try {
      localStorage.setItem(preferencesKey, JSON.stringify(next));
    } catch {
      setNotice(t.preferencesError);
    }
  }

  function toggleBlock(block) {
    persistPreferences({
      ...preferences,
      visible: { ...preferences.visible, [block]: !preferences.visible[block] },
    });
  }

  function moveBlock(block, offset) {
    const currentIndex = preferences.order.indexOf(block);
    const nextIndex = currentIndex + offset;
    if (nextIndex < 0 || nextIndex >= preferences.order.length) return;
    const order = [...preferences.order];
    [order[currentIndex], order[nextIndex]] = [order[nextIndex], order[currentIndex]];
    persistPreferences({ ...preferences, order });
  }

  function handleDrop(event, targetBlock) {
    event.preventDefault();
    if (!draggedBlock || draggedBlock === targetBlock) return;
    const order = [...preferences.order];
    const from = order.indexOf(draggedBlock);
    const to = order.indexOf(targetBlock);
    order.splice(from, 1);
    order.splice(to, 0, draggedBlock);
    persistPreferences({ ...preferences, order });
    setDraggedBlock(null);
  }

  function focusTaskComposer() {
    if (!preferences.visible.tasks) {
      persistPreferences({ ...preferences, visible: { ...preferences.visible, tasks: true } });
    }
    window.setTimeout(() => {
      taskInputRef.current?.focus();
      taskInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 0);
  }

  function addTask(event) {
    event.preventDefault();
    const title = taskDraft.trim();
    if (!title) return;
    const createdAt = new Date().toISOString();
    const id = `home-task-${Date.now()}-${Math.random()}`;
    setTasks((currentTasks) => [{
      id,
      title,
      dueDate: todayKey,
      priority: 'medium',
      createdAt,
    }, ...currentTasks]);
    setRecentTasks((currentTasks) => [
      { id: `recent-${id}`, taskId: id, type: 'task', title, openedAt: createdAt },
      ...currentTasks,
    ]);
    setTaskDraft('');
  }

  function toggleTask(id) {
    setTasks((currentTasks) => currentTasks.map((task) => {
      if (task.id !== id) return task;
      return task.completedAt
        ? { ...task, completedAt: undefined }
        : { ...task, completedAt: new Date().toISOString() };
    }));
  }

  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
    setRecentTasks((currentTasks) => currentTasks.filter((item) => item.taskId !== id));
  }

  function addDocument(event) {
    event.preventDefault();
    const title = docDraft.trim();
    if (!title) return;
    setRecentDocs((currentDocs) => [
      { id: `recent-doc-${Date.now()}`, type: 'document', title, openedAt: new Date().toISOString() },
      ...currentDocs,
    ]);
    setDocDraft('');
    setIsDocDialogOpen(false);
    setNotice(t.documentAdded);
  }

  function renderStats() {
    const items = [
      { id: 'assigned', label: t.assigned, value: stats.assigned, Icon: LuListTodo },
      { id: 'dueToday', label: t.dueToday, value: stats.dueToday, Icon: LuCalendarDays },
      { id: 'overdue', label: t.overdue, value: stats.overdue, Icon: LuClock3 },
      { id: 'completedWeek', label: t.completedWeek, value: stats.completedWeek, Icon: LuCircleCheck },
    ];
    return (
      <div className="home-stat-grid">
        {items.map(({ id, label, value, Icon }) => (
          <article className={`home-stat-card${id === 'overdue' ? ' is-overdue' : id === 'completedWeek' ? ' is-success' : ''}`} key={id}>
            <span className="home-stat-icon"><Icon aria-hidden="true" /></span>
            <strong>{value}</strong>
            <span className="home-stat-label">{label}</span>
          </article>
        ))}
      </div>
    );
  }

  function renderRecent() {
    if (!recentItems.length) {
      return <EmptyState Icon={LuInbox} action={t.emptyActionProject} onAction={onCreateProject}>{t.emptyRecent}</EmptyState>;
    }
    return (
      <div className="home-recent-list">
        {recentItems.map((item) => {
          const Icon = item.type === 'project' ? LuFolderKanban : item.type === 'task' ? LuListTodo : LuFileText;
          const content = (
            <>
              <span className="home-recent-icon"><Icon aria-hidden="true" /></span>
              <span className="home-recent-copy">
                <span className="home-recent-type">{t[`recent${item.type[0].toUpperCase()}${item.type.slice(1)}`]}</span>
                <strong>{item.title}</strong>
                <span className="home-recent-time"><LuClock3 aria-hidden="true" />{formatAge(item.openedAt, currentTime, t, locale)}</span>
              </span>
              {item.type === 'project' && <LuArrowRight className="home-recent-arrow" aria-hidden="true" />}
            </>
          );
          return item.type === 'project' ? (
            <button type="button" className="home-recent-card" key={item.id} onClick={() => onSelectProject(item.projectId)}>
              {content}
            </button>
          ) : (
            <article className="home-recent-card" key={item.id}>{content}</article>
          );
        })}
      </div>
    );
  }

  function renderTasks() {
    return (
      <>
        <form className="home-task-composer" onSubmit={addTask}>
          <LuPlus aria-hidden="true" />
          <input
            ref={taskInputRef}
            value={taskDraft}
            onChange={(event) => setTaskDraft(event.target.value)}
            placeholder={t.addTaskPlaceholder}
            aria-label={t.addTaskPlaceholder}
          />
          <button type="submit" disabled={!taskDraft.trim()}>{t.addTask}</button>
        </form>
        {todayTasks.length ? (
          <ul className="home-task-list">
            {todayTasks.map((task) => (
              <li className={`home-task-row${task.completedAt ? ' is-completed' : ''}`} key={task.id}>
                <button
                  type="button"
                  className="home-task-check"
                  aria-label={task.completedAt ? `${t.completed}: ${task.title}` : `Complete: ${task.title}`}
                  aria-pressed={Boolean(task.completedAt)}
                  onClick={() => toggleTask(task.id)}
                >
                  {task.completedAt && <LuCheck aria-hidden="true" />}
                </button>
                <span className="home-task-title">{task.title}</span>
                <span className={`home-task-priority priority-${task.priority}`} title={t[task.priority]}>
                  <LuFlag aria-hidden="true" />
                  <span>{t[task.priority]}</span>
                </span>
                <time dateTime={task.dueDate}>{t.today}</time>
                {task.completedAt && (
                  <button
                    type="button"
                    className="home-task-delete"
                    aria-label={`${t.deleteTask}: ${task.title}`}
                    title={t.deleteTask}
                    onClick={() => deleteTask(task.id)}
                  >
                    <LuTrash2 aria-hidden="true" />
                  </button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState Icon={LuListTodo} action={t.emptyActionTask} onAction={focusTaskComposer}>{t.emptyTasks}</EmptyState>
        )}
      </>
    );
  }

  function renderProjects() {
    return (
      <div className="home-project-grid">
        <button type="button" className="home-project-create" onClick={onCreateProject}>
          <span className="home-project-create-icon"><FaCirclePlus aria-hidden="true" /></span>
          <span>{t.createCard}</span>
        </button>
        {projects.map((project, index) => {
          const snapshot = projectSnapshots[index % projectSnapshots.length];
          return (
            <button
              type="button"
              className="home-project-card"
              key={project.id}
              onClick={() => onSelectProject(project.id)}
            >
              <span className="home-project-card-heading">
                <span className="home-project-color" style={{ backgroundColor: project.color }} />
                <strong>{project.name}</strong>
                <LuArrowRight aria-hidden="true" />
              </span>
              <span className="home-project-progress-label">
                <span>{snapshot.progress}% complete</span>
                <span>{snapshot.tasks} {t.taskCount}</span>
              </span>
              <span className="home-project-progress"><span style={{ width: `${snapshot.progress}%` }} /></span>
              <span className="home-project-members" aria-label="Project members">
                {snapshot.members.map((member) => <span key={member}>{member}</span>)}
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  function renderAgenda() {
    const eventsByDate = new Set(mockData.events.map((event) => event.date));
    return (
      <div className="home-agenda-layout">
        <div className="home-week-calendar" aria-label={t.agenda}>
          {weekDays.map((date) => {
            const key = localDateKey(date);
            return (
              <button
                type="button"
                className={`home-week-day${key === selectedDate ? ' is-selected' : ''}${key === todayKey ? ' is-today' : ''}`}
                key={key}
                aria-pressed={key === selectedDate}
                onClick={() => setSelectedDate(key)}
              >
                <span>{new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(date)}</span>
                <strong>{date.getDate()}</strong>
                {eventsByDate.has(key) && <i aria-hidden="true" />}
              </button>
            );
          })}
        </div>
        <div className="home-event-list">
          {selectedEvents.length ? selectedEvents.map((event) => (
            <article className="home-event-row" key={event.id}>
              <time>{event.time}</time>
              <span className="home-event-marker" />
              <span>
                <strong>{event.title}</strong>
                <small>{event.project}</small>
              </span>
            </article>
          )) : (
            <EmptyState Icon={LuCalendarDays} action={t.emptyActionAgenda} onAction={focusTaskComposer}>{t.emptyAgenda}</EmptyState>
          )}
        </div>
      </div>
    );
  }

  function renderActivity() {
    if (!mockData.activity.length) {
      return <EmptyState Icon={LuActivity} action={t.emptyActionProject} onAction={onCreateProject}>{t.emptyActivity}</EmptyState>;
    }
    return (
      <ul className="home-activity-list">
        {mockData.activity.map((item) => (
          <li className="home-activity-row" key={item.id}>
            <span className="home-activity-avatar">{item.initials}</span>
            <p><strong>{item.person}</strong> {item.action} <b>{item.target}</b></p>
            <time>{formatAge(item.createdAt, currentTime, t, locale)}</time>
          </li>
        ))}
      </ul>
    );
  }

  function renderBlock(block) {
    if (isLoading) {
      return block === 'stats'
        ? <div className="home-stat-grid" aria-hidden="true">{Array.from({ length: 4 }, (_, index) => <div className="home-skeleton home-stat-skeleton" key={index} />)}</div>
        : <div className="home-skeleton home-panel-skeleton" aria-hidden="true" />;
    }
    switch (block) {
      case 'stats': return renderStats();
      case 'recent': return renderRecent();
      case 'tasks': return renderTasks();
      case 'projects': return renderProjects();
      case 'agenda': return renderAgenda();
      case 'activity': return renderActivity();
      default: return null;
    }
  }

  if (projects.length === 0) {
    return (
      <section className="home-page">
        <div className="home-intro">
          <span className="home-sparkle" aria-hidden="true"><LuSparkles /></span>
          <p className="home-eyebrow">{t.eyebrow}</p>
          <h1>{t.welcome}</h1>
          <p className="home-description">{t.welcomeDescription}</p>
          <button className="create-project-button" type="button" onClick={onCreateProject}>
            <span><FaCirclePlus aria-hidden="true" /></span> {t.createProject}
          </button>
        </div>
      </section>
    );
  }

  const blockTitles = Object.fromEntries(dashboardBlocks.map((block) => [block, t[blockKeys[block]]]));
  const greetingName = user?.name?.trim() || 'vova';
  const formattedDate = new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(currentTime);
  const formattedTime = new Intl.DateTimeFormat(locale, {
    hour: 'numeric',
    minute: '2-digit',
  }).format(currentTime);

  return (
    <section className="home-page home-dashboard">
      <header className="home-dashboard-header">
        <div className="home-dashboard-greeting">
          <p className="home-eyebrow">{t.eyebrow}</p>
          <h1>{t.morning}, {greetingName}</h1>
          <p className="home-dashboard-date">
            {t.datePrefix} {formattedDate} <span>·</span> <time dateTime={currentTime.toISOString()}>{formattedTime}</time>
            <span>·</span> {t.motivation}
          </p>
        </div>
        <div className="home-dashboard-toolbar">
          <button
            type="button"
            className={`home-customize-button${isCustomizeOpen ? ' is-active' : ''}`}
            aria-expanded={isCustomizeOpen}
            onClick={() => setIsCustomizeOpen((open) => !open)}
          >
            <LuSettings2 aria-hidden="true" />{isCustomizeOpen ? t.done : t.customize}
          </button>
          <button type="button" className="home-quick-action is-primary" onClick={focusTaskComposer}>
            <LuPlus aria-hidden="true" />{t.newTask}
          </button>
          <button type="button" className="home-quick-action" onClick={() => setIsDocDialogOpen(true)}>
            <LuFileText aria-hidden="true" />{t.newDoc}
          </button>
          <button type="button" className="home-quick-action" onClick={onCreateProject}>
            <LuFolderKanban aria-hidden="true" />{t.newProject}
          </button>
        </div>
      </header>

      {notice && <p className="home-dashboard-notice" role="status">{notice}</p>}

      {isCustomizeOpen && (
        <section className="home-customize-panel" aria-label={t.customizeTitle}>
          <div className="home-customize-heading">
            <div>
              <h2>{t.customizeTitle}</h2>
              <p>{t.customizeHint}</p>
            </div>
            <button type="button" className="home-icon-button" aria-label={t.done} onClick={() => setIsCustomizeOpen(false)}>
              <LuX aria-hidden="true" />
            </button>
          </div>
          <div className="home-customize-list">
            {preferences.order.map((block, index) => (
              <div
                className={`home-customize-row${draggedBlock === block ? ' is-dragging' : ''}`}
                key={block}
                draggable
                onDragStart={(event) => {
                  setDraggedBlock(block);
                  event.dataTransfer.effectAllowed = 'move';
                  event.dataTransfer.setData('text/plain', block);
                }}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => handleDrop(event, block)}
                onDragEnd={() => setDraggedBlock(null)}
              >
                <span className="home-drag-handle" aria-hidden="true">⋮⋮</span>
                <label>
                  <input type="checkbox" checked={preferences.visible[block]} onChange={() => toggleBlock(block)} />
                  <span>{blockTitles[block]}</span>
                </label>
                <div className="home-order-controls">
                  <button type="button" className="home-icon-button" aria-label={t.moveUp} disabled={index === 0} onClick={() => moveBlock(block, -1)}>
                    <LuChevronUp aria-hidden="true" />
                  </button>
                  <button type="button" className="home-icon-button" aria-label={t.moveDown} disabled={index === preferences.order.length - 1} onClick={() => moveBlock(block, 1)}>
                    <LuChevronDown aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="home-dashboard-blocks">
        {preferences.order.filter((block) => preferences.visible[block]).map((block) => (
          <section
            className={`home-dashboard-block home-dashboard-block-${block}`}
            key={block}
            aria-label={blockTitles[block]}
          >
            {block !== 'stats' && (
              <div className="home-block-heading">
                <h2>{blockTitles[block]}</h2>
                {block === 'tasks' && <span>{t.today}</span>}
              </div>
            )}
            {renderBlock(block)}
          </section>
        ))}
      </div>

      {isDocDialogOpen && (
        <div className="home-dialog-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setIsDocDialogOpen(false);
        }}>
          <form className="home-doc-dialog" role="dialog" aria-modal="true" aria-labelledby="home-doc-title" onSubmit={addDocument}>
            <button type="button" className="home-icon-button home-dialog-close" aria-label={t.cancel} onClick={() => setIsDocDialogOpen(false)}>
              <LuX aria-hidden="true" />
            </button>
            <span className="home-dialog-icon"><LuFileText aria-hidden="true" /></span>
            <h2 id="home-doc-title">{t.createDoc}</h2>
            <label htmlFor="home-doc-name">{t.documentName}</label>
            <input id="home-doc-name" value={docDraft} onChange={(event) => setDocDraft(event.target.value)} placeholder={t.documentPlaceholder} autoFocus />
            <div className="home-dialog-actions">
              <button type="button" className="home-dialog-secondary" onClick={() => setIsDocDialogOpen(false)}>{t.cancel}</button>
              <button type="submit" className="home-dialog-primary" disabled={!docDraft.trim()}>{t.save}</button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}

export default HomePage;
