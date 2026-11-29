import { useEffect, useState } from 'react';
import AuthScreen from './components/AuthScreen/AuthScreen';
import { updateDemoAccountAvatar } from './components/AuthScreen/demoAccounts';
import Sidebar from './components/Sidebar/Sidebar';
import ProfilePage from './components/Profile/ProfilePage';
import SettingsPage from './components/Settings/SettingsPage';
import InboxPage from './components/Inbox/InboxPage';
import CalendarPage from './components/Calendar/CalendarPage';
import ProjectWorkspace from './components/ProjectWorkspace/ProjectWorkspace';

function App() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [activePage, setActivePage] = useState('home');
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('click-up-language');
    return ['English', 'Українська', 'Русский'].includes(savedLanguage)
      ? savedLanguage
      : 'English';
  });

  useEffect(() => {
    const savedTheme = localStorage.getItem('click-up-color-mode') || 'dark';
    document.documentElement.dataset.theme = savedTheme;
  }, []);

  useEffect(() => {
    document.documentElement.lang =
      language === 'Українська' ? 'uk' : language === 'Русский' ? 'ru' : 'en';
  }, [language]);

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
        onInboxClick={() => {
          setActivePage('inbox');
          setActiveProjectId(null);
        }}
        isInbox={activePage === 'inbox'}
        onCalendarClick={() => {
          setActivePage('calendar');
          setActiveProjectId(null);
        }}
        isCalendar={activePage === 'calendar'}
        user={currentUser}
        projects={projects}
        activeProjectId={activeProjectId}
        onProjectClick={(projectId) => {
          setActivePage('home');
          setActiveProjectId(projectId);
        }}
        onProfileClick={() => setActivePage('profile')}
        isProfile={activePage === 'profile'}
        onSettingsClick={() => setActivePage('settings')}
        isSettings={activePage === 'settings'}
        language={language}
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
            <ProfilePage user={currentUser} />
          </div>
        )}
        {activePage === 'inbox' && (
          <div className="workspace-content">
            <InboxPage language={language} />
          </div>
        )}
        {activePage === 'calendar' && (
          <div className="workspace-content">
            <CalendarPage language={language} />
          </div>
        )}
        {activePage === 'settings' && (
          <div className="workspace-content">
            <SettingsPage
              user={currentUser}
              onUserChange={setCurrentUser}
              onAvatarChange={handleAvatarChange}
              language={language}
              onLanguageChange={setLanguage}
              onLogout={() => {
                setIsDemoOpen(false);
                setCurrentUser(null);
                setActivePage('home');
              }}
              onAccountDeleted={() => {
                setIsDemoOpen(false);
                setCurrentUser(null);
                setActivePage('home');
              }}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
