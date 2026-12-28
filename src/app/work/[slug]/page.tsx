import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLocale, getTranslations } from 'next-intl/server';
import { CaseStudy } from '@/components/work/CaseStudy';
import { getWork, WORK } from '@/lib/work';
import { pageMetadata } from '@/lib/seo';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return WORK.map((project) => ({ slug: project.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getWork(slug);
  if (!project) notFound();

  const locale = await getLocale();
  const tMeta = await getTranslations({ locale, namespace: 'meta' });
  const tWork = await getTranslations({ locale, namespace: 'selectedWork' });
  const name = tWork(`${project.i18nKey}.name`);
  const description = tWork(`${project.i18nKey}.description`);

  return pageMetadata({
    title: tMeta('workTitle', { name }),
    description,
    path: `/work/${project.slug}`,
    locale,
  });
}

export default async function WorkCase({ params }: PageProps) {
  const { slug } = await params;
  const project = getWork(slug);
  if (!project) notFound();
  return <CaseStudy project={project} />;
}
