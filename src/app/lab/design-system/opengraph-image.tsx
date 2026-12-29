import en from '../../../../messages/en.json';
import es from '../../../../messages/es.json';
import { localeFromOgId, ogImageMetadata, renderOg } from '@/lib/og';

export const alt = en.meta.designSystemTitle;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateImageMetadata() {
  return ogImageMetadata({
    en: `${en.meta.designSystemTitle} — Izky`,
    es: `${es.meta.designSystemTitle} — Izky`,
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
    kicker: copy.meta.labTitle,
    title: copy.meta.designSystemTitle,
    subtitle: copy.meta.designSystemDescription,
  });
}
