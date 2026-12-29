import { useTranslations } from 'next-intl';
import { NavLinks } from '@/components/NavLinks';
import { Bp } from '@/components/BlueprintNote';

export default function Footer() {
  const tFooter = useTranslations('footer');

  return (
    <footer className="relative z-10 border-t border-line">
      <div className="site-container py-8 md:py-9">
        <Bp
          m="border-t · flex-col · py 32"
          d="border-top: 1px solid #2E2E2E · padding-block: 36px · display: flex · justify-between"
          className="mb-4"
        />
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="order-2 text-[14px] font-normal text-fg-muted md:order-1">
            {tFooter('copyright')}
          </p>
          <NavLinks
            className="order-1 flex flex-wrap gap-5 md:order-2 md:justify-end"
            ariaLabel={tFooter('navLabel')}
          />
        </div>
      </div>
    </footer>
  );
}
