'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Locale } from '@/lib/config';
import { setUserLocale } from '@/lib/service';
import { cn } from '@/lib/utils';
import { NavLinks } from '@/components/NavLinks';
import { BlueprintNote, Bp } from '@/components/BlueprintNote';

const DESKTOP_NAV = '(min-width: 768px)';

function LocaleSwitch({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex items-center gap-1 text-[14px] font-medium leading-none',
        className,
      )}
    >
      <button
        type="button"
        className={cn(
            'locale-btn pressable',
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
            'locale-btn pressable',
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
  const tHero = useTranslations('hero');
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const pendingHash = useRef<string | null>(null);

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
    const scrollY = window.scrollY;
    const previousHtml = html.style.overflow;
    const previousBody = body.style.overflow;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    return () => {
      html.style.overflow = previousHtml;
      body.style.overflow = previousBody;
      const id = pendingHash.current;
      pendingHash.current = null;
      if (id) {
        requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
          window.history.replaceState(null, '', `/#${id}`);
          window.dispatchEvent(new HashChangeEvent('hashchange'));
        });
        return;
      }
      window.scrollTo(0, scrollY);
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

  function onOverlayNavigate(href: string) {
    if (href.startsWith('/#') && window.location.pathname === '/') {
      pendingHash.current = href.slice(2);
    }
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 bg-bg">
      <div
        className={cn(
          'relative z-30 site-container flex items-center justify-between bg-bg',
          open && 'invisible pointer-events-none',
        )}
        style={{ height: 'var(--header-height)' }}
        aria-hidden={open}
      >
        <Link href="/" className="brand-link relative z-10" onClick={close}>
          Izky
        </Link>

        <NavLinks className="absolute inset-x-0 hidden items-center justify-center gap-7 md:flex" />

        <LocaleSwitch locale={locale} className="relative z-10 hidden md:flex" />

        <button
          type="button"
          className={cn('menu-toggle relative z-10', open && 'is-open')}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? t('closeMenu') : t('openMenu')}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-toggle-bar" />
          <span className="menu-toggle-bar" />
        </button>
      </div>
      <div className={cn('site-container', open && 'invisible')} aria-hidden={open}>
        <div className="border-b border-line" />
        <Bp
          m="sticky · flex · h 72"
          d="position: sticky · top: 0 · display: flex · justify-between · items-center · height: 88px"
          className="py-1"
        />
      </div>

      {open ? (
        <div id={panelId} className="menu-overlay md:hidden">
          <div className="menu-overlay-guides" aria-hidden="true">
            {Array.from({ length: 4 }, (_, index) => (
              <span key={index} />
            ))}
          </div>
          <div className="relative z-10 flex min-h-0 flex-1 flex-col">
            <div
              className="site-container flex shrink-0 items-center justify-between"
              style={{ height: 'var(--header-height)' }}
            >
              <Link href="/" className="brand-link" onClick={close}>
                Izky
              </Link>
              <button
                type="button"
                className="menu-toggle is-open"
                aria-expanded
                aria-controls={panelId}
                aria-label={t('closeMenu')}
                data-menu-close
                onClick={close}
              >
                <span className="menu-toggle-bar" />
                <span className="menu-toggle-bar" />
              </button>
            </div>
            <div className="site-container flex min-h-0 flex-1 flex-col pb-8 pt-6">
              <BlueprintNote className="mb-4 block">
                position: fixed · inset: 0 · height: 100dvh
              </BlueprintNote>
              <div className="grid min-h-0 grid-cols-4 gap-[14px]">
                <NavLinks
                  onNavigate={onOverlayNavigate}
                  className="col-span-3 flex flex-col gap-5"
                  linkClassName="menu-overlay-link"
                />
                <BlueprintNote className="col-span-1 pt-2 whitespace-nowrap">
                  flex-col · gap: 20px
                </BlueprintNote>
              </div>
              <div className="mt-auto flex flex-col gap-4 pt-16">
                <LocaleSwitch locale={locale} />
                <p className="font-mono text-[11px] font-normal leading-[1.18] tracking-[0.04em] text-[#8A8A8A]">
                  {tHero.rich('nowRole', {
                    company: (chunks) => (
                      <span className="whitespace-nowrap">{chunks}</span>
                    ),
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
