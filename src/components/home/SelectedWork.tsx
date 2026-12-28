import Link from 'next/link';
import { useTranslations } from 'next-intl';
import {
  featuredWork,
  otherWork,
  secondaryWork,
  WORK,
  type WorkProject,
} from '@/lib/work';
import { MediaSlot } from '@/components/work/MediaSlot';
import { BrandName } from '@/components/work/BrandName';
import { BlueprintNote, Bp } from '@/components/BlueprintNote';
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

function LetterNote({ project }: { project: WorkProject }) {
  const color = project.accent ?? '#EDEDED';
  return (
    <BlueprintNote className="mt-1 block whitespace-nowrap">
      {`::first-letter { color: ${color} }`}
    </BlueprintNote>
  );
}

const SECONDARY_LAYOUT: Record<
  string,
  { className: string; ratio: string; note: string }
> = {
  calculizky: {
    className: 'col-span-4 lg:col-span-5',
    ratio: '4 / 5',
    note: 'col 1–5 · aspect: 4/5 · bg: #232323',
  },
  bitacorizky: {
    className: 'col-span-4 lg:col-span-6 lg:col-start-7 lg:mt-24',
    ratio: '16 / 10',
    note: 'empty col 6 · col 7–12 · aspect: 16/10 · margin-top: 96px',
  },
};

const INDEX_OTHER_LAYOUT: Record<
  string,
  { className: string; ratio: string; note: string }
> = {
  dividizky: {
    className: 'col-span-4 lg:col-span-6',
    ratio: '16 / 10',
    note: 'col 1–6 · aspect: 16/10 · bg: #232323',
  },
  'fondo-agencia': {
    className: 'col-span-4 lg:col-span-5 lg:col-start-8 lg:mt-[88px]',
    ratio: '4 / 3',
    note: 'empty col 7 · col 8–12 · aspect: 4/3 · margin-top: 88px',
  },
  fulbito: {
    className: 'col-span-4 lg:col-span-7 lg:col-start-2 lg:mt-16',
    ratio: '16 / 10',
    note: 'col 2–8 · aspect: 16/10 · bg: #232323 · margin-top: 64px',
  },
};

function CopyBlock({
  project,
  featured,
}: {
  project: WorkProject;
  featured?: boolean;
}) {
  const t = useTranslations('selectedWork');
  const tWork = useTranslations('work');
  return (
    <>
      {featured ? <p className="ed-meta">{tWork('featured')}</p> : null}
      <h3
        className={cn(
          'font-medium leading-[1.25] tracking-[-0.02em]',
          featured
            ? 'mt-3 text-[28px]'
            : 'mt-5 text-[22px]',
        )}
      >
        <TitleLink project={project} name={t(`${project.i18nKey}.name`)} />
      </h3>
      <LetterNote project={project} />
      {t.has(`${project.i18nKey}.tagline`) ? (
        <p className="mt-2 text-[16px] text-fg-muted">
          {t(`${project.i18nKey}.tagline`)}
        </p>
      ) : null}
      <p className="mt-3 text-[16px] leading-[1.6] text-fg-muted">
        {t(`${project.i18nKey}.description`)}
      </p>
      <p className="mt-3 font-mono text-[11px] leading-[1.5] tracking-[0.02em] text-fg-muted">
        {project.stack}
      </p>
      <ProjectLinks project={project} caseLabel={tWork('viewCase')} />
    </>
  );
}

