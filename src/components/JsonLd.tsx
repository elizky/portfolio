import { jsonLdGraph } from '@/lib/seo';

export function JsonLd({ nonce }: { nonce?: string }) {
  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
    />
  );
}
