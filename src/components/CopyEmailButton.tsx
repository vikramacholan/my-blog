'use client';

import { useEffect, useState } from 'react';

type CopyStatus = 'idle' | 'copied' | 'failed';

function legacyCopy(text: string) {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand('copy');
  textarea.remove();
  return copied;
}

export default function CopyEmailButton({ email, className }: { email: string; className?: string }) {
  const [status, setStatus] = useState<CopyStatus>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const timer = setTimeout(() => setStatus('idle'), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('copied');
    } catch {
      // Clipboard API is unavailable on insecure origins and some locked-down corporate browsers.
      setStatus(legacyCopy(email) ? 'copied' : 'failed');
    }
  }

  const label = { idle: 'Copy email', copied: 'Email copied', failed: 'Copy failed' }[status];
  const announcement = {
    idle: '',
    copied: `${email} copied to clipboard`,
    failed: `Could not copy. The email address is ${email}`,
  }[status];

  return (
    <>
      <button type="button" onClick={copyEmail} className={className}>
        {label}
      </button>
      <span role="status" className="sr-only">{announcement}</span>
    </>
  );
}
