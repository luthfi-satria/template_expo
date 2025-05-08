import { isValidEmail } from './validators';

describe('check isValidEmail', () => {
  it('good email address', () => {
    const result = isValidEmail('some.one@example.com');
    expect(result).toBe(true);
  });

  it('bad email address', () => {
    const result = isValidEmail('some.one@example@com');
    expect(result).toBe(false);
  });
});
