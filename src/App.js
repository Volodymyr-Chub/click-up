import { useEffect, useState } from 'react';
import AuthScreen from './components/AuthScreen/AuthScreen';
import { getDemoAccountByEmail, updateDemoAccountAvatar } from './components/AuthScreen/demoAccounts';
import Sidebar from './components/Sidebar/Sidebar';
import ProfilePage from './components/Profile/ProfilePage';
import SettingsPage from './components/Settings/SettingsPage';
import InboxPage from './components/Inbox/InboxPage';
import CalendarPage from './components/Calendar/CalendarPage';
import ProjectWorkspace from './components/ProjectWorkspace/ProjectWorkspace';
import MyTasksPage from './components/MyTasks/MyTasksPage';

const sessionKey = 'click-up-session';

function restoreSession() {
  try {
    const savedSession = localStorage.getItem(sessionKey);
    if (savedSession === 'guest') {
      return { isDemoOpen: true, currentUser: null };
    }
    if (savedSession) {
      const currentUser = getDemoAccountByEmail(savedSession);
      if (currentUser) return { isDemoOpen: true, currentUser };
      localStorage.removeItem(sessionKey);
    }
  } catch {
    return { isDemoOpen: false, currentUser: null };
  }

  return { isDemoOpen: false, currentUser: null };
}

function App() {
  const [session, setSession] = useState(restoreSession);
  const { isDemoOpen, currentUser } = session;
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

    setSession((currentSession) => ({
      ...currentSession,
      currentUser: {
        ...currentSession.currentUser,
        name: currentSession.currentUser?.name || 'Your name',
        email: currentSession.currentUser?.email || '',
        avatar,
      },
    }));
  }

  function handleAuthenticated(user) {
    localStorage.setItem(sessionKey, user.email);
    setSession({ isDemoOpen: true, currentUser: user });
  }

  function handleUserChange(user) {
    if (currentUser?.email) {
      localStorage.setItem(sessionKey, user.email);
    }
    setSession((currentSession) => ({ ...currentSession, currentUser: user }));
  }

  function openGuestDemo() {
    localStorage.setItem(sessionKey, 'guest');
    setSession({ isDemoOpen: true, currentUser: null });
  }

  function clearSession() {
    localStorage.removeItem(sessionKey);
    setSession({ isDemoOpen: false, currentUser: null });
    setActivePage('home');
  }

  if (!isDemoOpen) {
    return (
      <AuthScreen
        onAuthenticated={handleAuthenticated}
        onContinueToDemo={openGuestDemo}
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
        onProjectsClick={() => {
          setActivePage('projects');
          setActiveProjectId(null);
        }}
        isProjects={activePage === 'projects'}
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
        onMyTasksClick={() => {
          setActivePage('my-tasks');
          setActiveProjectId(null);
        }}
        isMyTasks={activePage === 'my-tasks'}
        user={currentUser}
        projects={projects}
        activeProjectId={activeProjectId}
        onProjectClick={(projectId) => {
          setActivePage('home');
          setActiveProjectId(projectId);
        }}
        onProfileClick={() => setActivePage('profile')}
        isProfile={activePage === 'profile'}
        language={language}
      />
      <main className="main-content">
        <div hidden={activePage !== 'home' && activePage !== 'projects'}>
          <ProjectWorkspace
            projects={projects}
            onProjectsChange={setProjects}
            activeProjectId={activeProjectId}
            onActiveTabChange={setActiveProjectId}
            language={language}
            user={currentUser}
          />
        </div>
        {activePage === 'profile' && (
          <div className="workspace-content">
            <ProfilePage
              user={currentUser}
              language={language}
              onSettingsClick={() => setActivePage('settings')}
            />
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
        {activePage === 'my-tasks' && (
          <div className="workspace-content">
            <MyTasksPage language={language} />
          </div>
        )}
        {activePage === 'settings' && (
          <div className="workspace-content">
            <SettingsPage
              user={currentUser}
              onUserChange={handleUserChange}
              onAvatarChange={handleAvatarChange}
              language={language}
              onLanguageChange={setLanguage}
              onLogout={clearSession}
              onAccountDeleted={clearSession}
            />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
