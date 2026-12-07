import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import HomePage from './HomePage';

const project = { id: 'project-1', name: 'Launch website', color: '#ffd21f' };

beforeEach(() => {
  localStorage.removeItem('click-up-home-dashboard');
});

test('keeps the welcome card when there are no projects', () => {
  render(<HomePage projects={[]} onCreateProject={jest.fn()} onSelectProject={jest.fn()} />);

  expect(screen.getByRole('heading', { name: 'Welcome to Home' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Good morning, vova' })).not.toBeInTheDocument();
});

test('shows the dashboard for existing projects and saves customization', async () => {
  render(
    <HomePage
      projects={[project]}
      onCreateProject={jest.fn()}
      onSelectProject={jest.fn()}
      user={{ name: 'vova' }}
    />,
  );

  expect(await screen.findByRole('button', { name: 'Complete: Prepare sprint review' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Complete: Prepare sprint review' }));
  expect(screen.getByRole('button', { name: 'Completed: Prepare sprint review' })).toHaveAttribute('aria-pressed', 'true');
  fireEvent.click(screen.getByRole('button', { name: 'Delete task: Prepare sprint review' }));
  expect(screen.queryByText('Prepare sprint review')).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Customize' }));
  const customizePanel = screen.getByRole('region', { name: 'Customize dashboard' });
  const projectSettings = within(customizePanel).getByText('Projects').closest('.home-customize-row');
  fireEvent.click(within(projectSettings).getByRole('button', { name: 'Move section up' }));
  fireEvent.click(screen.getByRole('checkbox', { name: 'My Tasks' }));

  await waitFor(() => {
    const saved = JSON.parse(localStorage.getItem('click-up-home-dashboard'));
    expect(saved.order[2]).toBe('projects');
    expect(saved.visible.tasks).toBe(false);
  });
  expect(screen.queryByRole('region', { name: 'My Tasks' })).not.toBeInTheDocument();
});
