import { useState } from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

/** Sends a form to Formspree. Messages arrive in the inbox set up on formspree.io. */
export function useFormspree(formId: string) {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function send(data: Record<string, string>) {
    setStatus('sending');
    setError('');
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.errors?.[0]?.message || `The form service answered ${res.status}.`);
      }
      setStatus('sent');
    } catch (e) {
      setStatus('error');
      setError(e instanceof Error ? e.message : 'The message could not be sent.');
    }
  }

  return { status, error, send, reset: () => setStatus('idle') };
}
