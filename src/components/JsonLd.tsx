import { headers } from 'next/headers';
import { jsonLdGraph } from '@/lib/seo';

export async function JsonLd({ data }: { data?: unknown } = {}) {
  const nonce = (await headers()).get('x-nonce') ?? undefined;
  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data ?? jsonLdGraph) }}
    />
  );
}
