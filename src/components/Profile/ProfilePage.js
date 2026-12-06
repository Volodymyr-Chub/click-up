import { LuSettings } from 'react-icons/lu';
import { RiUserStarFill } from 'react-icons/ri';
import { getAvatarInitials } from './avatarUtils';
import './Profile.css';

function ProfilePage({ user, language, onSettingsClick }) {
  const translations = {
    Українська: {
      account: 'ТВІЙ ОБЛІКОВИЙ ЗАПИС', title: 'Профіль', description: 'Інформація про твій профіль та особисті дані.',
      summary: 'Підсумок профілю', personal: 'Особиста інформація', fullName: 'Повне ім’я',
      birthDate: 'Дата народження', email: 'Електронна пошта', jobTitle: 'Посада', country: 'Країна',
      addName: 'Додай ім’я', addBirthDate: 'Додай дату народження', addEmail: 'Додай електронну пошту',
      settings: 'Налаштування',
      addJob: 'Додай посаду', addCountry: 'Додай країну', yourName: 'Твоє ім’я', member: 'Учасник робочого простору',
    },
    Русский: {
      account: 'ТВОЯ УЧЕТНАЯ ЗАПИСЬ', title: 'Профиль', description: 'Информация о твоем профиле и личные данные.',
      summary: 'Сводка профиля', personal: 'Личная информация', fullName: 'Полное имя',
      birthDate: 'Дата рождения', email: 'Электронная почта', jobTitle: 'Должность', country: 'Страна',
      addName: 'Добавь имя', addBirthDate: 'Добавь дату рождения', addEmail: 'Добавь электронную почту',
      settings: 'Настройки',
      addJob: 'Добавь должность', addCountry: 'Добавь страну', yourName: 'Твое имя', member: 'Участник рабочего пространства',
    },
  };
  const t = translations[language] || {
    account: 'YOUR ACCOUNT', title: 'Profile', description: 'Your profile information and personal details.',
    summary: 'Profile summary', personal: 'Personal information', fullName: 'Full name',
    birthDate: 'Date of birth', email: 'Email address', jobTitle: 'Job title', country: 'Country',
    addName: 'Add your name', addBirthDate: 'Add your date of birth', addEmail: 'Add your email address',
    settings: 'Settings',
    addJob: 'Add your job title', addCountry: 'Add your country', yourName: 'Your name', member: 'Workspace member',
  };
  const dateLocale = language === 'Українська' ? 'uk-UA' : language === 'Русский' ? 'ru-RU' : 'en-US';
  const birthDate = user?.birthDate
    ? (() => {
      const [year, month, day] = user.birthDate.split('-').map(Number);
      return new Date(year, month - 1, day).toLocaleDateString(dateLocale);
    })()
    : t.addBirthDate;
  const countryNames = {
    Ukraine: language === 'Українська' ? 'Україна' : language === 'Русский' ? 'Украина' : 'Ukraine',
    Russia: language === 'Українська' ? 'Росія' : language === 'Русский' ? 'Россия' : 'Russia',
    'United States': language === 'Українська' ? 'Сполучені Штати' : language === 'Русский' ? 'США' : 'United States',
    'United Kingdom': language === 'Українська' ? 'Велика Британія' : language === 'Русский' ? 'Великобритания' : 'United Kingdom',
  };
  const profileDetails = [
    { label: t.fullName, value: user?.name || t.addName },
    { label: t.birthDate, value: birthDate },
    { label: t.email, value: user?.email || t.addEmail },
    { label: t.jobTitle, value: user?.jobTitle || t.addJob },
    { label: t.country, value: countryNames[user?.location] || user?.location || t.addCountry },
  ];

  return (
    <section className="profile-page">
      <header className="profile-page-header">
        <p className="profile-page-eyebrow">{t.account}</p>
        <h1>{t.title}</h1>
        <p className="profile-page-description">
          {t.description}
        </p>
      </header>

      <section className="profile-summary" aria-label={t.summary}>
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
        <div className="profile-summary-info">
          <h2>{user?.name || t.yourName}</h2>
          <p>{user?.jobTitle || t.member}</p>
        </div>
        <button
          className="profile-summary-settings"
          type="button"
          onClick={onSettingsClick}
        >
          <LuSettings aria-hidden="true" />
          <span>{t.settings}</span>
        </button>
      </section>

      <section className="profile-details" aria-labelledby="profile-details-title">
        <h2 id="profile-details-title">{t.personal}</h2>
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
