import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';
import { BlueprintNote, Bp } from '@/components/BlueprintNote';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};

export default async function NotFound() {
  const t = await getTranslations('notFound');

  return (
    <section className="section-pad">
      <div className="site-grid items-start gap-y-10">
        <div className="col-span-4 md:col-span-7">
          <Bp
            m="font-size: 44px / font-weight: 500 · bg: #1C1C1C"
            d="font-size: 68px / font-weight: 500 · bg: #1C1C1C"
            className="mb-3"
          />
          <p className="ed-meta">404</p>
          <h1 className="mt-4 text-[44px] font-medium leading-none tracking-[-0.03em] md:text-[68px]">
            {t('title')}
          </h1>
          <p className="mt-6 max-w-[34rem] text-[20px] font-normal leading-[1.45] text-fg-muted">
            {t('body')}
          </p>
          <nav className="mt-8 flex flex-wrap gap-x-5 gap-y-3" aria-label={t('links')}>
            <BlueprintNote className="mb-2 w-full">
              display: flex · gap: 20px · bg: #1C1C1C
            </BlueprintNote>
            <Link href="/" className="ed-cta">
              {t('link')}
            </Link>
            <Link href="/work" className="ed-cta">
              {t('work')}
            </Link>
            <Link href="/lab" className="ed-cta">
              {t('lab')}
            </Link>
            <Link href="/#contact" className="ed-cta">
              {t('contact')}
            </Link>
          </nav>
        </div>
        <div className="col-span-4 md:col-span-5 md:flex md:justify-end">
          <div>
            <BlueprintNote className="mb-2 block">
              border: 1px dashed #2E2E2E · position: relative
            </BlueprintNote>
            <div className="signature-slot relative" aria-hidden="true">
              <span className="ed-meta">{t('fantasmita')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
