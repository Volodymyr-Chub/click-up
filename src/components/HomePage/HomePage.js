import { PiShootingStarFill } from 'react-icons/pi';
import './HomePage.css';
import { FaCirclePlus } from "react-icons/fa6";

function HomePage({ projects, onCreateProject, onSelectProject, language }) {
  const translations = {
    English: {
      eyebrow: 'YOUR WORKSPACE',
      title: 'Welcome to Home',
      description: 'Keep your projects together and open the one you want from the tabs above.',
      create: 'Create a project',
      projects: 'Your projects',
    },
    Українська: {
      eyebrow: 'ТВІЙ РОБОЧИЙ ПРОСТІР',
      title: 'Ласкаво просимо на головну',
      description: 'Зберігай проєкти разом і відкривай потрібний на вкладках вище.',
      create: 'Створити проєкт',
      projects: 'Твої проєкти',
    },
    Русский: {
      eyebrow: 'ТВОЁ РАБОЧЕЕ ПРОСТРАНСТВО',
      title: 'Добро пожаловать на главную',
      description: 'Храни проекты вместе и открывай нужный во вкладках выше.',
      create: 'Создать проект',
      projects: 'Твои проекты',
    },
  };
  const t = translations[language] || translations.English;

  return (
    <section className="home-page">
      <div className="home-intro">
        <span className="home-sparkle" aria-hidden="true"><PiShootingStarFill /></span>
        <p className="home-eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <p className="home-description">
          {t.description}
        </p>
        <button className="create-project-button" onClick={onCreateProject}>
          <span><FaCirclePlus />
</span> {t.create}
        </button>
      </div>
      {projects.length > 0 && (
        <section className="projects-section">
          <h2>{t.projects}</h2>
          <div className="project-cards">
            {projects.map((project) => (
              <button
                className="project-card"
                key={project.id}
                onClick={() => onSelectProject(project.id)}
              >
                <span className="project-card-color" style={{ backgroundColor: project.color }} />
                <span>{project.name}</span>
                <span className="project-card-arrow" aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}

export default HomePage;
