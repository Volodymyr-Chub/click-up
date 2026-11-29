import { useState } from 'react';
import { LuEye, LuEyeOff, LuSearch, LuSparkles } from 'react-icons/lu';
import DatePicker from '../DatePicker/DatePicker';
import {
  createDemoAccount,
  isEnglishName,
  isAtLeast12YearsOld,
  MAX_JOB_TITLE_LENGTH,
  MAX_NAME_LENGTH,
  sanitizeEnglishName,
  signInDemoAccount,
} from './demoAccounts';
import './AuthScreen.css';

const countryDisplayNames = new Intl.DisplayNames(['en'], { type: 'region' });
const nonCountryRegions = new Set(['AC', 'AQ', 'CP', 'DG', 'EA', 'EU', 'EZ', 'IC', 'QO', 'UN', 'XA', 'XB']);
const countries = Array.from({ length: 26 * 26 }, (_, index) => {
  const code = String.fromCharCode(65 + Math.floor(index / 26), 65 + (index % 26));
  return { code, name: countryDisplayNames.of(code) };
})
  .filter(({ code, name }) => name && name !== code && name !== 'Unknown Region' && !nonCountryRegions.has(code))
  .sort((first, second) => first.name.localeCompare(second.name, 'en'));

function getMaximumBirthDate() {
  const today = new Date();
  const year = today.getFullYear() - 12;
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function CountryPicker() {
  const [query, setQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const filteredCountries = countries.filter(({ name }) => name.toLowerCase().includes(query.toLowerCase()));
  const listboxId = 'auth-country-options';

  function selectCountry(country) {
    setQuery(country.name);
    setSelectedCountry(country.name);
    setIsOpen(false);
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowDown' && filteredCountries.length > 0) {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((index) => Math.min(index + 1, filteredCountries.length - 1));
    } else if (event.key === 'ArrowUp' && filteredCountries.length > 0) {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === 'Enter' && isOpen && filteredCountries[activeIndex]) {
      event.preventDefault();
      selectCountry(filteredCountries[activeIndex]);
    } else if (event.key === 'Escape') {
      setIsOpen(false);
    }
  }

  return (
    <div className="auth-field">
      <label htmlFor="auth-country">Country</label>
      <div className="country-picker">
        <LuSearch className="country-search-icon" aria-hidden="true" />
        <input
          autoComplete="off"
          id="auth-country"
          onBlur={() => window.setTimeout(() => setIsOpen(false), 120)}
          onChange={(event) => {
            setQuery(event.target.value);
            setSelectedCountry('');
            setActiveIndex(-1);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search countries"
          role="combobox"
          aria-autocomplete="list"
          aria-controls={listboxId}
          aria-expanded={isOpen}
          aria-activedescendant={isOpen && filteredCountries[activeIndex]
            ? `auth-country-option-${filteredCountries[activeIndex].code}`
            : undefined}
          required
          value={query}
        />
        <input type="hidden" name="location" value={selectedCountry} />
        {isOpen && (
          <div className="country-options" id={listboxId} role="listbox">
            {filteredCountries.length > 0 ? filteredCountries.map((country, index) => (
              <div
                className={`country-option${index === activeIndex ? ' is-active' : ''}`}
                id={`auth-country-option-${country.code}`}
                key={country.code}
                role="option"
                aria-selected={selectedCountry === country.name}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectCountry(country)}
              >
                {country.name}
              </div>
            )) : (
              <div className="country-no-results">No countries found.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function PasswordField({ id, label, name, autoComplete, placeholder, minLength }) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <div className="auth-password-control">
        <input
          autoComplete={autoComplete}
          id={id}
          minLength={minLength}
          name={name}
          placeholder={placeholder}
          required
          type={isVisible ? 'text' : 'password'}
        />
        <button
          className="auth-password-toggle"
          type="button"
          aria-label={isVisible ? 'Hide password' : 'Show password'}
          aria-pressed={isVisible}
          onClick={() => setIsVisible((visible) => !visible)}
        >
          {isVisible ? <LuEyeOff aria-hidden="true" /> : <LuEye aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}

function AuthScreen({ onContinueToDemo, onAuthenticated }) {
  const [mode, setMode] = useState('login');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const isRegister = mode === 'register';

  function changeMode(nextMode) {
    setMode(nextMode);
    setBirthDate('');
    setMessage('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const password = formData.get('password');
    const confirmation = formData.get('password-confirmation');
    const location = formData.get('location');
    const name = formData.get('name');
    const birthDate = formData.get('birthDate');
    if (isRegister && !isEnglishName(name)) {
      setMessage('Use English letters for your name.');
      return;
    }
    if (isRegister && !isAtLeast12YearsOld(birthDate)) {
      setMessage('You must be at least 12 years old.');
      return;
    }
    if (isRegister && password !== confirmation) {
      setMessage("Passwords don't match.");
      return;
    }
    if (isRegister && !location) {
      setMessage('Select a country from the list.');
      return;
    }

    setIsSubmitting(true);
    setMessage('');
    try {
      const account = isRegister
        ? await createDemoAccount(
          name,
          formData.get('email'),
          password,
          formData.get('jobTitle') || '',
          formData.get('location') || '',
          birthDate
        )
        : await signInDemoAccount(formData.get('email'), password);
      onAuthenticated(account);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-panel" aria-labelledby="auth-title">
        <div className="auth-brand" aria-label="ClickUp">
          <LuSparkles aria-hidden="true" />
          <span>clickup</span>
        </div>

        <header className="auth-header">
          <h1 id="auth-title">{isRegister ? 'Create your account' : 'Sign in to your account'}</h1>
          {!isRegister && <p>Enter your account details to continue.</p>}
        </header>

        <form className="auth-form" onSubmit={handleSubmit} key={mode}>
          {isRegister && (
            <div className="auth-field">
              <label htmlFor="auth-name">Name</label>
              <input
                autoComplete="name"
                autoCapitalize="words"
                id="auth-name"
                maxLength={MAX_NAME_LENGTH}
                name="name"
                onChange={(event) => setName(sanitizeEnglishName(event.target.value))}
                placeholder="Your name"
                required
                value={name}
              />
            </div>
          )}

          {isRegister && (
            <div className="auth-field">
              <label htmlFor="auth-birth-date">Date of birth</label>
              <DatePicker
                id="auth-birth-date"
                label="Date of birth"
                max={getMaximumBirthDate()}
                min="1900-01-01"
                onChange={setBirthDate}
                value={birthDate}
              />
              <input
                name="birthDate"
                type="hidden"
                value={birthDate}
              />
            </div>
          )}

          {isRegister && (
            <div className="auth-field">
              <label htmlFor="auth-job-title">Job title (optional)</label>
              <input
                autoComplete="organization-title"
                id="auth-job-title"
                maxLength={MAX_JOB_TITLE_LENGTH}
                name="jobTitle"
                placeholder="Add your job title"
              />
            </div>
          )}

          {isRegister && (
            <CountryPicker />
          )}

          <div className="auth-field">
            <label htmlFor="auth-email">Email address</label>
            <input
              autoComplete="email"
              id="auth-email"
              name="email"
              placeholder="name@example.com"
              required
              type="email"
            />
          </div>

          <PasswordField
            id="auth-password"
            label="Password"
            name="password"
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            minLength={isRegister ? 8 : undefined}
            placeholder={isRegister ? 'At least 8 characters' : 'Enter your password'}
          />

          {isRegister && (
            <PasswordField
              id="auth-password-confirmation"
              label="Confirm password"
              name="password-confirmation"
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              placeholder="Re-enter your password"
            />
          )}

          <button className="auth-submit" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'}
          </button>
          <p className="auth-message" role="alert" aria-live="polite">{message}</p>
        </form>

        <p className="auth-switch">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}
          {' '}
          <button
            type="button"
            onClick={() => changeMode(isRegister ? 'login' : 'register')}
          >
            {isRegister ? 'Sign in' : 'Sign up'}
          </button>
        </p>

        <button className="auth-demo-link" type="button" onClick={onContinueToDemo}>
          Continue to demo without signing in
        </button>
      </section>
    </main>
  );
}

export default AuthScreen;





