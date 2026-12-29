'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { BlueprintNote } from '@/components/BlueprintNote';
import { DrawingsGallery } from '@/components/lab/DrawingsGallery';
import { DRAWINGS, FIXTURE_COUNT, type Drawing } from '@/lib/drawings';

function padCount(n: number) {
  return String(n).padStart(2, '0');
}

const SKELETON = [
  { lg: 3, sm: 2, w: 3, h: 4 },
  { lg: 6, sm: 4, w: 16, h: 9 },
  { lg: 3, sm: 2, w: 1, h: 1 },
  { lg: 6, sm: 4, w: 4, h: 3 },
  { lg: 3, sm: 2, w: 3, h: 4 },
  { lg: 3, sm: 2, w: 1, h: 1 },
] as const;

export function DrawingsHeader() {
  const t = useTranslations('drawings');
  const tLab = useTranslations('lab');
  return (
    <>
      <p>
        <Link href="/lab" className="nav-link">
          ← {t('back')}
        </Link>
      </p>

      <header className="mt-8 site-grid">
        <div className="col-span-4 lg:col-span-7">
          <BlueprintNote className="mb-3 block md:hidden">
            col 1–4 · font-size: 32px / font-weight: 500
          </BlueprintNote>
          <BlueprintNote className="mb-3 hidden md:block lg:hidden">
            col 1–4 · font-size: 40px / font-weight: 500
          </BlueprintNote>
          <BlueprintNote className="mb-3 hidden lg:block">
            col 1–7 · font-size: 40px / font-weight: 500
          </BlueprintNote>
          <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-fg-muted">
            {tLab('title')}
          </p>
          <h1 className="mt-3 text-[32px] font-medium leading-[1.25] tracking-[-0.02em] text-fg md:text-[40px] md:leading-[1.2]">
            {t('title')}
          </h1>
          <p className="mt-5 max-w-[36em] text-[20px] font-normal leading-[1.45] text-fg">
            {t('lead')}
          </p>
        </div>
      </header>
    </>
  );
}

export function DrawingsMeta({ count }: { count: number }) {
  const t = useTranslations('drawings');
  return (
    <div className="dr-meta">
      <span>{t('count', { n: padCount(count) })}</span>
      <span>{t('medium')}</span>
    </div>
  );
}

export function DrawingsEmptyNotes() {
  return (
    <div className="mt-8">
      <BlueprintNote>
        grid-column: 4 / 10 (≥1024) · 1 / -1 (&lt;1024) · aspect-ratio: 4 / 3 · border: 1px dashed #2E2E2E
      </BlueprintNote>
    </div>
  );
}

export function DrawingsGalleryNotes() {
  return (
    <div className="mt-8">
      <BlueprintNote className="mb-3 block md:hidden">
        display: grid · grid-template-columns: repeat(4, minmax(0, 1fr)) · column-gap: 14px · row-gap: 40px · align-items: start
      </BlueprintNote>
      <BlueprintNote className="mb-3 hidden md:block lg:hidden">
        display: grid · grid-template-columns: repeat(4, minmax(0, 1fr)) · column-gap: 24px · row-gap: 56px · align-items: start
      </BlueprintNote>
      <BlueprintNote className="mb-3 hidden lg:block">
        display: grid · grid-template-columns: repeat(12, minmax(0, 1fr)) · column-gap: 24px · row-gap: 72px · grid-auto-flow: row · align-items: start
      </BlueprintNote>
      <div className="dr-span-notes flex flex-col gap-1 lg:flex-row lg:flex-wrap lg:gap-x-4">
        <BlueprintNote className="lg:hidden">
          span by ratio w/h: · ≤ 1.1 → 3 / 2 (portrait, square) · &gt; 1.1 → 6 / 4 (landscape, wide)
        </BlueprintNote>
        <BlueprintNote className="hidden lg:inline-block">
          span by ratio w/h: · ≤ 1.1 → 3 / 2 · &gt; 1.1 → 6 / 4
        </BlueprintNote>
        <BlueprintNote>
          button: onClick → open lightbox · :hover → border-color #525252 · :active → scale(0.97)
        </BlueprintNote>
      </div>
    </div>
  );
}

export function DrawingsCaptionNote() {
  return (
    <div className="mt-4">
      <BlueprintNote>
        figcaption: JetBrains Mono 10px · date #525252 · title #9B9B9B · margin-top: 8px
      </BlueprintNote>
    </div>
  );
}

export function DrawingsEmpty() {
  const t = useTranslations('drawings');
  return (
    <div className="dr-empty">
      <div className="dr-empty-frame">
        <div>
          <p className="dr-empty-title">{t('emptyTitle')}</p>
          <p className="dr-empty-body">{t('emptyBody')}</p>
        </div>
      </div>
    </div>
  );
}

export function DrawingsSkeletonGrid() {
  return (
    <div className="drawings-grid">
      {SKELETON.map((item, index) => (
        <div
          key={index}
          className="drawing drawing-skel"
          style={{
            ['--span-lg' as string]: item.lg,
            ['--span-sm' as string]: item.sm,
            ['--w' as string]: item.w,
            ['--h' as string]: item.h,
          }}
        >
          <div className="drawing-frame drawing-skel-frame" />
          <div className="drawing-skel-cap" />
        </div>
      ))}
    </div>
  );
}

export function DrawingsFallback({ empty }: { empty: boolean }) {
  const count = empty ? DRAWINGS.length : DRAWINGS.length || FIXTURE_COUNT;
  return (
    <div className="lab-page" aria-busy="true">
      <DrawingsHeader />
      <DrawingsMeta count={count} />
      {empty ? (
        <>
          <DrawingsEmptyNotes />
          <DrawingsEmpty />
        </>
      ) : (
        <>
          <DrawingsGalleryNotes />
          <DrawingsSkeletonGrid />
        </>
      )}
    </div>
  );
}

export function DrawingsLoadingBody() {
  const fixture = useSearchParams().get('fixture') === '1';
  const empty = DRAWINGS.length === 0 && !fixture;
  return <DrawingsFallback empty={empty} />;
}

export function Drawings({ drawings }: { drawings: Drawing[] }) {
  return (
    <div className="lab-page">
      <DrawingsHeader />
      <DrawingsMeta count={drawings.length} />
      {drawings.length === 0 ? (
        <>
          <DrawingsEmptyNotes />
          <DrawingsEmpty />
        </>
      ) : (
        <>
          <DrawingsGalleryNotes />
          <DrawingsGallery drawings={drawings} />
          <DrawingsCaptionNote />
        </>
      )}
    </div>
  );
}
