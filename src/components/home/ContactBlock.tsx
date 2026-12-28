import { useTranslations } from 'next-intl';
import { CV_PDF_HREF } from '@/lib/nav';
import {
  CAL_LINKS,
  CONTACT_EMAIL_ID,
  SITE_EMAIL,
  SOCIAL_LINKS,
} from '@/lib/site';
import { CalLink } from '@/components/home/CalLink';
import { CopyEmail } from '@/components/home/CopyEmail';
import { BlueprintNote } from '@/components/BlueprintNote';

export function ContactBlock() {
  const t = useTranslations('contact');

  return (
    <section
      id="contact"
      className="section-pad scroll-anchor border-t border-line"
    >
      <div className="site-grid items-start">
        <div className="col-span-4 md:col-span-4">
          <BlueprintNote className="mb-2 hidden md:block">col 1–4</BlueprintNote>
          <p className="ed-meta">{t('title')}</p>
          <h2 className="mt-4 text-[28px] font-medium tracking-[-0.02em] md:text-[40px] md:leading-[1.2]">
            {t('lead')}
          </h2>
        </div>
        <BlueprintNote className="col-span-2 hidden md:block">
          empty col 5–6
        </BlueprintNote>
        <div className="col-span-4 mt-8 md:col-span-6 md:mt-0">
          <BlueprintNote className="mb-2 hidden md:block">col 7–12</BlueprintNote>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <CalLink href={CAL_LINKS.min15}>{t('cal15')}</CalLink>
            <CalLink href={CAL_LINKS.min30}>{t('cal30')}</CalLink>
          </div>
          <div className="mt-6 flex flex-col items-start gap-3">
            <CopyEmail
              copyLabel={t('copyEmail')}
              copiedLabel={t('copied')}
              failedLabel={t('copyFailed')}
              emailId={CONTACT_EMAIL_ID}
            />
            <BlueprintNote>:click → clipboard · “Copied”</BlueprintNote>
            <a
              id={CONTACT_EMAIL_ID}
              href={`mailto:${SITE_EMAIL}`}
              className="mailto-link"
            >
              {SITE_EMAIL}
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-3">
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
            <a href={CV_PDF_HREF} download className="ed-cta">
              {t('downloadCv')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
