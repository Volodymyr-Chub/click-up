import { isEnglishName, MAX_NAME_LENGTH, sanitizeEnglishName } from './demoAccounts';

describe('isEnglishName', () => {
  it('accepts English names with spaces, apostrophes, and hyphens', () => {
    expect(isEnglishName('Mary Jane')).toBe(true);
    expect(isEnglishName('O’Connor-Smith')).toBe(true);
  });

  it('rejects names with non-English characters or no letters', () => {
    expect(isEnglishName('Алексей')).toBe(false);
    expect(isEnglishName('John2')).toBe(false);
    expect(isEnglishName('  ')).toBe(false);
  });

  it('removes Cyrillic letters and digits while typing', () => {
    expect(sanitizeEnglishName('Joнh2n  Doe')).toBe('John Doe');
    expect(sanitizeEnglishName('Иван123')).toBe('');
  });

  it('limits names to 12 characters', () => {
    expect(sanitizeEnglishName('Christopherson')).toHaveLength(MAX_NAME_LENGTH);
    expect(sanitizeEnglishName('Alexander Smith')).toBe('Alexander Sm');
  });
});