export function SelectedWork({
  heading = 'h2',
  id,
  variant = 'home',
}: {
  heading?: 'h1' | 'h2';
  id?: string;
  variant?: 'home' | 'index';
}) {
  const t = useTranslations('selectedWork');
  const tWork = useTranslations('work');
  const Heading = heading;
  const shot = tWork('screenshot');
  const featured = featuredWork[0];
  const isIndex = variant === 'index';

  return (
    <section
      id={id}
      className={cn(
        isIndex ? 'lab-page' : 'section-pad scroll-anchor border-t border-line',
      )}
    >
      {isIndex ? (
        <div className="site-grid">
          <div className="col-span-4 lg:col-span-7">
            <BlueprintNote className="mb-3 block md:hidden">
              col 1–4 · font-size: 32px / font-weight: 500 · padding-top: 48px
            </BlueprintNote>
            <BlueprintNote className="mb-3 hidden md:block lg:hidden">
              col 1–4 · font-size: 40px / font-weight: 500 · padding-top: 72px
            </BlueprintNote>
            <BlueprintNote className="mb-3 hidden lg:block">
              col 1–7 · font-size: 40px / font-weight: 500 · padding-top: 72px
            </BlueprintNote>
            <Heading className="text-[32px] font-medium leading-[1.25] tracking-[-0.02em] md:text-[40px] md:leading-[1.2]">
              {t('indexTitle')}
            </Heading>
            <p className="mt-5 max-w-[36em] text-[20px] font-normal leading-[1.45] text-fg">
              {t('lead')}
            </p>
          </div>
        </div>
      ) : (
        <>
          <div className="flex items-baseline justify-between gap-3.5 md:gap-6">
            <Heading className="text-[28px] font-medium tracking-[-0.02em] md:text-[32px]">
              {t('title')}
            </Heading>
            <Link href="/work" className="ed-cta shrink-0">
              {t('allWork')}
            </Link>
          </div>
          <Bp
            m="display: flex · justify-between · items-baseline · gap: 14px · bg: #1C1C1C"
            d="display: flex · justify-between · items-baseline · gap: 24px · bg: #1C1C1C"
            className="mt-2"
          />
          <BlueprintNote className="bp-safe-20 mt-1">
            safe-margin: 20px
          </BlueprintNote>
          <BlueprintNote className="bp-safe-32 mt-1">
            safe-margin: 32px
          </BlueprintNote>
          <BlueprintNote className="bp-safe-180 mt-1">
            safe-margin: 180px
          </BlueprintNote>
        </>
      )}

      {featured ? (
        <article className="work-card site-grid mt-10 items-start gap-y-6 md:mt-14">
          <MediaSlot
            label={shot}
            className="col-span-4 lg:col-span-8"
            note="col 1–8 · aspect: 16/10 · bg: #232323"
            noteClassName="hidden lg:block"
            src={featured.image?.src}
            alt={t(`${featured.i18nKey}.name`)}
          />
          <BlueprintNote className="bp-note-empty col-span-1 hidden lg:block whitespace-nowrap">
            empty · 9
          </BlueprintNote>
          <div className="col-span-4 lg:col-span-3">
            <BlueprintNote className="mb-2 hidden lg:block">
              :hover → border #525252
            </BlueprintNote>
            <CopyBlock project={featured} featured />
          </div>
        </article>
      ) : null}

      <div className="site-grid mt-16 items-start gap-y-12 md:mt-20">
        {secondaryWork.map((project) => {
          const layout = SECONDARY_LAYOUT[project.slug] ?? {
            className: 'col-span-4 lg:col-span-6',
            ratio: '16 / 10',
            note: '16:10 · bg: #232323',
          };
          return (
            <article key={project.slug} className={cn('work-card', layout.className)}>
              <MediaSlot
                label={shot}
                ratio={layout.ratio}
                note={layout.note}
                noteClassName="hidden lg:block"
                src={project.image?.src}
                alt={t(`${project.i18nKey}.name`)}
              />
              <CopyBlock project={project} />
            </article>
          );
        })}
      </div>

      {!isIndex ? (
        <div className="site-grid mt-16 items-start md:mt-20">
          <div className="col-span-4 lg:col-span-3">
            <BlueprintNote className="mb-2 hidden lg:block">col 1–3</BlueprintNote>
            <h3 className="text-[22px] font-medium tracking-[-0.02em]">
              {t('other')}
            </h3>
          </div>
          <BlueprintNote className="bp-note-empty col-span-1 hidden lg:block whitespace-nowrap">
            empty · 4
          </BlueprintNote>
          <ul className="col-span-4 mt-8 lg:col-span-8 lg:col-start-5 lg:mt-0">
            {otherWork.map((project) => (
              <li
                key={project.slug}
                className="grid gap-1 border-b border-line py-4 last:border-b-0 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.4fr)_auto] lg:items-baseline lg:gap-6"
              >
                <Link
                  href={`/work/${project.slug}`}
                  className="title-link text-[16px] font-medium"
                >
                  <BrandName
                    name={t(`${project.i18nKey}.name`)}
                    accent={project.accent}
                  />
                </Link>
                <p className="text-[15px] leading-[1.45] text-fg-muted">
                  {t(`${project.i18nKey}.description`)}
                </p>
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="ed-cta"
                  >
                    {project.liveLabel}
                  </a>
                ) : (
                  <span className="text-[14px] text-fg-muted">
                    {t('noPublicLink')}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {isIndex ? (
        <div className="site-grid mt-16 items-start gap-y-12 md:mt-20">
          {otherWork.map((project) => {
            const layout = INDEX_OTHER_LAYOUT[project.slug] ?? {
              className: 'col-span-4 lg:col-span-6',
              ratio: '16 / 10',
              note: 'bg: #232323',
            };
            return (
              <article key={project.slug} className={cn('work-card', layout.className)}>
                <MediaSlot
                  label={shot}
                  ratio={layout.ratio}
                  note={layout.note}
                  noteClassName="hidden lg:block"
                  src={project.image?.src}
                  alt={t(`${project.i18nKey}.name`)}
                />
                <CopyBlock project={project} />
              </article>
            );
          })}
        </div>
      ) : null}

      {isIndex ? (
        <p className="sr-only">{WORK.length} projects</p>
      ) : null}
    </section>
  );
}
