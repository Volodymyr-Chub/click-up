const accountsKey = 'click-up-demo-accounts';
const passwordIterations = 120000;
export const MAX_NAME_LENGTH = 12;
export const MAX_JOB_TITLE_LENGTH = 20;
const englishNamePattern = /^[A-Za-z][A-Za-z'’.-]*(?: [A-Za-z][A-Za-z'’.-]*)*$/;

export function sanitizeEnglishName(name) {
  return name.replace(/[^A-Za-z'’.-\s]/g, '').replace(/\s+/g, ' ').slice(0, MAX_NAME_LENGTH);
}

export function isEnglishName(name) {
  return typeof name === 'string' && englishNamePattern.test(name.trim());
}

function getAccounts() {
  let serialized;
  try {
    serialized = window.localStorage.getItem(accountsKey);
  } catch (error) {
    throw new Error('Browser storage is unavailable. Enable local storage and try again.');
  }

  if (!serialized) {
    return [];
  }

  let accounts;
  try {
    accounts = JSON.parse(serialized);
  } catch (error) {
    throw new Error('Saved demo account data is invalid. Clear this site’s data and try again.');
  }

  if (!Array.isArray(accounts)) {
    throw new Error('Saved demo account data is invalid. Clear this site’s data and try again.');
  }

  return accounts;
}

function saveAccounts(accounts) {
  try {
    window.localStorage.setItem(accountsKey, JSON.stringify(accounts));
  } catch (error) {
    throw new Error('Could not save the demo account in this browser. Check available storage and try again.');
  }
}

async function hashPassword(password, salt) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error('Secure password verification is unavailable. Use a modern browser over HTTPS or localhost.');
  }

  try {
    const key = await window.crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(password),
      'PBKDF2',
      false,
      ['deriveBits']
    );
    const result = await window.crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt: Uint8Array.from(salt), iterations: passwordIterations, hash: 'SHA-256' },
      key,
      256
    );

    return Array.from(new Uint8Array(result), (byte) => byte.toString(16).padStart(2, '0')).join('');
  } catch (error) {
    throw new Error('Could not securely verify the password. Try again in a modern browser.');
  }
}

export async function createDemoAccount(name, email, password, jobTitle, location) {
  if (!isEnglishName(name)) {
    throw new Error('Use English letters for your name.');
  }

  const normalizedEmail = email.trim().toLowerCase();
  const accounts = getAccounts();

  if (accounts.some((account) => account.email === normalizedEmail)) {
    throw new Error('An account with this email already exists in this browser. Sign in instead.');
  }

  if (!window.crypto || !window.crypto.getRandomValues) {
    throw new Error('Secure account creation is unavailable. Use a modern browser over HTTPS or localhost.');
  }

  const salt = window.crypto.getRandomValues(new Uint8Array(16));
  const passwordHash = await hashPassword(password, salt);
  const account = {
    name: name.trim(),
    email: normalizedEmail,
    jobTitle: jobTitle.trim().slice(0, MAX_JOB_TITLE_LENGTH),
    location: location.trim(),
    salt: Array.from(salt),
    passwordHash,
  };

  saveAccounts([...accounts, account]);
  return {
    name: account.name,
    email: account.email,
    jobTitle: account.jobTitle,
    location: account.location,
    avatar: '',
  };
}

export async function signInDemoAccount(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  const account = getAccounts().find((savedAccount) => savedAccount.email === normalizedEmail);

  if (!account) {
    throw new Error('No account found for this email in this browser. Create an account first.');
  }

  const passwordHash = await hashPassword(password, account.salt);
  if (passwordHash !== account.passwordHash) {
    throw new Error('The email or password is incorrect.');
  }

  return {
    name: account.name,
    email: account.email,
    jobTitle: account.jobTitle || '',
    location: account.location || '',
    avatar: account.avatar || '',
  };
}

export function updateDemoAccountAvatar(email, avatar) {
  const normalizedEmail = email.trim().toLowerCase();
  const accounts = getAccounts();
  const accountIndex = accounts.findIndex((account) => account.email === normalizedEmail);

  if (accountIndex === -1) {
    throw new Error('Could not find this demo account in browser storage. Sign in again and retry.');
  }

  const updatedAccounts = accounts.slice();
  updatedAccounts[accountIndex] = { ...updatedAccounts[accountIndex], avatar };
  saveAccounts(updatedAccounts);
}
