import Link from 'next/link';
import { useTranslations } from 'next-intl';
import {
  featuredWork,
  otherWork,
  secondaryWork,
  type WorkProject,
} from '@/lib/work';
import { MediaSlot } from '@/components/work/MediaSlot';
import { cn } from '@/lib/utils';

function ProjectLinks({
  project,
  caseLabel,
}: {
  project: WorkProject;
  caseLabel: string;
}) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[15px] font-medium">
      <Link href={`/work/${project.slug}`} className="ed-cta">
        {caseLabel}
      </Link>
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="ed-cta"
        >
          {project.liveLabel}
        </a>
      ) : null}
    </div>
  );
}

export function SelectedWork({
  heading = 'h2',
  id = 'work',
}: {
  heading?: 'h1' | 'h2';
  id?: string;
}) {
  const t = useTranslations('selectedWork');
  const tWork = useTranslations('work');
  const Heading = heading;
  const shot = tWork('screenshot');
  const caseLabel = tWork('caseStudy');
  const featured = featuredWork[0];

  return (
    <section id={id} className="section-pad scroll-mt-8 border-t border-line">
      <Heading className="text-[28px] font-medium tracking-[-0.02em] md:text-[32px]">
        {t('title')}
      </Heading>

      {featured ? (
        <article className="site-grid mt-10 items-start gap-y-6 md:mt-14">
          <MediaSlot
            label={shot}
            className="col-span-4 md:col-span-7"
          />
          <div className="col-span-4 md:col-span-5">
            <p className="ed-meta">{tWork('featured')}</p>
            <h3 className="mt-3 text-[28px] font-medium leading-[1.25] tracking-[-0.02em]">
              <Link href={`/work/${featured.slug}`} className="ed-cta no-underline">
                {t(`${featured.i18nKey}.name`)}
              </Link>
            </h3>
            <p className="mt-2 text-[16px] text-fg-muted">
              {t(`${featured.i18nKey}.tagline`)}
            </p>
            <p className="mt-4 text-[16px] leading-[1.6] text-fg-muted">
              {t(`${featured.i18nKey}.description`)}
            </p>
            <p className="mt-4 font-mono text-[11px] leading-[1.5] tracking-[0.02em] text-tech">
              {featured.stack}
            </p>
            <ProjectLinks project={featured} caseLabel={caseLabel} />
          </div>
        </article>
      ) : null}

      <div className="site-grid mt-16 gap-y-12 md:mt-20">
        {secondaryWork.map((project) => (
          <article key={project.slug} className="col-span-4 md:col-span-6">
            <MediaSlot label={shot} />
            <h3 className="mt-5 text-[22px] font-medium leading-[1.25] tracking-[-0.02em]">
              <Link href={`/work/${project.slug}`} className="ed-cta no-underline">
                {t(`${project.i18nKey}.name`)}
              </Link>
            </h3>
            <p className="mt-2 text-[16px] text-fg-muted">
              {t(`${project.i18nKey}.tagline`)}
            </p>
            <p className="mt-3 text-[16px] leading-[1.6] text-fg-muted">
              {t(`${project.i18nKey}.description`)}
            </p>
            <p className="mt-3 font-mono text-[11px] leading-[1.5] tracking-[0.02em] text-tech">
              {project.stack}
            </p>
            <ProjectLinks project={project} caseLabel={caseLabel} />
          </article>
        ))}
      </div>

      <div className="mt-16 md:mt-20">
        <h3 className="ed-meta">{t('other')}</h3>
        <ul className="mt-6">
          {otherWork.map((project) => (
            <li
              key={project.slug}
              className={cn(
                'grid gap-3 border-t border-line py-6 md:grid-cols-12 md:items-baseline',
              )}
            >
              <div className="md:col-span-4">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <Link
                    href={`/work/${project.slug}`}
                    className="ed-cta text-[18px] no-underline"
                  >
                    {t(`${project.i18nKey}.name`)}
                  </Link>
                  {t.has(`${project.i18nKey}.badge`) ? (
                    <span className="ed-meta normal-case tracking-[0.02em]">
                      {t(`${project.i18nKey}.badge`)}
                    </span>
                  ) : null}
                </div>
              </div>
              <p className="text-[16px] leading-[1.6] text-fg-muted md:col-span-5">
                {t(`${project.i18nKey}.description`)}
              </p>
              <div className="flex flex-wrap gap-x-4 md:col-span-3 md:justify-end">
                <Link href={`/work/${project.slug}`} className="ed-cta">
                  {caseLabel}
                </Link>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="ed-cta"
                  >
                    {project.liveLabel}
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
