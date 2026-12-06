import { useMemo, useState } from 'react';
import { LuCheck, LuCircle, LuListTodo, LuPlus, LuTrash2 } from 'react-icons/lu';
import './MyTasksPage.css';

const storageKey = 'click-up-my-tasks';

function readTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function MyTasksPage({ language }) {
  const [tasks, setTasks] = useState(readTasks);
  const [draft, setDraft] = useState('');
  const [filter, setFilter] = useState('all');
  const isUkrainian = language === 'РЈРєСЂР°С—РЅСЃСЊРєР°';
  const labels = isUkrainian
    ? { title: 'Мої завдання', description: 'Зберіть особисті справи в одному місці.', placeholder: 'Напишіть нове завдання…', add: 'Додати', all: 'Усі', open: 'Активні', done: 'Виконані', empty: 'Поки що завдань немає', clear: 'Очистити виконані', today: 'Сьогодні' }
    : { title: 'My Tasks', description: 'Keep your personal to-dos in one place.', placeholder: 'Write a task…', add: 'Add task', all: 'All', open: 'Open', done: 'Completed', empty: 'No tasks here yet', clear: 'Clear completed', today: 'Today' };

  function updateTasks(next) {
    setTasks(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* Tasks remain available for this session. */ }
  }

  function addTask(event) {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    updateTasks([{ id: `${Date.now()}-${Math.random()}`, title, completed: false, createdAt: new Date().toISOString() }, ...tasks]);
    setDraft('');
  }

  function toggleTask(id) {
    updateTasks(tasks.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
  }

  function removeTask(id) {
    updateTasks(tasks.filter((task) => task.id !== id));
  }

  const visibleTasks = useMemo(() => tasks.filter((task) => (
    filter === 'open' ? !task.completed : filter === 'done' ? task.completed : true
  )), [filter, tasks]);

  return (
    <section className="my-tasks-page">
      <header className="my-tasks-header">
        <div>
          <p className="my-tasks-eyebrow">{labels.today}</p>
          <h1>{labels.title}</h1>
          <p className="my-tasks-description">{labels.description}</p>
        </div>
        <div className="my-tasks-count"><LuListTodo aria-hidden="true" /><span>{tasks.filter((task) => !task.completed).length}</span></div>
      </header>

      <form className="my-tasks-add" onSubmit={addTask}>
        <LuPlus aria-hidden="true" />
        <input aria-label={labels.placeholder} value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={labels.placeholder} />
        <button type="submit" disabled={!draft.trim()}>{labels.add}</button>
      </form>

      <div className="my-tasks-toolbar" role="tablist" aria-label={labels.title}>
        {[['all', labels.all], ['open', labels.open], ['done', labels.done]].map(([value, label]) => (
          <button key={value} type="button" role="tab" aria-selected={filter === value} className={filter === value ? 'is-active' : ''} onClick={() => setFilter(value)}>{label}</button>
        ))}
        {tasks.some((task) => task.completed) && <button className="my-tasks-clear" type="button" onClick={() => updateTasks(tasks.filter((task) => !task.completed))}><LuTrash2 aria-hidden="true" />{labels.clear}</button>}
      </div>

      <div className="my-tasks-list">
        {visibleTasks.length ? visibleTasks.map((task) => (
          <div className={`my-task-row${task.completed ? ' is-completed' : ''}`} key={task.id}>
            <button type="button" className="my-task-check" aria-label={task.completed ? labels.open : labels.done} aria-pressed={task.completed} onClick={() => toggleTask(task.id)}>{task.completed ? <LuCheck /> : <LuCircle />}</button>
            <span className="my-task-title">{task.title}</span>
            <button type="button" className="my-task-delete" aria-label={`Delete ${task.title}`} onClick={() => removeTask(task.id)}><LuTrash2 /></button>
          </div>
        )) : (
          <div className="my-tasks-empty"><LuListTodo aria-hidden="true" /><p>{labels.empty}</p></div>
        )}
      </div>
    </section>
  );
}

export default MyTasksPage;
