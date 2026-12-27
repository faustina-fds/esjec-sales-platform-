import { BRAND_INFO } from './platformData';

export type SendStatus = 'idle' | 'sending' | 'sent' | 'failed';

// Emails a form to the team using formsubmit.co
export async function sendToTeam(subject: string, fields: Record<string, string>): Promise<boolean> {
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${BRAND_INFO.email}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: subject, ...fields }),
    });
    const data = await res.json();
    return res.ok && String(data.success) === 'true';
  } catch {
    return false;
  }
}
