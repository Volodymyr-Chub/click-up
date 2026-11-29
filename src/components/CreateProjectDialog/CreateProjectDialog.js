import { useState } from 'react';
import { PiShootingStarFill } from 'react-icons/pi';
import './CreateProjectDialog.css';

function CreateProjectDialog({ onClose, onCreate, language }) {
  const [projectName, setProjectName] = useState('');
  const labels = {
    Українська: {
      close: 'Закрити діалог', title: 'Створити новий проєкт', description: 'Дай проєкту назву. Його можна буде відкрити на бічній панелі або у вкладках.',
      name: 'Назва проєкту', placeholder: 'наприклад, Редизайн сайту', cancel: 'Скасувати', create: 'Створити проєкт',
    },
    Русский: {
      close: 'Закрыть диалог', title: 'Создать новый проект', description: 'Дай проекту название. Его можно будет открыть на боковой панели или во вкладках.',
      name: 'Название проекта', placeholder: 'например, Редизайн сайта', cancel: 'Отмена', create: 'Создать проект',
    },
  }[language] || {
    close: 'Close dialog', title: 'Create a new project', description: 'Give your project a name. You can open it from the sidebar or tab bar.',
    name: 'Project name', placeholder: 'e.g. Website redesign', cancel: 'Cancel', create: 'Create project',
  };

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
          aria-label={labels.close}
          onClick={onClose}
        >
          ×
        </button>
        <span className="dialog-icon" aria-hidden="true"><PiShootingStarFill /></span>
        <h2 id="project-dialog-title">{labels.title}</h2>
        <p>{labels.description}</p>
        <label htmlFor="project-name">{labels.name}</label>
        <input
          autoFocus
          id="project-name"
          maxLength={40}
          onChange={(event) => setProjectName(event.target.value)}
          placeholder={labels.placeholder}
          value={projectName}
        />
        <div className="dialog-actions">
          <button className="dialog-cancel" type="button" onClick={onClose}>
            {labels.cancel}
          </button>
          <button className="dialog-create" type="submit" disabled={!projectName.trim()}>
            {labels.create}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateProjectDialog;
