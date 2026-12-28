'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';

export default function Error({ error }: { error: Error }) {
  const t = useTranslations('error');
  const tNav = useTranslations('notFound');

  return (
    <section className="section-pad">
      <div className="site-grid items-start gap-y-10">
        <div className="col-span-4 md:col-span-7">
          <p className="ed-meta">500</p>
          <h1 className="mt-4 text-[44px] font-medium leading-none tracking-[-0.03em] md:text-[68px]">
            {t('title')}
          </h1>
          <p className="mt-6 max-w-[34rem] text-[20px] font-normal leading-[1.45] text-fg-muted">
            {t('desc')}
          </p>
          <p className="mt-4 font-mono text-[12px] leading-[1.5] text-fg-muted">
            {error.message}
          </p>
          <p className="mt-8">
            <Link href="/" className="ed-cta">
              {tNav('link')}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
