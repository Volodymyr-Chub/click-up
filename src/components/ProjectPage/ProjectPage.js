import './ProjectPage.css';

function ProjectPage({ project }) {
  return (
    <section className="project-page">
      <span
        className="project-page-icon"
        style={{ backgroundColor: `${project.color}18`, color: project.color }}
        aria-hidden="true"
      >
        ✳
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
