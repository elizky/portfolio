import en from '../../../messages/en.json';
import es from '../../../messages/es.json';
import { localeFromOgId, ogImageMetadata, renderOg } from '@/lib/og';

export const alt = en.meta.workIndexTitle;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateImageMetadata() {
  return ogImageMetadata({
    en: `${en.meta.workIndexTitle} — Izky`,
    es: `${es.meta.workIndexTitle} — Izky`,
  });
}

export default async function OpenGraphImage({
  id,
}: {
  id: Promise<string | number>;
}) {
  const locale = await localeFromOgId(id);
  const copy = locale === 'es' ? es : en;
  return renderOg({
    kicker: 'Izky',
    title: copy.meta.workIndexTitle,
    subtitle: copy.meta.workIndexDescription,
  });
}
