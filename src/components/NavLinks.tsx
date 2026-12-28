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

function isActive(href: string, pathname: string, hash: string) {
  if (href.startsWith('/#')) {
    return pathname === '/' && hash === href.slice(1);
  }
  if (href === '/work') {
    return pathname === '/work' || pathname.startsWith('/work/');
  }
  return pathname === href;
}

export function NavLinks({
  onNavigate,
  className,
}: {
  onNavigate?: () => void;
  className?: string;
}) {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const hash = useHash();

  return (
    <nav className={className} aria-label={t('label')}>
      {NAV_ITEMS.map((item) => {
        const label = t(item.key);
        const active = !('download' in item && item.download)
          ? isActive(item.href, pathname, hash)
          : false;
        const itemClassName = cn('nav-link', active && 'is-active');

        if ('download' in item && item.download) {
          return (
            <a
              key={item.key}
              href={item.href}
              download
              className={itemClassName}
              onClick={onNavigate}
            >
              {label}
            </a>
          );
        }

        return (
          <Link
            key={item.key}
            href={item.href}
            className={itemClassName}
            aria-current={active ? 'page' : undefined}
            onClick={onNavigate}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
