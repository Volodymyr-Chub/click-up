import { LuUserRound } from 'react-icons/lu';
import { getAvatarInitials } from './avatarUtils';
import './Profile.css';

function Profile({ onClick, isActive, user }) {
  return (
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
  );
}

export default Profile;
