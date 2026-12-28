'use client';

import { useState } from 'react';
import { Copy } from 'lucide-react';
import { SITE_EMAIL } from '@/lib/site';

export function CopyEmail({
  copyLabel,
  copiedLabel,
  failedLabel,
  emailId,
}: {
  copyLabel: string;
  copiedLabel: string;
  failedLabel: string;
  emailId: string;
}) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(SITE_EMAIL);
      setStatus('copied');
      window.setTimeout(() => setStatus('idle'), 2000);
    } catch {
      const node = document.getElementById(emailId);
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
    <>
      <button type="button" className="cta-dash pressable" onClick={onCopy}>
        <Copy className="size-4" aria-hidden="true" />
        {status === 'copied' ? copiedLabel : copyLabel}
      </button>
      <p aria-live="polite" className="sr-only">
        {live}
      </p>
      {status === 'failed' ? (
        <p className="text-[14px] text-fg-muted">{failedLabel}</p>
      ) : null}
    </>
  );
}
