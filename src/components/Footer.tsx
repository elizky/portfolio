import { useTranslations } from 'next-intl';
import { NavLinks } from '@/components/NavLinks';

export default function Footer() {
  const tFooter = useTranslations('footer');

  return (
    <footer className="relative z-10 border-t border-line">
      <div className="site-container flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between md:py-9">
        <p className="order-2 text-[14px] font-normal text-fg-muted md:order-1">
          {tFooter('copyright')}
        </p>
        <NavLinks className="order-1 flex flex-wrap gap-5 md:order-2 md:justify-end" />
      </div>
    </footer>
  );
}
