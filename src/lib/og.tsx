import { ImageResponse } from 'next/og';
import type { Locale } from '@/lib/config';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_TYPE = 'image/png';

export function ogImageMetadata(alts: Record<Locale, string>) {
  return (['en', 'es'] as const).map((id) => ({
    id,
    alt: alts[id],
    size: OG_SIZE,
    contentType: OG_TYPE,
  }));
}

export async function localeFromOgId(
  id: Promise<string | number> | string | undefined,
): Promise<Locale> {
  const value = typeof id === 'object' && id && 'then' in id ? await id : id;
  return value === 'es' ? 'es' : 'en';
}

export function renderOg({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          backgroundColor: '#1C1C1C',
          color: '#EDEDED',
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: '#9B9B9B',
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: title.length > 28 ? 52 : 64,
            fontWeight: 500,
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 24,
            fontSize: 28,
            fontWeight: 400,
            color: '#9B9B9B',
            lineHeight: 1.35,
            maxWidth: 980,
          }}
        >
          {subtitle}
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
