import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { NAV_ITEMS } from '@/lib/nav';

export default function Footer() {
  const tNav = useTranslations('nav');
  const tFooter = useTranslations('footer');

  return (
    <footer className="relative z-10 border-t border-line">
      <div className="site-container flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between md:py-9">
        <p className="order-2 text-[14px] font-normal text-fg-muted md:order-1">
          {tFooter('copyright')}
        </p>
        <nav
          className="order-1 flex flex-wrap gap-5 md:order-2 md:justify-end"
          aria-label={tNav('label')}
        >
          {NAV_ITEMS.map((item) => {
            const label = tNav(item.key);
            if ('download' in item && item.download) {
              return (
                <a key={item.key} href={item.href} download className="nav-link">
                  {label}
                </a>
              );
            }
            return (
              <Link key={item.key} href={item.href} className="nav-link">
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
