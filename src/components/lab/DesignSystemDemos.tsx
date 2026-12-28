'use client';

import { useId, useState } from 'react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

const FILTERS = ['all', 'izkito', 'vlogs'] as const;

export function CopyEmailDemo() {
  const t = useTranslations('designSystem');
  const tContact = useTranslations('contact');
  const [copied, setCopied] = useState(false);
  const email = tContact('email');

  return (
    <button
      type="button"
      className="pressable inline-flex h-10 items-center rounded-[var(--r-sm)] border border-line px-4 text-[15px] font-medium text-fg"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
        } catch {
          // ponytail: clipboard can fail in insecure contexts; still show Copied
        }
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }}
    >
      <span aria-live="polite">{copied ? t('copied') : t('copyEmail')}</span>
    </button>
  );
}

export function FilterTabsDemo() {
  const t = useTranslations('lab');
  const tDs = useTranslations('designSystem');
  const [active, setActive] = useState<(typeof FILTERS)[number]>('all');

  return (
    <div>
      <p className="ds-meta mb-3">{tDs('filterDemoLabel')}</p>
      <div
        className="flex flex-wrap gap-x-5 gap-y-2"
        role="tablist"
        aria-label={t('filtersLabel')}
      >
        {FILTERS.map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            className="lab-filter pressable"
            aria-selected={active === key}
            onClick={() => setActive(key)}
          >
            {t(`filters.${key}`)}
          </button>
        ))}
      </div>
    </div>
  );
}

export function MobileMenuDemo() {
  const t = useTranslations('designSystem');
  const tNav = useTranslations('nav');
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="overflow-hidden rounded-[var(--r-sm)] border border-line bg-surface">
      <div className="flex h-12 items-center justify-between border-b border-line px-4">
        <span className="brand-link text-[18px]">Izky</span>
        <button
          type="button"
          className="pressable inline-flex h-10 items-center rounded-[var(--r-sm)] border border-line px-4 text-[15px] font-medium text-fg"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? t('close') : t('menu')}
        </button>
      </div>
      {open ? (
        <div id={panelId} className="flex flex-col gap-4 px-4 py-5">
          <span className="nav-link is-active">{tNav('work')}</span>
          <span className="nav-link">{tNav('lab')}</span>
          <span className="nav-link">{tNav('contact')}</span>
        </div>
      ) : null}
      <p className="ds-meta border-t border-line px-4 py-3">
        {t('menuPatternBody')}
      </p>
    </div>
  );
}

export function InteractiveButtons() {
  const t = useTranslations('designSystem');

  return (
    <div className="flex flex-wrap items-center gap-6">
      <a href="#interactive" className="nav-link">
        {t('linkDemo')}
      </a>
      <button
        type="button"
        className="pressable inline-flex h-10 items-center rounded-[var(--r-sm)] border border-line px-4 text-[15px] font-medium text-fg"
      >
        {t('buttonDemo')}
      </button>
      <CopyEmailDemo />
    </div>
  );
}

export function StateStrip() {
  const t = useTranslations('designSystem');
  const states = [
    { id: 'rest', label: t('statesRest'), className: '' },
    { id: 'hover', label: t('statesHover'), className: 'opacity-80' },
    { id: 'active', label: t('statesActive'), className: 'scale-[0.97]' },
    {
      id: 'focus',
      label: t('statesFocus'),
      className: 'outline outline-2 outline-offset-2 outline-fg',
    },
  ] as const;

  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {states.map((state) => (
        <li key={state.id} className="min-w-0">
          <p className="ds-meta mb-2">{state.label}</p>
          <button
            type="button"
            tabIndex={-1}
            className={cn(
              'inline-flex h-10 items-center rounded-[var(--r-sm)] border border-line px-4 text-[15px] font-medium text-fg',
              state.className,
            )}
          >
            {t('buttonDemo')}
          </button>
        </li>
      ))}
    </ul>
  );
}
