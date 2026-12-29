import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { CV_PDF_HREF } from '@/lib/nav';
import { HERO_EMAIL_ID, SITE_EMAIL } from '@/lib/site';
import { BookCall } from '@/components/home/BookCall';
import { CopyEmail } from '@/components/home/CopyEmail';
import { BlueprintNote } from '@/components/BlueprintNote';
import { BlueprintDimension } from '@/components/BlueprintDimension';

export function Hero() {
  const t = useTranslations('hero');

  return (
    <section className="section-pad">
      <div className="site-grid bp-dimension-grid items-start gap-y-10">
        <div className="col-span-4 lg:col-start-1 lg:col-span-6 lg:row-start-1">
          <BlueprintNote className="mb-3 block md:hidden">
            col 1–4 · font-size: 44px / font-weight: 500
          </BlueprintNote>
          <BlueprintNote className="mb-3 hidden md:block lg:hidden">
            col 1–4 · font-size: 52px / font-weight: 500
          </BlueprintNote>
          <BlueprintNote className="mb-3 hidden lg:block xl:hidden">
            col 1–6 · font-size: 52px / font-weight: 500
          </BlueprintNote>
          <BlueprintNote className="mb-3 hidden xl:block">
            col 1–6 · font-size: 68px / font-weight: 500
          </BlueprintNote>
          <h1 className="text-[44px] font-medium leading-none tracking-[-0.03em] md:text-[52px] xl:text-[68px]">
            <span className="block whitespace-nowrap">{t('name')}</span>
            <span className="mt-[0.12em] block text-fg-muted">{t('alias')}</span>
          </h1>
          <p className="mt-6 max-w-[36rem] text-[20px] font-normal leading-[1.45] text-fg-muted">
            {t('lead')}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <BookCall
              label={t('bookCall')}
              min15={t('book15')}
              min30={t('book30')}
            />
            <CopyEmail
              copyLabel={t('copyEmail')}
              copiedLabel={t('copied')}
              failedLabel={t('copyFailed')}
              emailId={HERO_EMAIL_ID}
            />
            <a href={CV_PDF_HREF} download className="ed-cta md:hidden">
              {t('downloadCvPdf')}
            </a>
            <a href={CV_PDF_HREF} download className="ed-cta hidden md:inline">
              {t('downloadCv')}
            </a>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 lg:flex-nowrap">
            <BlueprintNote className="whitespace-nowrap">
              :hover → #FFFFFF · Cal.com 15/30m
            </BlueprintNote>
            <BlueprintNote className="whitespace-nowrap">
              {t('copyHint')}
            </BlueprintNote>
          </div>
          <span id={HERO_EMAIL_ID} className="sr-only">
            {SITE_EMAIL}
          </span>
        </div>

        <div className="col-span-4 lg:col-start-9 lg:col-span-4 lg:row-start-1">
          <BlueprintNote className="mb-3 hidden lg:block">
            col 9–12 · +56
          </BlueprintNote>
          <div className="now-card lg:mt-14" data-dimension-id="hero-now">
            <p className="ed-meta text-fg-muted">{t('nowLabel')}</p>
            <p className="mt-2 text-[16px] leading-[1.45] text-fg lg:whitespace-nowrap">
              {t.rich('nowRole', {
                company: (chunks) => (
                  <span className="whitespace-nowrap">{chunks}</span>
                ),
              })}
            </p>
            <p className="mt-1 text-[16px] leading-[1.45] text-fg-muted">
              {t('nowPlace')}
            </p>
          </div>
          <div className="mt-6 flex items-center gap-4">
            <div className="fantasmita-thumb" aria-hidden="true" inert>
              <Image
                src="/avatar.png"
                alt=""
                width={64}
                height={64}
                className="size-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[15px] font-medium leading-[1.27] text-fg">
                {t('fantasmitaTitle')}
              </p>
              <BlueprintNote className="mt-1 block">
                {t('fantasmitaNote')}
              </BlueprintNote>
            </div>
          </div>
        </div>
        <BlueprintDimension target="hero-now" column={8} />
      </div>
    </section>
  );
}
