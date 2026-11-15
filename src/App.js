import { useState } from 'react';
import Sidebar from './components/Sidebar/Sidebar';
import ProjectWorkspace from './components/ProjectWorkspace/ProjectWorkspace';

function App() {
  const [activeProjectId, setActiveProjectId] = useState(null);

  return (
    <div className="app-shell">
      <Sidebar
        onHomeClick={() => setActiveProjectId(null)}
        isHome={activeProjectId === null}
      />
      <main className="main-content">
        <ProjectWorkspace
          activeProjectId={activeProjectId}
          onActiveTabChange={setActiveProjectId}
        />
      </main>
    </div>
  );
}

export default App;
