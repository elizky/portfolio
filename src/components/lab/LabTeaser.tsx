import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { LAB_ITEMS, LAB_TEASER_IDS } from '@/lib/lab';
import { BrandName } from '@/components/lab/BrandName';
import { LabThumb } from '@/components/lab/LabThumb';

export function LabTeaser() {
  const t = useTranslations('lab');
  const featured = LAB_ITEMS.filter((item) => LAB_TEASER_IDS.includes(item.id));

  return (
    <section className="lab-teaser">
      <p className="max-w-[36em] text-[20px] font-normal leading-[1.45] text-fg">
        {t('lead')}
      </p>
      <Link href="/lab" className="lab-cta mt-5 inline-flex">
        {t('goToLab')}
      </Link>
      <ul className="mt-10 grid grid-cols-2 gap-[var(--grid-gutter)] md:grid-cols-3">
        {featured.map((item) => (
          <li key={item.id} className="min-w-0">
            <LabThumb label={t(`${item.id}.name`)} />
            <p className="mt-3 text-[15px] font-medium leading-[1.27] text-fg">
              <BrandName id={item.id} name={t(`${item.id}.name`)} />
            </p>
            <p className="mt-1 font-mono text-[11px] tracking-[0.04em] text-fg-muted">
              {t(`${item.id}.detail`)}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
