import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudy } from '@/components/work/CaseStudy';
import { getWork, WORK, type WorkSlug } from '@/lib/work';

type PageProps = {
  params: Promise<{ slug: string }>;
};

const TITLES: Record<WorkSlug, string> = {
  kinecta: 'Kinecta',
  calculizky: 'Calculizky',
  bitacorizky: 'Bitacorizky',
  dividizky: 'Dividizky',
  'fondo-agencia': 'Fondo Agencia',
  fulbito: 'Fulbito',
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
  return { title: TITLES[project.slug] };
}

export default async function WorkCase({ params }: PageProps) {
  const { slug } = await params;
  const project = getWork(slug);
  if (!project) notFound();
  return <CaseStudy project={project} />;
}
