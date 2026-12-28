import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { nextWork, type WorkProject } from '@/lib/work';
import { MediaSlot } from '@/components/work/MediaSlot';

const SECTIONS = ['context', 'problem', 'built', 'outcome'] as const;

export function CaseStudy({ project }: { project: WorkProject }) {
  const t = useTranslations('selectedWork');
  const tWork = useTranslations('work');
  const tCase = useTranslations(`cases.${project.slug}`);
  const next = nextWork(project.slug);

  return (
    <article className="section-pad">
      <Link href="/work" className="ed-cta">
        ← {tWork('back')}
      </Link>

      <div className="site-grid mt-10 items-start gap-y-8">
        <div className="col-span-4 md:col-span-7">
          <h1 className="text-[32px] font-medium leading-[1.2] tracking-[-0.02em] md:text-[40px]">
            {t(`${project.i18nKey}.name`)}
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

      <MediaSlot label={tWork('screenshot')} className="mt-12 md:mt-16" />

      <div className="site-grid mt-14 gap-y-12 md:mt-20">
        {SECTIONS.map((section) => (
          <section key={section} className="col-span-4 md:col-span-7">
            <h2 className="text-[22px] font-medium tracking-[-0.02em]">
              {tWork(section)}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.6] text-fg-muted">
              {tCase(section)}
            </p>
          </section>
        ))}
      </div>

      <p className="mt-16 border-t border-line pt-8 md:mt-20">
        <Link href={`/work/${next.slug}`} className="ed-cta">
          {tWork('next')} → {t(`${next.i18nKey}.name`)}
        </Link>
      </p>
    </article>
  );
}
