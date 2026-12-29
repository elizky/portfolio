'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

export function CalLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  const t = useTranslations('contact');
  const [opening, setOpening] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="cta-dash"
      aria-busy={opening}
      onClick={() => {
        setOpening(true);
        window.setTimeout(() => setOpening(false), 1600);
      }}
    >
      {opening ? t('opening') : children}
    </a>
  );
}
