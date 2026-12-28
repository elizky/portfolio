import { useTranslations } from 'next-intl';
import { CAL_LINKS, SITE_EMAIL, SOCIAL_LINKS } from '@/lib/site';

export function ContactBlock() {
  const t = useTranslations('contact');

  return (
    <section id="contact" className="section-pad scroll-mt-8 border-t border-line">
      <div className="site-grid">
        <div className="col-span-4 md:col-span-7">
          <p className="ed-meta">{t('title')}</p>
          <h2 className="mt-4 text-[28px] font-medium tracking-[-0.02em] md:text-[40px] md:leading-[1.2] md:tracking-[-0.02em]">
            {t('lead')}
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a
              href={CAL_LINKS.min15}
              target="_blank"
              rel="noreferrer noopener"
              className="ed-cta"
            >
              {t('cal15')}
            </a>
            <a
              href={CAL_LINKS.min30}
              target="_blank"
              rel="noreferrer noopener"
              className="ed-cta"
            >
              {t('cal30')}
            </a>
            <a href={`mailto:${SITE_EMAIL}`} className="ed-cta">
              {SITE_EMAIL}
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-4">
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="ed-cta"
            >
              {t('linkedin')}
            </a>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer noopener"
              className="ed-cta"
            >
              {t('github')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
