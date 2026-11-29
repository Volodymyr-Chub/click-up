import { useEffect, useRef, useState } from 'react';
import { LuLogOut, LuTrash2 } from 'react-icons/lu';
import {
  deleteDemoAccount,
  isAtLeast12YearsOld,
  isEnglishName,
  MAX_JOB_TITLE_LENGTH,
  sanitizeEnglishName,
  updateDemoAccount,
} from '../AuthScreen/demoAccounts';
import { getAvatarInitials } from '../Profile/avatarUtils';
import './Settings.css';

const maxAvatarSize = 1024 * 1024;
const allowedAvatarTypes = ['image/jpeg', 'image/png', 'image/webp'];

function SettingsPage({ user, onUserChange, onLogout, onAccountDeleted, language, onLanguageChange, onAvatarChange }) {
  const avatarInputRef = useRef(null);
  const [fullName, setFullName] = useState(user?.name || '');
  const [birthDate, setBirthDate] = useState(user?.birthDate || '');
  const [jobTitle, setJobTitle] = useState(user?.jobTitle || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [colorMode, setColorMode] = useState(() => localStorage.getItem('click-up-color-mode') || 'dark');
  const [timeZone, setTimeZone] = useState(
    () => localStorage.getItem('click-up-time-zone') || Intl.DateTimeFormat().resolvedOptions().timeZone
  );
  const [message, setMessage] = useState('');

  const translations = {
    English: {
      title: 'Settings',
      accountSettings: 'ACCOUNT SETTINGS',
      personal: 'Personal Information',
      personalRu: 'Personal details',
      security: 'Account & Security',
      securityRu: 'Account and password',
      preferences: 'Preferences',
      preferencesRu: 'Application settings',
      actions: 'Account Actions',
      actionsRu: 'Account management',
      avatar: 'Avatar',
      fullName: 'Full Name',
      jobTitle: 'Job title',
      jobTitlePlaceholder: 'Add your job title',
      birthDate: 'Date of Birth',
      email: 'Email',
      password: 'New Password',
      passwordPlaceholder: 'Leave blank to keep current password',
      colorMode: 'Color Mode',
      language: 'Language',
      timeZone: 'Time Zone',
      savePersonal: 'Save personal information',
      saveSecurity: 'Save account & security',
      logout: 'Log Out',
      delete: 'Delete Account',
      updatedPersonal: 'Personal information updated.',
      updatedPreferences: 'Preferences updated.',
    },
    Українська: {
      title: 'Налаштування',
      accountSettings: 'НАЛАШТУВАННЯ АККАУНТА',
      personal: 'Особиста інформація',
      personalRu: 'Особисті дані',
      security: 'Акаунт і безпека',
      securityRu: 'Акаунт та пароль',
      preferences: 'Налаштування',
      preferencesRu: 'Параметри програми',
      actions: 'Дії з акаунтом',
      actionsRu: 'Керування акаунтом',
      avatar: 'Аватар',
      fullName: 'Повне ім’я',
      jobTitle: 'Посада',
      jobTitlePlaceholder: 'Додайте посаду',
      birthDate: 'Дата народження',
      email: 'Електронна пошта',
      password: 'Новий пароль',
      passwordPlaceholder: 'Залиште порожнім, щоб зберегти поточний пароль',
      colorMode: 'Кольоровий режим',
      language: 'Мова',
      timeZone: 'Часовий пояс',
      savePersonal: 'Зберегти особисті дані',
      saveSecurity: 'Зберегти акаунт і пароль',
      logout: 'Вийти',
      delete: 'Видалити акаунт',
      updatedPersonal: 'Особисті дані оновлено.',
      updatedPreferences: 'Налаштування оновлено.',
    },
    Русский: {
      title: 'Настройки',
      accountSettings: 'НАСТРОЙКИ АККАУНТА',
      personal: 'Личная информация',
      personalRu: 'Личные данные',
      security: 'Аккаунт и безопасность',
      securityRu: 'Аккаунт и пароль',
      preferences: 'Настройки приложения',
      preferencesRu: 'Параметры приложения',
      actions: 'Действия с аккаунтом',
      actionsRu: 'Управление аккаунтом',
      avatar: 'Аватар',
      fullName: 'Полное имя',
      jobTitle: 'Должность',
      jobTitlePlaceholder: 'Добавьте должность',
      birthDate: 'Дата рождения',
      email: 'Электронная почта',
      password: 'Новый пароль',
      passwordPlaceholder: 'Оставьте пустым, чтобы сохранить текущий пароль',
      colorMode: 'Цветовой режим',
      language: 'Язык',
      timeZone: 'Часовой пояс',
      savePersonal: 'Сохранить личные данные',
      saveSecurity: 'Сохранить аккаунт и пароль',
      logout: 'Выйти',
      delete: 'Удалить аккаунт',
      updatedPersonal: 'Личные данные обновлены.',
      updatedPreferences: 'Настройки обновлены.',
    },
  };
  const t = translations[language] || translations.English;

  useEffect(() => {
    document.documentElement.dataset.theme = colorMode;
    localStorage.setItem('click-up-color-mode', colorMode);
  }, [colorMode]);

  useEffect(() => {
    setFullName(user?.name || '');
    setBirthDate(user?.birthDate || '');
    setJobTitle(user?.jobTitle || '');
    setEmail(user?.email || '');
  }, [user]);

  function getMaximumBirthDate() {
    const today = new Date();
    const year = today.getFullYear() - 12;
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function handleAvatarSelection(event) {
    const [file] = event.target.files;
    event.target.value = '';
    if (!file) {
      return;
    }
    if (!allowedAvatarTypes.includes(file.type)) {
      setMessage('Choose a JPG, PNG, or WebP image.');
      return;
    }
    if (file.size > maxAvatarSize) {
      setMessage('Choose an image smaller than 1 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setMessage('Could not read this image. Choose another file.');
        return;
      }
      onAvatarChange?.(reader.result);
      setMessage('Avatar updated.');
    };
    reader.onerror = () => setMessage('Could not read this image. Choose another file.');
    reader.readAsDataURL(file);
  }

  async function savePersonalInformation(event) {
    event.preventDefault();
    if (!isEnglishName(fullName)) {
      setMessage('Use English letters for your name.');
      return;
    }
    if (!isAtLeast12YearsOld(birthDate)) {
      setMessage('You must be at least 12 years old.');
      return;
    }

    try {
      if (user?.email) {
        const updatedUser = await updateDemoAccount(user.email, {
          name: fullName,
          birthDate,
          jobTitle,
        });
        onUserChange(updatedUser);
      } else {
        onUserChange({
          ...user,
          name: fullName,
          birthDate,
          jobTitle,
        });
      }
      setMessage(t.updatedPersonal);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not update personal information.');
    }
  }

  async function saveAccountSecurity(event) {
    event.preventDefault();
    try {
      const updates = { email };
      if (password) {
        updates.password = password;
      }
      if (user?.email) {
        const updatedUser = await updateDemoAccount(user.email, updates);
        onUserChange(updatedUser);
      } else {
        onUserChange({
          ...user,
          email,
        });
      }
      setPassword('');
      setMessage('Account security updated.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not update account security.');
    }
  }

  function savePreferences(nextLanguage, nextTimeZone) {
    localStorage.setItem('click-up-language', nextLanguage);
    localStorage.setItem('click-up-time-zone', nextTimeZone);
    onLanguageChange?.(nextLanguage);
    const selectedTranslations = translations[nextLanguage] || translations.English;
    setMessage(selectedTranslations.updatedPreferences);
  }

  function deleteAccount() {
    if (!window.confirm('Delete this account? This cannot be undone.')) {
      return;
    }

    try {
      deleteDemoAccount(user.email);
      onAccountDeleted();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Could not delete this account.');
    }
  }

  return (
    <section className="settings-page">
      <header className="settings-header">
        <p className="settings-eyebrow">{t.accountSettings}</p>
        <h1>{t.title}</h1>
      </header>

      <section className="settings-section" aria-labelledby="personal-settings-title">
        <h2 id="personal-settings-title">{t.personal}</h2>
        <p>{t.personalRu}</p>
        <form className="settings-form" onSubmit={savePersonalInformation}>
          <div className="settings-avatar-row">
            <span className="settings-avatar" aria-label="Avatar">
              {user?.avatar
                ? <img src={user.avatar} alt="" />
                : getAvatarInitials(fullName || user?.name)}
            </span>
            <span className="settings-field-label">{t.avatar}</span>
            <button
              className="settings-avatar-button"
              type="button"
              onClick={() => avatarInputRef.current?.click()}
            >
              Change avatar
            </button>
            <input
              ref={avatarInputRef}
              className="settings-avatar-input"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleAvatarSelection}
              aria-label="Choose a profile picture"
            />
          </div>
          <label>
            <span>{t.fullName}</span>
            <input
              autoComplete="name"
              maxLength={12}
              value={fullName}
              onChange={(event) => setFullName(sanitizeEnglishName(event.target.value))}
              required
            />
          </label>
          <label>
            <span>{t.birthDate}</span>
            <input
              lang="en-US"
              type="date"
              min="1900-01-01"
              max={getMaximumBirthDate()}
              value={birthDate}
              onChange={(event) => setBirthDate(event.target.value)}
              required
            />
          </label>
          <label>
            <span>{t.jobTitle}</span>
            <input
              autoComplete="organization-title"
              maxLength={MAX_JOB_TITLE_LENGTH}
              placeholder={t.jobTitlePlaceholder}
              value={jobTitle}
              onChange={(event) => setJobTitle(event.target.value)}
            />
          </label>
          <button className="settings-save-button" type="submit">{t.savePersonal}</button>
        </form>
      </section>

      <section className="settings-section" aria-labelledby="security-settings-title">
        <h2 id="security-settings-title">{t.security}</h2>
        <p>{t.securityRu}</p>
        <form className="settings-form" onSubmit={saveAccountSecurity}>
          <label>
            <span>{t.email}</span>
            <input
              autoComplete="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </label>
          <label>
            <span>{t.password}</span>
            <input
              autoComplete="new-password"
              type="password"
              minLength={8}
              placeholder={t.passwordPlaceholder}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          <button className="settings-save-button" type="submit">{t.saveSecurity}</button>
        </form>
      </section>

      <section className="settings-section" aria-labelledby="preferences-settings-title">
        <h2 id="preferences-settings-title">{t.preferences}</h2>
        <p>{t.preferencesRu}</p>
        <div className="settings-form">
          <label>
            <span>{t.colorMode}</span>
            <select value={colorMode} onChange={(event) => setColorMode(event.target.value)}>
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </label>
          <label>
            <span>{t.language}</span>
            <select
              value={language}
              onChange={(event) => {
                savePreferences(event.target.value, timeZone);
              }}
            >
              <option>English</option>
              <option>Українська</option>
              <option>Русский</option>
            </select>
          </label>
          <label>
            <span>{t.timeZone}</span>
            <select
              value={timeZone}
              onChange={(event) => {
                setTimeZone(event.target.value);
                savePreferences(language, event.target.value);
              }}
            >
              {Array.from(new Set([timeZone, 'UTC', 'Europe/London', 'Europe/Kyiv', 'Europe/Berlin', 'America/New_York', 'America/Los_Angeles'])).map((zone) => (
                <option key={zone} value={zone}>{zone}</option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className="settings-section settings-actions" aria-labelledby="actions-settings-title">
        <h2 id="actions-settings-title">{t.actions}</h2>
        <p>{t.actionsRu}</p>
        <div className="settings-action-row">
          <button className="settings-secondary-button" type="button" onClick={onLogout}>
            <LuLogOut aria-hidden="true" />
            {t.logout}
          </button>
          <button className="settings-danger-button" type="button" onClick={deleteAccount}>
            <LuTrash2 aria-hidden="true" />
            {t.delete}
          </button>
        </div>
      </section>

      {message && <p className="settings-message" role="status">{message}</p>}
    </section>
  );
}

export default SettingsPage;
