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
import { BlueprintDimension } from '@/components/BlueprintDimension';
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

const SIZES_FEATURED =
  '(min-width: 1440px) 712px, (min-width: 1024px) 66vw, 100vw';
const SIZES_COLS_5 =
  '(min-width: 1440px) 436px, (min-width: 1024px) 39vw, 100vw';
const SIZES_COLS_6 =
  '(min-width: 1440px) 528px, (min-width: 1024px) 50vw, 100vw';
const SIZES_COLS_7 =
  '(min-width: 1440px) 620px, (min-width: 1024px) 56vw, 100vw';

const SECONDARY_LAYOUT: Record<
  string,
  { className: string; ratio: string; note: string; sizes: string }
> = {
  calculizky: {
    className: 'col-span-4 lg:col-span-5',
    ratio: '4 / 5',
    note: 'col 1–5 · aspect: 4/5 · bg: #232323',
    sizes: SIZES_COLS_5,
  },
  bitacorizky: {
    className: 'col-span-4 lg:col-span-6 lg:col-start-7 lg:mt-24',
    ratio: '16 / 10',
    note: 'col 7–12 · aspect: 16/10 · margin-top: 96px',
    sizes: SIZES_COLS_6,
  },
};

const INDEX_OTHER_LAYOUT: Record<
  string,
  { className: string; ratio: string; note: string; sizes: string }
> = {
  dividizky: {
    className: 'col-span-4 lg:col-span-6',
    ratio: '16 / 10',
    note: 'col 1–6 · aspect: 16/10 · bg: #232323',
    sizes: SIZES_COLS_6,
  },
  'fondo-agencia': {
    className: 'col-span-4 lg:col-span-5 lg:col-start-8 lg:mt-[88px]',
    ratio: '4 / 3',
    note: 'col 8–12 · aspect: 4/3 · margin-top: 88px',
    sizes: SIZES_COLS_5,
  },
  fulbito: {
    className: 'col-span-4 lg:col-span-7 lg:col-start-2 lg:mt-16',
    ratio: '16 / 10',
    note: 'col 2–8 · aspect: 16/10 · bg: #232323 · margin-top: 64px',
    sizes: SIZES_COLS_7,
  },
};

function CopyBlock({
  project,
  featured,
  titleTag: TitleTag = 'h3',
}: {
  project: WorkProject;
  featured?: boolean;
  titleTag?: 'h2' | 'h3';
}) {
  const t = useTranslations('selectedWork');
  const tWork = useTranslations('work');
  return (
    <>
      {featured ? <p className="ed-meta">{tWork('featured')}</p> : null}
      <TitleTag
        className={cn(
          'font-medium leading-[1.25] tracking-[-0.02em]',
          featured
            ? 'mt-3 text-[28px]'
            : 'mt-5 text-[22px]',
        )}
      >
        <TitleLink project={project} name={t(`${project.i18nKey}.name`)} />
      </TitleTag>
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
        <article className="work-card site-grid bp-dimension-grid mt-10 items-start gap-y-6 md:mt-14">
          <MediaSlot
            label={shot}
            className="col-span-4 lg:col-start-1 lg:col-span-8 lg:row-start-1"
            note="col 1–8 · aspect: 16/10 · bg: #232323"
            noteClassName="hidden lg:block"
            src={featured.image?.src}
            mobileSrc={featured.image?.mobileSrc}
            sizes={SIZES_FEATURED}
            alt={t(`${featured.i18nKey}.name`)}
            dimensionId="work-kinecta"
          />
          <div className="col-span-4 lg:col-start-10 lg:col-span-3 lg:row-start-1">
            <BlueprintNote className="mb-2 hidden lg:block">
              :hover → border #525252
            </BlueprintNote>
            <CopyBlock
              project={featured}
              featured
              titleTag={isIndex ? 'h2' : 'h3'}
            />
          </div>
          {featured.slug === 'kinecta' ? (
            <BlueprintDimension target="work-kinecta" column={9} />
          ) : null}
        </article>
      ) : null}

      <div className="site-grid bp-dimension-grid mt-16 items-start gap-y-12 md:mt-20">
        {secondaryWork.map((project) => {
          const layout = SECONDARY_LAYOUT[project.slug] ?? {
            className: 'col-span-4 lg:col-span-6',
            ratio: '16 / 10',
            note: '16:10 · bg: #232323',
            sizes: SIZES_COLS_6,
          };
          return (
            <article key={project.slug} className={cn('work-card', layout.className)}>
              <MediaSlot
                label={shot}
                ratio={layout.ratio}
                note={layout.note}
                noteClassName="hidden lg:block"
                src={project.image?.src}
                mobileSrc={project.image?.mobileSrc}
                sizes={layout.sizes}
                caption={
                  project.slug === 'bitacorizky'
                    ? 'bitacorizky-screenshot.png'
                    : undefined
                }
                alt={t(`${project.i18nKey}.name`)}
                dimensionId={
                  project.slug === 'bitacorizky' ? 'work-bitacorizky' : undefined
                }
              />
              <CopyBlock
                project={project}
                titleTag={isIndex ? 'h2' : 'h3'}
              />
            </article>
          );
        })}
        {secondaryWork.some((project) => project.slug === 'bitacorizky') ? (
          <BlueprintDimension target="work-bitacorizky" column={6} />
        ) : null}
      </div>

      {isIndex ? (
        <div className="site-grid bp-dimension-grid mt-16 items-start gap-y-12 md:mt-20">
          {otherWork.map((project) => {
            const layout = INDEX_OTHER_LAYOUT[project.slug] ?? {
              className: 'col-span-4 lg:col-span-6',
              ratio: '16 / 10',
              note: 'bg: #232323',
              sizes: SIZES_COLS_6,
            };
            return (
              <article key={project.slug} className={cn('work-card', layout.className)}>
                <MediaSlot
                  label={shot}
                  ratio={layout.ratio}
                  note={layout.note}
                  noteClassName="hidden lg:block"
                  src={project.image?.src}
                  mobileSrc={project.image?.mobileSrc}
                  sizes={layout.sizes}
                  alt={t(`${project.i18nKey}.name`)}
                  dimensionId={
                    project.slug === 'fondo-agencia'
                      ? 'work-fondo-agencia'
                      : project.slug === 'fulbito'
                        ? 'work-fulbito'
                        : undefined
                  }
                />
                <CopyBlock
                project={project}
                titleTag={isIndex ? 'h2' : 'h3'}
              />
              </article>
            );
          })}
          {otherWork.some((project) => project.slug === 'fondo-agencia') ? (
            <BlueprintDimension target="work-fondo-agencia" column={7} />
          ) : null}
          {otherWork.some((project) => project.slug === 'fulbito') ? (
            <BlueprintDimension target="work-fulbito" column={1} />
          ) : null}
        </div>
      ) : null}

      {isIndex ? (
        <p className="sr-only">{WORK.length} projects</p>
      ) : null}
    </section>
  );
}
