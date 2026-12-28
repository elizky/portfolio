import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { LAB_ITEMS, LAB_TEASER_IDS } from '@/lib/lab';
import { BrandName } from '@/components/lab/BrandName';
import { LabThumb } from '@/components/lab/LabThumb';
import { BlueprintNote, Bp } from '@/components/BlueprintNote';

export function LabTeaser() {
  const t = useTranslations('lab');
  const featured = LAB_ITEMS.filter((item) => LAB_TEASER_IDS.includes(item.id));

  return (
    <section className="lab-teaser">
      <div className="site-grid items-start">
        <div className="col-span-4 lg:col-span-3">
          <Bp from="lg" m="col 1–4" d="col 1–3" className="mb-3" />
          <p className="text-[20px] font-normal leading-[1.45] text-fg">
            {t('lead')}
          </p>
          <Link href="/lab" className="lab-cta mt-5 inline-flex">
            {t('goToLab')}
          </Link>
        </div>
        <BlueprintNote className="col-span-1 hidden lg:block">
          empty col 4
        </BlueprintNote>
        <div className="col-span-4 mt-10 lg:col-span-8 lg:mt-0">
          <BlueprintNote className="mb-3 block md:hidden">
            grid · gap: 14px
          </BlueprintNote>
          <BlueprintNote className="mb-3 hidden md:block lg:hidden">
            grid · gap: 24px
          </BlueprintNote>
          <BlueprintNote className="mb-3 hidden lg:block">
            col 5–12 · grid · gap: 24px
          </BlueprintNote>
          <ul className="grid grid-cols-2 gap-[var(--grid-gutter)] md:grid-cols-3">
            {featured.map((item) => (
              <li key={item.id} className="min-w-0">
                <LabThumb label={t(`${item.id}.name`)} />
                <p className="mt-3 text-[15px] font-medium leading-[1.27] text-fg">
                  <BrandName id={item.id} name={t(`${item.id}.name`)} />
                </p>
                {item.id === 'izkito' ? (
                  <BlueprintNote className="mt-1 block">
                    {'::first-letter { color: #00D4FF }'}
                  </BlueprintNote>
                ) : null}
                <p className="mt-1 font-mono text-[11px] tracking-[0.04em] text-fg-muted">
                  {t(`${item.id}.detail`)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
