import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { nextWork, type WorkProject } from '@/lib/work';
import { MediaSlot } from '@/components/work/MediaSlot';
import { BrandName } from '@/components/work/BrandName';
import { BlueprintNote, Bp } from '@/components/BlueprintNote';
import { BlueprintDimension } from '@/components/BlueprintDimension';

const SECTIONS = ['context', 'problem', 'built', 'outcome'] as const;
const CHAPTER: Record<(typeof SECTIONS)[number], string> = {
  context: '01 · CONTEXT',
  problem: '02 · PROBLEM',
  built: '03 · SOLUTION',
  outcome: '04 · OUTCOME',
};

export function CaseStudy({ project }: { project: WorkProject }) {
  const t = useTranslations('selectedWork');
  const tWork = useTranslations('work');
  const tCase = useTranslations(`cases.${project.slug}`);
  const next = nextWork(project.slug);
  const letter = project.accent ?? '#EDEDED';
  const subtitle = tCase.has('subtitle')
    ? tCase('subtitle')
    : t.has(`${project.i18nKey}.tagline`)
      ? t(`${project.i18nKey}.tagline`)
      : t(`${project.i18nKey}.description`);

  return (
    <article className="section-pad">
      <Link href="/work" className="ed-cta">
        ← {tWork('back')}
      </Link>

      <div className="site-grid bp-dimension-grid mt-10 items-start gap-y-8">
        <div className="col-span-4 lg:col-start-1 lg:col-span-7 lg:row-start-1">
          <Bp from="lg" m="col 1–4" d="col 1–7" className="mb-2" />
          <h1 className="text-[32px] font-medium leading-[1.2] tracking-[-0.02em] md:text-[40px]">
            <BrandName
              name={t(`${project.i18nKey}.name`)}
              accent={project.accent}
            />
          </h1>
          <BlueprintNote className="mt-2 block whitespace-nowrap">
            {`::first-letter { color: ${letter} }`}
          </BlueprintNote>
          <p className="mt-3 text-[20px] leading-[1.45] text-fg-muted">
            {subtitle}
          </p>
        </div>

        <dl
          className="col-span-4 lg:col-span-4 lg:col-start-9 lg:row-start-1"
          data-dimension-id="case-meta"
        >
          <Bp
            from="lg"
            m="flex · justify-between · border-bottom: 1px solid #2E2E2E"
            d="col 9–12 · label left · value right"
            className="mb-2"
          />
          <div className="meta-row">
            <dt className="ed-meta">{tWork('role')}</dt>
            <dd className="text-right text-[15px] leading-[1.35]">{tCase('role')}</dd>
          </div>
          <div className="meta-row">
            <dt className="ed-meta">{tWork('year')}</dt>
            <dd className="text-right text-[15px] leading-[1.35]">{tCase('year')}</dd>
          </div>
          <div className="meta-row">
            <dt className="ed-meta">{tWork('stack')}</dt>
            <dd className="text-right font-mono text-[12px] leading-[1.5] text-fg-muted">
              {project.stack}
            </dd>
          </div>
          {project.liveUrl ? (
            <div className="meta-row">
              <dt className="ed-meta">{tWork('live')}</dt>
              <dd className="text-right">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="ed-cta"
                >
                  {project.liveLabel}
                </a>
              </dd>
            </div>
          ) : null}
        </dl>
        <BlueprintDimension target="case-meta" column={8} />
      </div>

      <div className="site-grid mt-12 md:mt-16">
        <MediaSlot
          label={tWork('screenshot')}
          className="col-span-4 lg:col-span-12"
          ratio="16 / 9"
          src={project.hero?.src ?? project.image?.src}
          sizes="(min-width: 1440px) 1080px, 100vw"
          alt={t(`${project.i18nKey}.name`)}
        />
        <Bp
          from="lg"
          m="col 1–4 · aspect: 16/9 · bg: #232323"
          d="col 1–12 · aspect: 16/9 · bg: #232323"
          className="col-span-4 mt-2"
        />
      </div>

      <div className="mt-14 space-y-12 md:mt-20 md:space-y-16">
        {SECTIONS.map((section) => (
          <section key={section} className="site-grid items-start gap-y-3">
            <h2 className="col-span-4 text-[22px] font-medium tracking-[-0.02em] lg:col-span-3">
              <BlueprintNote className="mb-2 block md:hidden whitespace-nowrap">
                {CHAPTER[section]}
              </BlueprintNote>
              <BlueprintNote className="mb-2 hidden md:block lg:hidden whitespace-nowrap">
                {`${CHAPTER[section]} · col 1–4`}
              </BlueprintNote>
              <BlueprintNote className="mb-2 hidden lg:block whitespace-nowrap">
                {`${CHAPTER[section]} · col 1–3`}
              </BlueprintNote>
              {tWork(section)}
            </h2>
            <BlueprintNote className="bp-note-empty col-span-1 hidden lg:block whitespace-nowrap">
              empty · 4
            </BlueprintNote>
            <p className="col-span-4 max-w-[40em] text-[16px] leading-[1.6] text-fg-muted lg:col-span-8">
              <BlueprintNote className="mb-2 hidden lg:block">
                col 5–12 · max-width: 40em · line-height: 1.6
              </BlueprintNote>
              {tCase(section)}
            </p>
          </section>
        ))}
      </div>

      <div className="site-grid bp-dimension-grid mt-14 items-start gap-y-6 md:mt-20">
        <MediaSlot
          label={tWork('screenshot')}
          className="col-span-4 lg:col-start-1 lg:col-span-6 lg:row-start-1"
          ratio="4 / 3"
          note={
            project.gallery
              ? 'col 1–6 · 4:3 · patient mobile view'
              : 'col 1–6 · aspect: 4/3 · bg: #232323'
          }
          noteMobile={
            project.gallery ? 'col 1–4 · 4:3 · bg: #232323' : undefined
          }
          noteClassName={project.gallery ? undefined : 'hidden lg:block'}
          src={project.gallery?.patient.src}
          caption={
            project.gallery ? 'kinecta-patient-mobile.png' : undefined
          }
          sizes="(min-width: 1440px) 528px, (min-width: 1024px) 50vw, 100vw"
          alt={
            tCase.has('galleryPatientAlt')
              ? tCase('galleryPatientAlt')
              : tWork('screenshot')
          }
        />
        <MediaSlot
          label={tWork('screenshot')}
          className="col-span-4 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mt-20"
          dimensionId="case-gallery-right"
          ratio="4 / 3"
          note={
            project.gallery
              ? 'col 8–12 · 4:3 · +80 · plan builder UI'
              : 'col 8–12 · aspect: 4/3 · +80'
          }
          noteMobile={
            project.gallery ? 'col 1–4 · 4:3 · bg: #232323' : undefined
          }
          noteClassName={project.gallery ? undefined : 'hidden lg:block'}
          src={project.gallery?.plan.src}
          sizes="(min-width: 1440px) 436px, (min-width: 1024px) 39vw, 100vw"
          alt={
            tCase.has('galleryPlanAlt')
              ? tCase('galleryPlanAlt')
              : tWork('screenshot')
          }
        />
        <BlueprintDimension target="case-gallery-right" column={7} />
      </div>

      <div className="mt-16 border-t border-line pt-8 md:mt-20">
        <Bp
          m="NEXT CASE · justify-end · text-align: right · border-top: 1px solid #2E2E2E"
          d="NEXT CASE · justify-end · text-align: right"
          className="mb-3"
        />
        <p className="flex justify-end">
          <Link href={`/work/${next.slug}`} className="ed-cta">
            {t(`${next.i18nKey}.name`)} →
          </Link>
        </p>
      </div>
    </article>
  );
}
