import { useTranslations } from 'next-intl';
import { HERO_EMAIL_ID, SITE_EMAIL } from '@/lib/site';
import { BookCall } from '@/components/home/BookCall';
import { CopyEmail } from '@/components/home/CopyEmail';
import { BlueprintNote, Bp } from '@/components/BlueprintNote';

export function Hero() {
  const t = useTranslations('hero');

  return (
    <section className="section-pad">
      <div className="site-grid items-start gap-y-10">
        <div className="col-span-4 md:col-span-6">
          <Bp
            m="col 1–4 · font-size: 44px / font-weight: 500"
            d="col 1–6 · font-size: 68px / font-weight: 500"
            className="mb-3"
          />
          <h1 className="text-[44px] font-medium leading-none tracking-[-0.03em] md:text-[68px]">
            {t('name')}
          </h1>
          <p className="mt-4 text-[22px] font-medium leading-none tracking-[-0.02em] text-fg-muted md:text-[28px]">
            {t('alias')}
          </p>
          <p className="mt-6 max-w-[34rem] text-[20px] font-normal leading-[1.45] text-fg-muted">
            {t('lead')}
          </p>

          <div className="mt-8 pt-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
              <div className="relative">
                <BlueprintNote className="absolute -top-5 left-0">
                  :hover → #FFFFFF · Cal.com 15/30m
                </BlueprintNote>
                <BookCall
                  label={t('bookCall')}
                  min15={t('book15')}
                  min30={t('book30')}
                />
              </div>
              <span className="text-fg-muted" aria-hidden="true">
                ·
              </span>
              <CopyEmail
                copyLabel={t('copyEmail')}
                copiedLabel={t('copied')}
                failedLabel={t('copyFailed')}
                emailId={HERO_EMAIL_ID}
              />
            </div>
            <BlueprintNote className="mt-3 block">
              {t('copyHint')}
            </BlueprintNote>
            <a
              id={HERO_EMAIL_ID}
              href={`mailto:${SITE_EMAIL}`}
              className="mailto-link mt-3 inline-block"
            >
              {SITE_EMAIL}
            </a>
          </div>
        </div>

        <BlueprintNote className="col-span-2 hidden md:block">
          empty col 7–8
        </BlueprintNote>

        <div className="col-span-4 flex flex-col gap-8 md:col-span-4 md:items-end md:pt-2">
          <Bp
            m="text-align: left"
            d="col 9–12 · text-align: right"
            className="mb-2"
          />
          <div className="w-full max-w-[16rem] md:text-right">
            <p className="ed-meta">{t('nowLabel')}</p>
            <p className="mt-2 text-[16px] leading-[1.6]">
              {t.rich('nowRole', {
                company: (chunks) => (
                  <span className="whitespace-nowrap">{chunks}</span>
                ),
              })}
            </p>
            <p className="text-[16px] leading-[1.6] text-fg-muted">
              {t('nowPlace')}
            </p>
          </div>
          <div>
            <BlueprintNote className="mb-2 block">
              border: 1px dashed #2E2E2E · position: relative
            </BlueprintNote>
            <div className="signature-slot relative" aria-hidden="true">
              <span className="ed-meta">{t('signature')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
