import { LuSettings, LuUserRound } from 'react-icons/lu';
import { getAvatarInitials } from './avatarUtils';
import './Profile.css';

function Profile({ onClick, isActive, user, onSettingsClick, isSettings, language }) {
  const settingsLabel = language === 'Українська'
    ? 'Налаштування'
    : language === 'Русский'
      ? 'Настройки'
      : 'Settings';

  return (
    <div className="profile-controls">
      <button
        className={`profile-card${isActive ? ' is-active' : ''}`}
        type="button"
        onClick={onClick}
        aria-current={isActive ? 'page' : undefined}
      >
        <span className="profile-icon" aria-hidden="true">
          {user?.avatar ? (
            <img src={user.avatar} alt="" />
          ) : user?.name ? (
            getAvatarInitials(user.name)
          ) : (
            <LuUserRound />
          )}
        </span>
        <span className="profile-name">{user?.name || 'My Profile'}</span>
      </button>
      <button
        className={`profile-settings-button${isSettings ? ' is-active' : ''}`}
        type="button"
        onClick={onSettingsClick}
        aria-label={settingsLabel}
        aria-current={isSettings ? 'page' : undefined}
        title={settingsLabel}
      >
        <LuSettings aria-hidden="true" />
      </button>
    </div>
  );
}

export default Profile;
