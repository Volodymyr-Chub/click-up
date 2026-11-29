import { useState } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProjectWorkspace from './ProjectWorkspace';

function WorkspaceHarness() {
  const [projects, setProjects] = useState([]);
  const [activeProjectId, setActiveProjectId] = useState(null);

  return (
    <ProjectWorkspace
      projects={projects}
      onProjectsChange={setProjects}
      activeProjectId={activeProjectId}
      onActiveTabChange={setActiveProjectId}
    />
  );
}

test('closing a new project tab keeps the project on the projects page', async () => {
  render(<WorkspaceHarness />);

  fireEvent.click(screen.getByRole('button', { name: 'Create a project' }));
  fireEvent.change(screen.getByLabelText('Project name'), {
    target: { value: 'Launch website' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Create project' }));

  expect(screen.getByRole('heading', { name: 'Launch website' })).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Close Launch website' }));

  await waitFor(() => {
    expect(screen.queryByRole('tab', { name: /Launch website/ })).not.toBeInTheDocument();
  });
  expect(screen.getByRole('heading', { name: 'Welcome to Home' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Launch website/ })).toBeInTheDocument();
});
