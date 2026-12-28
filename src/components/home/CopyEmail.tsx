'use client';

import { useState } from 'react';
import { SITE_EMAIL, SITE_EMAIL_ID } from '@/lib/site';

export function CopyEmail({
  copyLabel,
  copiedLabel,
  failedLabel,
}: {
  copyLabel: string;
  copiedLabel: string;
  failedLabel: string;
}) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(SITE_EMAIL);
      setStatus('copied');
      window.setTimeout(() => setStatus('idle'), 2000);
    } catch {
      const node = document.getElementById(SITE_EMAIL_ID);
      if (node) {
        const range = document.createRange();
        range.selectNodeContents(node);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setStatus('failed');
    }
  }

  const live =
    status === 'copied' ? copiedLabel : status === 'failed' ? failedLabel : '';

  return (
    <div className="flex flex-col items-start gap-2">
      <button type="button" className="ed-cta" onClick={onCopy}>
        {status === 'copied' ? copiedLabel : copyLabel}
      </button>
      <p aria-live="polite" className="sr-only">
        {live}
      </p>
      {status === 'failed' ? (
        <p className="text-[14px] text-fg-muted">{failedLabel}</p>
      ) : null}
    </div>
  );
}
