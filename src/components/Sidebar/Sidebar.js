import './Sidebar.css';

function Sidebar({ onHomeClick, isHome }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="/" aria-label="ClickUp home" onClick={(event) => {
        event.preventDefault();
        onHomeClick();
      }}>
        <span className="brand-mark">✳</span>
        <span>clickup</span>
      </a>

      <nav className="primary-nav" aria-label="Main navigation">
        <button
          className={`nav-item${isHome ? ' is-active' : ''}`}
          onClick={onHomeClick}
          aria-current={isHome ? 'page' : undefined}
        >
          <span className="nav-icon" aria-hidden="true">⌂</span>
          <span>Home</span>
        </button>
      </nav>
    </aside>
  );
}

export default Sidebar;
