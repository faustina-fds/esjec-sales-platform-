const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/;

const DOMAIN_TYPOS: Record<string, string> = {
  'gmial.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gmail.con': 'gmail.com',
  'gamil.com': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahoo.con': 'yahoo.com',
  'hotmial.com': 'hotmail.com',
  'outlok.com': 'outlook.com',
};

export function checkEmail(value: string): string {
  const email = value.trim();
  if (!EMAIL_PATTERN.test(email) || email.includes('..')) {
    return 'Please enter a valid email, for example name@gmail.com';
  }
  const domain = email.split('@')[1].toLowerCase();
  if (DOMAIN_TYPOS[domain]) return `Did you mean @${DOMAIN_TYPOS[domain]}?`;
  return '';
}
