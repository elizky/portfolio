'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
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
  const timer = useRef(0);

  useEffect(() => {
    return () => window.clearTimeout(timer.current);
  }, []);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(SITE_EMAIL);
      setStatus('copied');
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setStatus('idle'), 2000);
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
  const copied = status === 'copied';

  return (
    <>
      <button type="button" className="cta-dash pressable" onClick={onCopy}>
        <span className="copy-icons" aria-hidden="true">
          <Copy width={16} height={16} className={copied ? 'is-off' : undefined} />
          <Check width={16} height={16} className={copied ? undefined : 'is-off'} />
        </span>
        {copied ? copiedLabel : copyLabel}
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
