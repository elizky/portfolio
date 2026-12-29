'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { NAV_ITEMS } from '@/lib/nav';
import { cn } from '@/lib/utils';

function useHash() {
  const [hash, setHash] = useState('');

  useEffect(() => {
    const sync = () => setHash(window.location.hash);
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  return hash;
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function isActive(href: string, pathname: string, hash: string) {
  if (href.startsWith('/#')) {
    return pathname === '/' && hash === href.slice(1);
  }
  if (href !== '/' && pathname.startsWith(href)) {
    return true;
  }
  return pathname === href;
}

function scrollToHash(hash: string) {
  const id = hash.replace('#', '');
  const node = document.getElementById(id);
  if (!node) return;
  node.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  });
}

export function NavLinks({
  onNavigate,
  className,
  linkClassName,
  ariaLabel,
}: {
  onNavigate?: (href: string) => void;
  className?: string;
  linkClassName?: string;
  ariaLabel?: string;
}) {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const hash = useHash();

  return (
    <nav className={className} aria-label={ariaLabel ?? t('label')}>
      {NAV_ITEMS.map((item) => {
        const label = t(item.key);
        const active = isActive(item.href, pathname, hash);
        const itemClassName = cn(
          'nav-link',
          active && 'is-active',
          linkClassName,
        );
        const isHash = item.href.startsWith('/#');

        return (
          <Link
            key={item.key}
            href={item.href}
            className={itemClassName}
            aria-current={active ? 'page' : undefined}
            onClick={(event) => {
              if (isHash && pathname === '/') {
                event.preventDefault();
                if (onNavigate) {
                  onNavigate(item.href);
                  return;
                }
                const nextHash = item.href.slice(1);
                scrollToHash(nextHash);
                window.history.replaceState(null, '', item.href);
                window.dispatchEvent(new HashChangeEvent('hashchange'));
                return;
              }
              onNavigate?.(item.href);
            }}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
