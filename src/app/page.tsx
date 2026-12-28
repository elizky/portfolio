import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';
import { ContactBlock } from '@/components/home/ContactBlock';
import { Hero } from '@/components/home/Hero';
import { LabTeaser } from '@/components/lab/LabTeaser';
import { SelectedWork } from '@/components/home/SelectedWork';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'meta' });
  return pageMetadata({
    title: t('homeTitle'),
    description: t('homeDescription'),
    path: '/',
    locale,
  });
}

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork id="work" />
      <section className="section-pad border-t border-line">
        <LabTeaser />
      </section>
      <ContactBlock />
    </>
  );
}
