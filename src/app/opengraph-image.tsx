import en from '../../messages/en.json';
import es from '../../messages/es.json';
import { localeFromOgId, ogImageMetadata, renderOg } from '@/lib/og';

export const alt = en.meta.homeTitle;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateImageMetadata() {
  return ogImageMetadata({
    en: en.meta.homeTitle,
    es: es.meta.homeTitle,
  });
}

export default async function OpenGraphImage({
  id,
}: {
  id: Promise<string | number>;
}) {
  const locale = await localeFromOgId(id);
  const meta = locale === 'es' ? es.meta : en.meta;
  return renderOg({
    kicker: 'Izky',
    title: 'Nicolás González',
    subtitle: meta.homeDescription,
  });
}
