import { Suspense } from 'react';
import { DrawingsFallback, DrawingsLoadingBody } from '@/components/lab/Drawings';
import { DRAWINGS } from '@/lib/drawings';

export default function DrawingsLoading() {
  return (
    <Suspense fallback={<DrawingsFallback empty={DRAWINGS.length === 0} />}>
      <DrawingsLoadingBody />
    </Suspense>
  );
}
