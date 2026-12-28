import Link from 'next/link';
import { useTranslations } from 'next-intl';
import {
  featuredWork,
  otherWork,
  secondaryWork,
  type WorkProject,
} from '@/lib/work';
import { MediaSlot } from '@/components/work/MediaSlot';
import { BrandName } from '@/components/work/BrandName';
import { BlueprintNote } from '@/components/BlueprintNote';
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

function TitleLink({
  project,
  name,
}: {
  project: WorkProject;
  name: string;
}) {
  return (
    <Link href={`/work/${project.slug}`} className="title-link">
      <BrandName name={name} accent={project.accent} />
    </Link>
  );
}

const SECONDARY_LAYOUT: Record<
  string,
  { className: string; ratio: string; note: string; noteClassName?: string }
> = {
  calculizky: {
    className: 'col-span-4 md:col-span-5',
    ratio: '4 / 5',
    note: '4:5',
  },
  bitacorizky: {
    className: 'col-span-4 md:col-span-6 md:col-start-7 md:mt-24',
    ratio: '16 / 10',
    note: '16:10 · +96px',
    noteClassName: 'hidden md:block',
  },
};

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
    <section id={id} className="section-pad scroll-anchor border-t border-line">
      <Heading className="text-[28px] font-medium tracking-[-0.02em] md:text-[32px]">
        {t('title')}
      </Heading>
      <BlueprintNote className="mt-2 block md:hidden">
        gap 14 · bg #1C1C1C
      </BlueprintNote>
      <BlueprintNote className="mt-2 hidden md:block">
        gap 24 · bg #1C1C1C
      </BlueprintNote>

      {featured ? (
        <article className="site-grid mt-10 items-start gap-y-6 md:mt-14">
          <MediaSlot
            label={shot}
            className="col-span-4 md:col-span-7"
            note="16:10"
          />
          <div className="col-span-4 md:col-span-5">
            <p className="ed-meta">{tWork('featured')}</p>
            <h3 className="mt-3 text-[28px] font-medium leading-[1.25] tracking-[-0.02em]">
              <TitleLink
                project={featured}
                name={t(`${featured.i18nKey}.name`)}
              />
            </h3>
            <p className="mt-2 text-[16px] text-fg-muted">
              {t(`${featured.i18nKey}.tagline`)}
            </p>
            <p className="mt-4 text-[16px] leading-[1.6] text-fg-muted">
              {t(`${featured.i18nKey}.description`)}
            </p>
            <p className="mt-4 font-mono text-[11px] leading-[1.5] tracking-[0.02em] text-fg-muted">
              {featured.stack}
            </p>
            <ProjectLinks project={featured} caseLabel={caseLabel} />
          </div>
        </article>
      ) : null}

      <div className="site-grid mt-16 items-start gap-y-12 md:mt-20">
        {secondaryWork.map((project) => {
          const layout = SECONDARY_LAYOUT[project.slug] ?? {
            className: 'col-span-4 md:col-span-6',
            ratio: '16 / 10',
            note: '16:10',
          };
          return (
            <article key={project.slug} className={layout.className}>
              <MediaSlot
                label={shot}
                ratio={layout.ratio}
                note={layout.note}
                noteClassName={layout.noteClassName}
              />
              <h3 className="mt-5 text-[22px] font-medium leading-[1.25] tracking-[-0.02em]">
                <TitleLink
                  project={project}
                  name={t(`${project.i18nKey}.name`)}
                />
              </h3>
              <p className="mt-2 text-[16px] text-fg-muted">
                {t(`${project.i18nKey}.tagline`)}
              </p>
              <p className="mt-3 text-[16px] leading-[1.6] text-fg-muted">
                {t(`${project.i18nKey}.description`)}
              </p>
              <p className="mt-3 font-mono text-[11px] leading-[1.5] tracking-[0.02em] text-fg-muted">
                {project.stack}
              </p>
              <ProjectLinks project={project} caseLabel={caseLabel} />
            </article>
          );
        })}
      </div>

      <div className="site-grid mt-16 items-start md:mt-20">
        <h3 className="ed-meta col-span-4 md:col-span-3">{t('other')}</h3>
        <BlueprintNote className="col-span-4 hidden md:col-span-1 md:block">
          col 4
        </BlueprintNote>
        <ul className="col-span-4 mt-6 md:col-span-8 md:col-start-5 md:mt-0">
          {otherWork.map((project) => (
            <li
              key={project.slug}
              className={cn('border-t border-line py-6')}
            >
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-[18px] font-medium leading-[1.25] tracking-[-0.02em]">
                  <TitleLink
                    project={project}
                    name={t(`${project.i18nKey}.name`)}
                  />
                </h3>
                {t.has(`${project.i18nKey}.badge`) ? (
                  <span className="ed-meta normal-case tracking-[0.02em]">
                    {t(`${project.i18nKey}.badge`)}
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-[16px] leading-[1.6] text-fg-muted">
                {t(`${project.i18nKey}.description`)}
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4">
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
