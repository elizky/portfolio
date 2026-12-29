import { jsonLdGraph } from '@/lib/seo';

export function JsonLd({ data }: { data?: unknown } = {}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data ?? jsonLdGraph) }}
    />
  );
}
