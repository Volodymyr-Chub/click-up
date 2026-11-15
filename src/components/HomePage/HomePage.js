import { PiShootingStarFill } from 'react-icons/pi';
import './HomePage.css';
import { FaCirclePlus } from "react-icons/fa6";

function HomePage({ projects, onCreateProject, onSelectProject }) {
  return (
    <section className="home-page">
      <div className="home-intro">
        <span className="home-sparkle" aria-hidden="true"><PiShootingStarFill /></span>
        <p className="home-eyebrow">YOUR WORKSPACE</p>
        <h1>Welcome to Home</h1>
        <p className="home-description">
          Keep your projects together and open the one you want from the tabs above.
        </p>
        <button className="create-project-button" onClick={onCreateProject}>
          <span><FaCirclePlus />
</span> Create a project
        </button>
      </div>
      {projects.length > 0 && (
        <section className="projects-section">
          <h2>Your projects</h2>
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
