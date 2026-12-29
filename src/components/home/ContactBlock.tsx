import { useTranslations } from 'next-intl';
import { CV_PDF_HREF } from '@/lib/nav';
import {
  CAL_LINKS,
  CONTACT_EMAIL_ID,
  SITE_EMAIL,
  SOCIAL_LINKS,
} from '@/lib/site';
import { BookCall } from '@/components/home/BookCall';
import { CalLink } from '@/components/home/CalLink';
import { CopyEmail } from '@/components/home/CopyEmail';
import { BlueprintNote } from '@/components/BlueprintNote';
import { BlueprintDimension } from '@/components/BlueprintDimension';

export function ContactBlock() {
  const t = useTranslations('contact');
  const tHero = useTranslations('hero');

  return (
    <section
      id="contact"
      className="section-pad scroll-anchor border-t border-line"
    >
      <div className="site-grid bp-dimension-grid items-start">
        <div className="col-span-4 lg:col-start-1 lg:row-start-1">
          <BlueprintNote className="mb-2 block">col 1–4</BlueprintNote>
          <h2 className="text-[32px] font-medium tracking-[-0.02em] md:text-[40px] md:leading-[1.2]">
            {t('title')}
          </h2>
          <p className="mt-4 max-w-[28em] text-[16px] leading-[1.5] text-fg-muted">
            {t('lead')}
          </p>
          <div className="mt-6">
            <BookCall
              label={tHero('bookCall')}
              min15={t('cal15')}
              min30={t('cal30')}
            />
            <BlueprintNote className="mt-3 block whitespace-nowrap">
              :hover → #FFFFFF · Cal.com 15/30m
            </BlueprintNote>
          </div>
        </div>
        <div
          className="col-span-4 mt-8 flex flex-col gap-3.5 md:gap-6 lg:col-span-6 lg:col-start-7 lg:mt-0 lg:row-start-1"
          data-dimension-id="contact-right"
        >
          <BlueprintNote className="block md:hidden">
            display: flex · flex-direction: column · gap: 14px
          </BlueprintNote>
          <BlueprintNote className="hidden md:block lg:hidden">
            display: flex · flex-direction: column · gap: 24px
          </BlueprintNote>
          <BlueprintNote className="hidden lg:block">
            col 7–12 · display: flex · flex-direction: column · gap: 24px
          </BlueprintNote>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <CalLink href={CAL_LINKS.min15}>{t('cal15')}</CalLink>
            <CalLink href={CAL_LINKS.min30}>{t('cal30')}</CalLink>
          </div>
          <div className="flex flex-col items-start gap-3">
            <CopyEmail
              copyLabel={t('copyEmail')}
              copiedLabel={t('copied')}
              failedLabel={t('copyFailed')}
              emailId={CONTACT_EMAIL_ID}
            />
            <BlueprintNote>{t('copyHint')}</BlueprintNote>
            <a
              id={CONTACT_EMAIL_ID}
              href={`mailto:${SITE_EMAIL}`}
              className="mailto-link"
            >
              {SITE_EMAIL}
            </a>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-3">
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
        <BlueprintDimension target="contact-right" column={6} />
      </div>
    </section>
  );
}
