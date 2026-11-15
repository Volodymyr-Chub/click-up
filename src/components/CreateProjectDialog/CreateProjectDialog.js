import { useState } from 'react';
import { PiShootingStarFill } from 'react-icons/pi';
import './CreateProjectDialog.css';

function CreateProjectDialog({ onClose, onCreate }) {
  const [projectName, setProjectName] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const name = projectName.trim();
    if (name) {
      onCreate(name);
    }
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <div className="dialog-backdrop" onMouseDown={handleBackdropClick}>
      <form
        className="project-dialog"
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
      >
        <button
          className="dialog-close"
          type="button"
          aria-label="Close dialog"
          onClick={onClose}
        >
          ×
        </button>
        <span className="dialog-icon" aria-hidden="true"><PiShootingStarFill /></span>
        <h2 id="project-dialog-title">Create a new project</h2>
        <p>Give your project a name. You can open it from the sidebar or tab bar.</p>
        <label htmlFor="project-name">Project name</label>
        <input
          autoFocus
          id="project-name"
          maxLength={40}
          onChange={(event) => setProjectName(event.target.value)}
          placeholder="e.g. Website redesign"
          value={projectName}
        />
        <div className="dialog-actions">
          <button className="dialog-cancel" type="button" onClick={onClose}>
            Cancel
          </button>
          <button className="dialog-create" type="submit" disabled={!projectName.trim()}>
            Create project
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateProjectDialog;
