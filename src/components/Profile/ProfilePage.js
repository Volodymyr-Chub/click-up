import { RiUserStarFill } from 'react-icons/ri';
import { getAvatarInitials } from './avatarUtils';
import './Profile.css';

function ProfilePage({ user }) {
  const profileDetails = [
    { label: 'Full name', value: user?.name || 'Add your name' },
    { label: 'Date of birth', value: user?.birthDate || 'Add your date of birth' },
    { label: 'Email address', value: user?.email || 'Add your email address' },
    { label: 'Job title', value: user?.jobTitle || 'Add your job title' },
    { label: 'Country', value: user?.location || 'Add your country' },
  ];

  return (
    <section className="profile-page">
      <header className="profile-page-header">
        <p className="profile-page-eyebrow">YOUR ACCOUNT</p>
        <h1>Profile</h1>
        <p className="profile-page-description">
          Your profile information and personal details.
        </p>
      </header>

      <section className="profile-summary" aria-label="Profile summary">
        <div className="profile-avatar-control">
          <span className="profile-page-avatar" aria-hidden="true">
            {user?.avatar ? (
              <img src={user.avatar} alt="" />
            ) : user?.name ? (
              getAvatarInitials(user.name)
            ) : (
              <RiUserStarFill />
            )}
          </span>
        </div>
        <div>
          <h2>{user?.name || 'Your name'}</h2>
          <p>{user?.jobTitle || 'Workspace member'}</p>
        </div>
      </section>

      <section className="profile-details" aria-labelledby="profile-details-title">
        <h2 id="profile-details-title">Personal information</h2>
        <div className="profile-details-grid">
          {profileDetails.map(({ label, value }) => (
            <div key={label}>
              <span className="profile-detail-label">{label}</span>
              <p className="profile-detail-value">{value}</p>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}

export default ProfilePage;
