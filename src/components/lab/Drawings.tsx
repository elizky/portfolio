import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { BlueprintNote } from '@/components/BlueprintNote';
import { DrawingsGallery } from '@/components/lab/DrawingsGallery';
import type { Drawing } from '@/lib/drawings';

function padCount(n: number) {
  return String(n).padStart(2, '0');
}

export async function DrawingsHeader() {
  const t = await getTranslations('drawings');
  const tLab = await getTranslations('lab');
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

export async function Drawings({ drawings }: { drawings: Drawing[] }) {
  const t = await getTranslations('drawings');
  const count = padCount(drawings.length);

  return (
    <div className="lab-page">
      <DrawingsHeader />

      <div className="dr-meta">
        <span>{t('count', { n: count })}</span>
        <span>{t('medium')}</span>
      </div>

      {drawings.length === 0 ? (
        <>
          <div className="mt-8">
            <BlueprintNote>
              grid-column: 4 / 10 (≥1024) · 1 / -1 (&lt;1024) · aspect-ratio: 4 / 3 · border: 1px dashed #2E2E2E
            </BlueprintNote>
          </div>
          <div className="dr-empty">
            <div className="dr-empty-frame">
              <div>
                <p className="dr-empty-title">{t('emptyTitle')}</p>
                <p className="dr-empty-body">{t('emptyBody')}</p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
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
            <div className="flex flex-col gap-1 lg:flex-row lg:flex-wrap lg:gap-x-4">
              <BlueprintNote>
                span by ratio w/h: · ≤ 1.1 → 3 / 2 (portrait, square) · &gt; 1.1 → 6 / 4 (landscape, wide)
              </BlueprintNote>
              <BlueprintNote>
                button: onClick → open lightbox · :hover → border-color #525252 · :active → scale(0.97)
              </BlueprintNote>
            </div>
          </div>
          <DrawingsGallery drawings={drawings} />
          <div className="mt-4">
            <BlueprintNote>
              figcaption: JetBrains Mono 10px · date #525252 · title #9B9B9B · margin-top: 8px
            </BlueprintNote>
          </div>
        </>
      )}
    </div>
  );
}
