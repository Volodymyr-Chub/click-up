import { useState } from 'react';
import AuthScreen from './components/AuthScreen/AuthScreen';
import { updateDemoAccountAvatar } from './components/AuthScreen/demoAccounts';
import Sidebar from './components/Sidebar/Sidebar';
import ProfilePage from './components/Profile/ProfilePage';
import ProjectWorkspace from './components/ProjectWorkspace/ProjectWorkspace';

function App() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [activePage, setActivePage] = useState('home');

  function handleAvatarChange(avatar) {
    if (currentUser?.email) {
      updateDemoAccountAvatar(currentUser.email, avatar);
    }

    setCurrentUser((user) => ({
      ...user,
      name: user?.name || 'Your name',
      email: user?.email || '',
      avatar,
    }));
  }

  if (!isDemoOpen) {
    return (
      <AuthScreen
        onAuthenticated={(user) => {
          setCurrentUser(user);
          setIsDemoOpen(true);
        }}
        onContinueToDemo={() => setIsDemoOpen(true)}
      />
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        onHomeClick={() => {
          setActivePage('home');
          setActiveProjectId(null);
        }}
        isHome={activePage === 'home' && activeProjectId === null}
        user={currentUser}
        projects={projects}
        activeProjectId={activeProjectId}
        onProjectClick={(projectId) => {
          setActivePage('home');
          setActiveProjectId(projectId);
        }}
        onProfileClick={() => setActivePage('profile')}
        isProfile={activePage === 'profile'}
      />
      <main className="main-content">
        <div hidden={activePage !== 'home'}>
          <ProjectWorkspace
            projects={projects}
            onProjectsChange={setProjects}
            activeProjectId={activeProjectId}
            onActiveTabChange={setActiveProjectId}
          />
        </div>
        {activePage === 'profile' && (
          <div className="workspace-content">
            <ProfilePage user={currentUser} onAvatarChange={handleAvatarChange} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
