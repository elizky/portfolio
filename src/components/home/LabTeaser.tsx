import Link from 'next/link';
import { useTranslations } from 'next-intl';

export function LabTeaser() {
  const t = useTranslations('lab');

  return (
    <section id="lab" className="section-pad scroll-mt-8 border-t border-line">
      <div className="site-grid">
        <div className="col-span-4 md:col-span-7">
          <p className="ed-meta">{t('title')}</p>
          <p className="mt-4 max-w-[34rem] text-[20px] leading-[1.45] text-fg-muted">
            {t('lead')}
          </p>
          <Link href="/lab" className="ed-cta mt-6 inline-block">
            {t('cta')}
          </Link>
        </div>
      </div>
    </section>
  );
}
