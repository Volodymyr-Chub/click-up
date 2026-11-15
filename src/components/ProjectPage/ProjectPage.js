import { PiShootingStarFill } from 'react-icons/pi';
import './ProjectPage.css';

function ProjectPage({ project }) {
  return (
    <section className="project-page">
      <span
        className="project-page-icon"
        aria-hidden="true"
      >
        <PiShootingStarFill />
      </span>
      <p className="home-eyebrow">PROJECT</p>
      <h1>{project.name}</h1>
      <p className="home-description">Your new project is ready for its first task.</p>
      <div className="project-empty-state">
        <span className="empty-state-icon" aria-hidden="true">＋</span>
        <strong>Start with a clean slate</strong>
        <span>Add tasks and ideas for {project.name} as you go.</span>
      </div>
    </section>
  );
}

export default ProjectPage;
