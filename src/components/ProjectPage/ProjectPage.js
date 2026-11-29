import { PiShootingStarFill } from 'react-icons/pi';
import './ProjectPage.css';

function ProjectPage({ project, language }) {
  const labels = {
    Українська: {
      eyebrow: 'ПРОЄКТ', ready: 'Твій новий проєкт готовий до першого завдання.',
      start: 'Почни з чистого аркуша', description: `Додавай завдання та ідеї для ${project.name} у міру роботи.`,
    },
    Русский: {
      eyebrow: 'ПРОЕКТ', ready: 'Твой новый проект готов к первой задаче.',
      start: 'Начни с чистого листа', description: `Добавляй задачи и идеи для проекта «${project.name}» по мере работы.`,
    },
  }[language] || {
    eyebrow: 'PROJECT', ready: 'Your new project is ready for its first task.',
    start: 'Start with a clean slate', description: `Add tasks and ideas for ${project.name} as you go.`,
  };

  return (
    <section className="project-page">
      <span
        className="project-page-icon"
        aria-hidden="true"
      >
        <PiShootingStarFill />
      </span>
      <p className="home-eyebrow">{labels.eyebrow}</p>
      <h1>{project.name}</h1>
      <p className="home-description">{labels.ready}</p>
      <div className="project-empty-state">
        <span className="empty-state-icon" aria-hidden="true">＋</span>
        <strong>{labels.start}</strong>
        <span>{labels.description}</span>
      </div>
    </section>
  );
}

export default ProjectPage;
