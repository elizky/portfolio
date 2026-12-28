import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { nextWork, type WorkProject } from '@/lib/work';
import { MediaSlot } from '@/components/work/MediaSlot';
import { BrandName } from '@/components/work/BrandName';
import { BlueprintNote } from '@/components/BlueprintNote';

const SECTIONS = ['context', 'problem', 'built', 'outcome'] as const;

export function CaseStudy({ project }: { project: WorkProject }) {
  const t = useTranslations('selectedWork');
  const tWork = useTranslations('work');
  const tCase = useTranslations(`cases.${project.slug}`);
  const next = nextWork(project.slug);

  return (
    <article className="section-pad">
      <Link href="/#work" className="ed-cta">
        ← {tWork('back')}
      </Link>

      <div className="site-grid mt-10 items-start gap-y-8">
        <div className="col-span-4 md:col-span-7">
          <h1 className="text-[32px] font-medium leading-[1.2] tracking-[-0.02em] md:text-[40px]">
            <BrandName
              name={t(`${project.i18nKey}.name`)}
              accent={project.accent}
            />
          </h1>
          {t.has(`${project.i18nKey}.tagline`) ? (
            <p className="mt-3 text-[20px] leading-[1.45] text-fg-muted">
              {t(`${project.i18nKey}.tagline`)}
            </p>
          ) : (
            <p className="mt-3 text-[20px] leading-[1.45] text-fg-muted">
              {t(`${project.i18nKey}.description`)}
            </p>
          )}
        </div>

        <dl className="col-span-4 grid gap-4 md:col-span-5">
          <div>
            <dt className="ed-meta">{tWork('role')}</dt>
            <dd className="mt-1 text-[16px]">{tCase('role')}</dd>
          </div>
          <div>
            <dt className="ed-meta">{tWork('year')}</dt>
            <dd className="mt-1 text-[16px]">{tCase('year')}</dd>
          </div>
          <div>
            <dt className="ed-meta">{tWork('stack')}</dt>
            <dd className="mt-1 font-mono text-[12px] leading-[1.5] text-fg-muted">
              {project.stack}
            </dd>
          </div>
          {project.liveUrl ? (
            <div>
              <dt className="ed-meta">{tWork('live')}</dt>
              <dd className="mt-1">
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
      </div>

      <div className="site-grid mt-12 items-start gap-y-6 md:mt-16">
        <MediaSlot
          label={tWork('screenshot')}
          className="col-span-4 md:col-span-6"
          note="col 1–6"
          noteClassName="hidden md:block"
        />
        <MediaSlot
          label={tWork('screenshot')}
          className="col-span-4 md:col-span-5 md:col-start-8 md:mt-[88px]"
          note="+88px · col 8–12"
          noteClassName="hidden md:block"
        />
      </div>

      <div className="mt-14 space-y-12 md:mt-20 md:space-y-16">
        {SECTIONS.map((section) => (
          <section key={section} className="site-grid items-start gap-y-3">
            <h2 className="col-span-4 text-[22px] font-medium tracking-[-0.02em] md:col-span-3">
              {tWork(section)}
            </h2>
            <p className="col-span-4 text-[16px] leading-[1.6] text-fg-muted md:col-span-7 md:col-start-5">
              {tCase(section)}
            </p>
          </section>
        ))}
      </div>

      <p className="mt-16 border-t border-line pt-8 text-left md:mt-20 md:text-right">
        <Link href={`/work/${next.slug}`} className="ed-cta">
          {tWork('next')} → {t(`${next.i18nKey}.name`)}
        </Link>
        <BlueprintNote className="mt-2 block md:hidden">
          safe-margin 20
        </BlueprintNote>
        <BlueprintNote className="mt-2 hidden md:block md:text-right">
          safe-margin 180
        </BlueprintNote>
      </p>
    </article>
  );
}
