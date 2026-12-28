'use client';

import Link from 'next/link';
import { useEffect, useId, useState, useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useTranslations } from 'next-intl';
import { Locale } from '@/lib/config';
import { setUserLocale } from '@/lib/service';
import { cn } from '@/lib/utils';
import { NavLinks } from '@/components/NavLinks';

const emptySubscribe = () => () => {};
const DESKTOP_NAV = '(min-width: 768px)';

function ThemeToggle({
  lightLabel,
  darkLabel,
}: {
  lightLabel: string;
  darkLabel: string;
}) {
  const { setTheme, resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const isLight = mounted && resolvedTheme === 'light';

  return (
    <button
      type="button"
      className="pressable -m-2 inline-flex size-10 shrink-0 items-center justify-center text-fg"
      aria-label={isLight ? darkLabel : lightLabel}
      onClick={() => {
        setTheme(isLight ? 'dark' : 'light');
      }}
    >
      {isLight ? <Moon className="size-4" /> : <Sun className="size-4" />}
    </button>
  );
}

function LocaleSwitch({ locale }: { locale: Locale }) {
  return (
    <div className="flex items-center gap-1 text-[14px] font-medium leading-none">
      <button
        type="button"
        className={cn(
          'pressable',
          locale === 'en' ? 'text-fg' : 'text-fg-muted',
        )}
        aria-pressed={locale === 'en'}
        onClick={() => setUserLocale('en')}
      >
        EN
      </button>
      <span className="text-fg-muted" aria-hidden="true">
        /
      </span>
      <button
        type="button"
        className={cn(
          'pressable',
          locale === 'es' ? 'text-fg' : 'text-fg-muted',
        )}
        aria-pressed={locale === 'es'}
        onClick={() => setUserLocale('es')}
      >
        ES
      </button>
    </div>
  );
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = useTranslations('nav');
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const body = document.body;
    const previousHtml = html.style.overflow;
    const previousBody = body.style.overflow;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    return () => {
      html.style.overflow = previousHtml;
      body.style.overflow = previousBody;
    };
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_NAV);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className="relative z-10">
      <div
        className="site-container flex items-center justify-between border-b border-line"
        style={{ height: 'var(--header-height)' }}
      >
        <Link
          href="/"
          className="brand-link"
          onClick={close}
        >
          Izky
        </Link>

        <div className="hidden items-center justify-end gap-7 md:flex">
          <NavLinks className="flex items-center gap-7" />
          <ThemeToggle lightLabel={t('themeLight')} darkLabel={t('themeDark')} />
          <LocaleSwitch locale={locale} />
        </div>

        <button
          type="button"
          className="pressable inline-flex h-10 items-center rounded-[var(--r-sm)] border border-line px-4 text-[15px] font-medium text-fg md:hidden"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? t('close') : t('menu')}
        </button>
      </div>

      {open ? (
        <div
          id={panelId}
          className="border-t border-line bg-bg md:hidden"
        >
          <div className="site-container flex flex-col gap-5 py-6">
            <NavLinks
              onNavigate={close}
              className="flex flex-col gap-5"
            />
            <div className="flex items-center gap-7">
              <ThemeToggle
                lightLabel={t('themeLight')}
                darkLabel={t('themeDark')}
              />
              <LocaleSwitch locale={locale} />
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
