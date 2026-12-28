import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { LAB_ITEMS } from '@/lib/lab';
import { BrandName } from '@/components/lab/BrandName';
import { LabThumb } from '@/components/lab/LabThumb';
import { BlueprintNote, Bp } from '@/components/BlueprintNote';

export function LabTeaser() {
  const t = useTranslations('lab');
  const izkito = LAB_ITEMS.find((item) => item.id === 'izkito')!;
  const vlogs = LAB_ITEMS.find((item) => item.id === 'vlogs')!;

  return (
    <section id="lab" className="lab-teaser">
      <div className="site-grid items-start gap-y-10">
        <div className="col-span-4 lg:col-span-3">
          <Bp from="lg" m="col 1–4" d="col 1–3" className="mb-3" />
          <h2 className="text-[28px] font-medium tracking-[-0.02em] md:text-[32px]">
            {t('title')}
          </h2>
          <p className="mt-4 text-[16px] font-normal leading-[1.45] text-fg-muted">
            {t('teaserLead')}
          </p>
          <Link href="/lab" className="lab-cta mt-5 inline-flex">
            {t('goToLab')}
          </Link>
        </div>

        <BlueprintNote className="bp-note-empty col-span-1 hidden lg:block whitespace-nowrap">
          empty · 4
        </BlueprintNote>

        <div className="col-span-4 lg:col-span-4">
          <BlueprintNote className="mb-2 hidden lg:block">
            col 5–8 · 4:5
          </BlueprintNote>
          <LabThumb item={izkito} label={t('izkito.name')} />
          <p className="mt-3 text-[16px] font-medium leading-[1.27] text-fg">
            <BrandName id="izkito" name={t('izkito.name')} />
          </p>
          <BlueprintNote className="mt-1 block whitespace-nowrap">
            {'::first-letter { color: #00D4FF }'}
          </BlueprintNote>
          <p className="mt-1 font-mono text-[11px] tracking-[0.04em] text-fg-muted">
            {t('izkito.detail')}
          </p>
        </div>

        <BlueprintNote className="bp-note-empty col-span-1 hidden lg:block whitespace-nowrap">
          empty · 9
        </BlueprintNote>

        <div className="col-span-4 flex flex-col gap-10 lg:col-span-3">
          <div>
            <BlueprintNote className="mb-2 hidden lg:block">
              col 10–12 · 16:10
            </BlueprintNote>
            <LabThumb item={vlogs} label={t('vlogs.name')} />
            <p className="mt-3 text-[16px] font-medium leading-[1.27] text-fg">
              {t('vlogs.name')}
            </p>
            <p className="mt-1 text-[14px] leading-[1.35] text-fg-muted">
              {t('vlogs.teaser')}
            </p>
          </div>
          <div>
            <BlueprintNote className="mb-2 hidden lg:block">
              col 10–12 · 1:1
            </BlueprintNote>
            <LabThumb item={LAB_ITEMS.find((item) => item.id === 'music')!} label={t('musicDrawings')} />
            <p className="mt-3 text-[16px] font-medium leading-[1.27] text-fg">
              {t('musicDrawings')}
            </p>
            <p className="mt-1 text-[14px] leading-[1.35] text-fg-muted">
              {t('musicDrawingsDetail')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
