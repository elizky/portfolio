import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLocale, getTranslations } from 'next-intl/server';
import { CaseStudy } from '@/components/work/CaseStudy';
import { JsonLd } from '@/components/JsonLd';
import { getWork, WORK } from '@/lib/work';
import {
  absoluteUrl,
  breadcrumbJsonLd,
  creativeWorkJsonLd,
  pageJsonLd,
  pageMetadata,
  SCHEMA_CREATIVE,
  SCHEMA_SOFTWARE,
} from '@/lib/seo';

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
  const description = tMeta(`cases.${project.i18nKey}`);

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

  const locale = await getLocale();
  const tMeta = await getTranslations({ locale, namespace: 'meta' });
  const tNav = await getTranslations({ locale, namespace: 'nav' });
  const tWork = await getTranslations({ locale, namespace: 'selectedWork' });
  const name = tWork(`${project.i18nKey}.name`);
  const description = tMeta(`cases.${project.i18nKey}`);
  const software = project.slug !== 'fondo-agencia';
  const path = `/work/${project.slug}`;

  return (
    <>
      <JsonLd
        data={pageJsonLd([
          creativeWorkJsonLd({
            type: software ? SCHEMA_SOFTWARE : SCHEMA_CREATIVE,
            name,
            description,
            path,
            image: project.image
              ? absoluteUrl(project.image.src)
              : undefined,
            extra: software
              ? {
                  applicationCategory: 'WebApplication',
                  operatingSystem: 'Web',
                }
              : undefined,
          }),
          breadcrumbJsonLd([
            { name: tNav('home'), path: '/' },
            { name: tMeta('workIndexTitle'), path: '/work' },
            { name, path },
          ]),
        ])}
      />
      <CaseStudy project={project} />
    </>
  );
}
