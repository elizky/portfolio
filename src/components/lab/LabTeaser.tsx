import type { ReactNode } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { LAB_ITEMS, type LabItem } from '@/lib/lab';
import { BrandName } from '@/components/lab/BrandName';
import { LabThumb } from '@/components/lab/LabThumb';
import { LabItemLinks } from '@/components/lab/LabItemLinks';
import { BlueprintNote, Bp } from '@/components/BlueprintNote';
import { BlueprintDimension } from '@/components/BlueprintDimension';

function TeaserLink({
  item,
  children,
  ariaLabel,
  describedBy,
}: {
  item: LabItem;
  children: ReactNode;
  ariaLabel?: string;
  describedBy?: string;
}) {
  if (!item.href) return children;
  const described = describedBy ? { 'aria-describedby': describedBy } : {};
  if (item.external) {
    return (
      <a
        className="lab-stretched"
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        {...described}
      >
        {children}
      </a>
    );
  }
  return (
    <Link className="lab-stretched" href={item.href} aria-label={ariaLabel} {...described}>
      {children}
    </Link>
  );
}

export function LabTeaser() {
  const t = useTranslations('lab');
  const izkito = LAB_ITEMS.find((item) => item.id === 'izkito')!;
  const vlogs = LAB_ITEMS.find((item) => item.id === 'vlogs')!;
  const music = LAB_ITEMS.find((item) => item.id === 'music')!;
  const drawings = LAB_ITEMS.find((item) => item.id === 'drawings')!;
  const vlogsAria = `${t('hit.vlogs')} (${t('opensInNewTab')})`;
  const musicAria = t('teaserMusicAria');

  return (
    <section id="lab" className="lab-teaser" aria-labelledby="lab-title">
      <div className="site-grid bp-dimension-grid">
        <div className="lab-teaser-intro">
          <Bp from="lg" m="col 1–4" d="col 1–3" className="mb-3" />
          <h2
            id="lab-title"
            className="text-[28px] font-medium tracking-[-0.02em] md:text-[32px]"
          >
            {t('title')}
          </h2>
          <p className="mt-4 text-[16px] font-normal leading-[1.45] text-fg-muted">
            {t('teaserLead')}
          </p>
          <Link href="/lab" className="lab-cta mt-5 inline-flex">
            {t('goToLab')}
          </Link>
        </div>

        <div className="lab-teaser-izkito">
          <Bp
            from="lg"
            m="col 1–4 · 4:5"
            d="col 5–8 · 4:5 · margin-top: 68px"
            className="mb-2 whitespace-nowrap"
          />
          <div className="lab-card lab-card--ext">
            <LabThumb
              item={izkito}
              label={t('izkito.name')}
              dimensionId="lab-izkito"
              decorativeImage
            />
            <p className="mt-3 text-[16px] font-medium leading-[1.27] text-fg">
              <TeaserLink item={izkito}>
                <BrandName id="izkito" name={t('izkito.name')} />
              </TeaserLink>
            </p>
            <BlueprintNote className="mt-1 block whitespace-nowrap">
              {'::first-letter { color: #00D4FF }'}
            </BlueprintNote>
            <p className="mt-1 font-mono text-[11px] tracking-[0.04em] text-fg-muted">
              {t('izkito.detail')}
            </p>
          </div>
        </div>

        <div className="lab-teaser-vlogs">
          <Bp
            from="lg"
            m="col 1–4 · 16:10"
            d="col 10–12 · 16:10"
            className="mb-2"
          />
          <div className="lab-card lab-card--ext">
            <LabThumb
              item={vlogs}
              label={t('vlogs.name')}
              dimensionId="lab-vlogs"
            />
            <p className="mt-3 text-[16px] font-medium leading-[1.27] text-fg">
              <TeaserLink item={vlogs} ariaLabel={vlogsAria} describedBy="desc-vlogs">
                {t('vlogs.name')}
              </TeaserLink>
            </p>
            <p
              id="desc-vlogs"
              className="mt-1 text-[14px] leading-[1.35] text-fg-muted"
            >
              {t('vlogs.teaser')}
            </p>
          </div>
        </div>

        <div className="lab-teaser-music">
          <Bp from="lg" m="col 1–2 · 1:1" d="col 1–3 · 1:1" className="mb-2" />
          <div className="lab-card lab-card--ext">
            <LabThumb item={music} label={t('filters.music')} />
            <p className="mt-3 text-[16px] font-medium leading-[1.27] text-fg">
              <TeaserLink item={music} ariaLabel={musicAria} describedBy="desc-music">
                {t('filters.music')}
              </TeaserLink>
            </p>
            <p
              id="desc-music"
              className="mt-1 text-[14px] leading-[1.35] text-fg-muted"
            >
              {t('musicTeaser')}
            </p>
            <LabItemLinks item={music} newTabSuffix />
          </div>
        </div>

        <div className="lab-teaser-drawings">
          <Bp from="lg" m="col 3–4 · 1:1" d="col 10–12 · 1:1" className="mb-2" />
          <div className="lab-card lab-card--ext">
            <LabThumb
              item={drawings}
              label={t('filters.drawings')}
              dimensionId="lab-drawings"
              aspect="1 / 1"
            />
            <p className="mt-3 text-[16px] font-medium leading-[1.27] text-fg">
              <TeaserLink item={drawings} describedBy="desc-drawings">
                {t('filters.drawings')}
              </TeaserLink>
            </p>
            <p
              id="desc-drawings"
              className="mt-1 text-[14px] leading-[1.35] text-fg-muted"
            >
              {t('drawingsTeaser')}
            </p>
          </div>
        </div>

        <BlueprintDimension target="lab-izkito" column={4} />
        <BlueprintDimension target="lab-vlogs" column={9} />
        <BlueprintDimension target="lab-drawings" column={9} />
      </div>
    </section>
  );
}
