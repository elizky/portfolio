import { useTranslations } from 'next-intl';
import type { LabItem } from '@/lib/lab';

export function LabItemLinks({
  item,
  newTabSuffix,
}: {
  item: LabItem;
  newTabSuffix?: boolean;
}) {
  const t = useTranslations('lab');
  const secondary = item.links.find((link) => link.href);
  if (!item.primaryDest && !secondary) return null;
  const secondaryLabel = newTabSuffix
    ? `${t('iskiYoutube')} (${t('opensInNewTab')})`
    : t('iskiYoutube');

  return (
    <p className="lab-row-dest">
      {item.primaryDest ? (
        <span className="dest-primary">
          {t(`links.${item.primaryDest}`)}
          <span aria-hidden="true">↗</span>
        </span>
      ) : null}
      {secondary?.href ? (
        <a
          className="dest-secondary"
          href={secondary.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={secondaryLabel}
        >
          {t(`links.${secondary.id}`)}
          <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </p>
  );
}

export function needsStretch(item: LabItem) {
  return Boolean(item.href);
}
