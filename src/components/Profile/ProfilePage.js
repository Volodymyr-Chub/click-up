import { RiUserStarFill } from 'react-icons/ri';
import { LuPencil } from 'react-icons/lu';
import { useRef, useState } from 'react';
import { getAvatarInitials } from './avatarUtils';
import './Profile.css';

const maxAvatarSize = 1024 * 1024;
const allowedAvatarTypes = ['image/jpeg', 'image/png', 'image/webp'];

function ProfilePage({ user, onAvatarChange }) {
  const fileInputRef = useRef(null);
  const [avatarMessage, setAvatarMessage] = useState('');
  const profileDetails = [
    { label: 'Full name', value: user?.name || 'Add your name' },
    { label: 'Email address', value: user?.email || 'Add your email address' },
    { label: 'Job title', value: user?.jobTitle || 'Add your job title' },
    { label: 'Country', value: user?.location || 'Add your country' },
  ];

  function handleAvatarSelection(event) {
    const [file] = event.target.files;
    event.target.value = '';
    if (!file) {
      return;
    }

    if (!allowedAvatarTypes.includes(file.type)) {
      setAvatarMessage('Choose a JPG, PNG, or WebP image.');
      return;
    }

    if (file.size > maxAvatarSize) {
      setAvatarMessage('Choose an image smaller than 1 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setAvatarMessage('Could not read this image. Choose another file.');
        return;
      }

      try {
        onAvatarChange(reader.result);
        setAvatarMessage('Avatar updated.');
      } catch (error) {
        setAvatarMessage(error instanceof Error ? error.message : 'Could not save this avatar. Try again.');
      }
    };
    reader.onerror = () => setAvatarMessage('Could not read this image. Choose another file.');
    reader.readAsDataURL(file);
  }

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
          <button
            className="profile-avatar-button"
            type="button"
            aria-label="Change avatar"
            onClick={() => fileInputRef.current?.click()}
          >
            <span className="profile-page-avatar" aria-hidden="true">
              {user?.avatar ? (
                <img src={user.avatar} alt="" />
              ) : user?.name ? (
                getAvatarInitials(user.name)
              ) : (
                <RiUserStarFill />
              )}
              <span className="profile-avatar-edit"><LuPencil /></span>
            </span>
          </button>
          <input
            ref={fileInputRef}
            className="profile-avatar-input"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleAvatarSelection}
            aria-label="Choose a profile picture"
          />
        </div>
        <div>
          <h2>{user?.name || 'Your name'}</h2>
          <p>{user?.jobTitle || 'Workspace member'}</p>
          {avatarMessage && <p className="profile-avatar-message" role="status">{avatarMessage}</p>}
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
