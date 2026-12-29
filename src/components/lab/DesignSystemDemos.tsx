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
  const tHero = useTranslations('hero');
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div>
      <p className="ds-spec mb-3" aria-hidden="true" inert>
        position: relative · menu 100dvh · position: absolute · inset: 0
      </p>
      <div className="relative flex h-[28rem] flex-col overflow-hidden border border-line bg-bg">
        <div
          className="pointer-events-none absolute inset-0 grid grid-cols-4 gap-[14px] px-5"
          aria-hidden="true"
        >
          {Array.from({ length: 4 }, (_, index) => (
            <span
              key={index}
              className="block h-full"
              style={{
                boxShadow:
                  'inset 1px 0 0 var(--grid), inset -1px 0 0 var(--grid)',
              }}
            />
          ))}
        </div>
        <div className="relative z-10 flex h-14 shrink-0 items-center justify-between px-5">
          <span className="brand-link">Izky</span>
          <button
            type="button"
            className={cn('menu-toggle', open && 'is-open')}
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? t('close') : t('menu')}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-toggle-bar" />
            <span className="menu-toggle-bar" />
          </button>
        </div>
        {open ? (
          <div
            id={panelId}
            className="relative z-10 flex min-h-0 flex-1 flex-col px-5 pb-6 pt-4"
          >
            <p className="ds-spec mb-4" aria-hidden="true" inert>
              display: flex · flex-direction: column · gap: 20px · height: 100dvh
            </p>
            <div className="flex flex-col gap-5">
              <span className="menu-overlay-link">{tNav('work')}</span>
              <span className="menu-overlay-link">{tNav('lab')}</span>
              <span className="menu-overlay-link">{tNav('contact')}</span>
            </div>
            <p className="mt-auto font-mono text-[11px] font-normal leading-[1.18] tracking-[0.04em] text-[#8A8A8A]">
              {tHero.rich('nowRole', {
                company: (chunks) => (
                  <span className="whitespace-nowrap">{chunks}</span>
                ),
              })}
            </p>
          </div>
        ) : null}
      </div>
      <p className="ds-meta mt-3">{t('menuPatternBody')}</p>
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
