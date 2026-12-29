'use client';

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import {
  LAB_FILTERS,
  LAB_GALLERY,
  LAB_ITEMS,
  readLabView,
  subscribeLabView,
  writeLabView,
  type LabFilter,
  type LabItem,
  type LabView,
} from '@/lib/lab';
import { BrandName } from '@/components/lab/BrandName';
import { LabThumb } from '@/components/lab/LabThumb';
import { LabItemLinks, needsStretch } from '@/components/lab/LabItemLinks';
import { BlueprintNote, Bp } from '@/components/BlueprintNote';
import { BlueprintDimension } from '@/components/BlueprintDimension';

const FILTER_FADE_MS = 180;
const FINE_HOVER = '(hover: hover) and (pointer: fine)';

function useLabFluidHover(
  listRef: RefObject<HTMLDivElement | null>,
  fluidRef: RefObject<HTMLDivElement | null>,
  resetKey: string,
) {
  useEffect(() => {
    const listEl = listRef.current;
    const fluidEl = fluidRef.current;
    if (!listEl || !fluidEl) return;
    const list = listEl;
    const fluid = fluidEl;

    const fine = window.matchMedia(FINE_HOVER);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let session = false;
    let lastX = 0;
    let lastY = 0;
    let lastRow: HTMLElement | null = null;

    function hide() {
      session = false;
      lastRow = null;
      fluid.classList.remove('is-on', 'is-move');
    }

    function rowAt(x: number, y: number) {
      for (const node of document.elementsFromPoint(x, y)) {
        const row = node.closest('.lab-row');
        if (row instanceof HTMLElement && list.contains(row)) return row;
      }
      return null;
    }

    function place(row: HTMLElement, slide: boolean) {
      const listBox = list.getBoundingClientRect();
      const rowBox = row.getBoundingClientRect();
      fluid.style.width = `${rowBox.width}px`;
      fluid.style.height = `${rowBox.height}px`;
      fluid.style.borderRadius = getComputedStyle(row).borderRadius;
      fluid.style.transform = `translateY(${rowBox.top - listBox.top}px)`;
      if (slide && !reduce.matches) fluid.classList.add('is-move');
      else fluid.classList.remove('is-move');
      fluid.classList.add('is-on');
      session = true;
      lastRow = row;
    }

    function onPointer(event: PointerEvent) {
      if (!fine.matches) return;
      lastX = event.clientX;
      lastY = event.clientY;
      const row = rowAt(lastX, lastY);
      if (!row) {
        if (session) hide();
        return;
      }
      if (row === lastRow) return;
      place(row, session);
    }

    function onScroll() {
      if (!fine.matches || !session) return;
      const row = rowAt(lastX, lastY);
      if (!row) {
        hide();
        return;
      }
      place(row, row !== lastRow && !reduce.matches);
    }

    hide();
    list.addEventListener('pointerenter', onPointer);
    list.addEventListener('pointermove', onPointer);
    list.addEventListener('pointerleave', hide);
    window.addEventListener('scroll', onScroll, { capture: true, passive: true });
    fine.addEventListener('change', hide);
    return () => {
      hide();
      list.removeEventListener('pointerenter', onPointer);
      list.removeEventListener('pointermove', onPointer);
      list.removeEventListener('pointerleave', hide);
      window.removeEventListener('scroll', onScroll, true);
      fine.removeEventListener('change', hide);
    };
  }, [listRef, fluidRef, resetKey]);
}

function HitTitle({
  item,
  className,
  stretch,
}: {
  item: LabItem;
  className: string;
  stretch: boolean;
}) {
  const t = useTranslations('lab');
  const name = <BrandName id={item.id} name={t(`${item.id}.name`)} />;
  if (!stretch || !item.href) {
    return <h2 className={className}>{name}</h2>;
  }
  if (item.external) {
    return (
      <h2 className={className}>
        <a
          className="lab-stretched"
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t(`hit.${item.id}`)}
        >
          {name}
        </a>
      </h2>
    );
  }
  return (
    <h2 className={className}>
      <Link className="lab-stretched" href={item.href}>
        {name}
      </Link>
    </h2>
  );
}

function LabHit({
  item,
  className,
  stretch,
  label,
  children,
}: {
  item: LabItem;
  className: string;
  stretch: boolean;
  label?: string;
  children: ReactNode;
}) {
  if (stretch) {
    return <div className={className}>{children}</div>;
  }
  if (!item.href) {
    return <article className={className}>{children}</article>;
  }
  if (item.external) {
    return (
      <a
        href={item.href}
        className={className}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={item.href} className={className}>
      {children}
    </Link>
  );
}

function LabCard({ item, dimensionId }: { item: LabItem; dimensionId?: string }) {
  const t = useTranslations('lab');
  const stretch = needsStretch(item);
  const body = (
    <>
      <LabThumb item={item} label={t(`${item.id}.name`)} dimensionId={dimensionId} />
      <div className="mt-3 flex min-w-0 flex-col gap-1">
        <HitTitle
          item={item}
          stretch={stretch}
          className="text-[22px] font-medium leading-[1.25] tracking-[-0.02em] text-fg"
        />
        {item.id === 'izkito' ? (
          <BlueprintNote className="whitespace-nowrap">
            {'::first-letter { color: #00D4FF }'}
          </BlueprintNote>
        ) : null}
        <p className="text-[14px] font-normal leading-[1.35] text-fg-muted">
          {t(`${item.id}.description`)}
        </p>
        <p className="font-mono text-[11px] tracking-[0.04em] text-fg-muted">
          {t(`${item.id}.detail`)}
        </p>
        <LabItemLinks item={item} />
      </div>
    </>
  );

  return (
    <LabHit
      item={item}
      stretch={stretch}
      className={stretch ? 'lab-card lab-card--ext min-w-0' : 'lab-card block min-w-0'}
      label={item.external ? t(`hit.${item.id}`) : undefined}
    >
      {body}
    </LabHit>
  );
}

function LabRow({ item }: { item: LabItem }) {
  const t = useTranslations('lab');
  const stretch = needsStretch(item);
  const type = t(`type.${item.type}`);
  const description =
    item.id === 'izkito'
      ? `${t('izkito.description')} ${t('izkito.detail')}`
      : t(`${item.id}.description`);
  const inner = (
    <>
      <div className="lab-row-main">
        <LabThumb
          item={item}
          label={t(`${item.id}.name`)}
          className="lab-thumb--row"
        />
        <div className="lab-row-body">
          <HitTitle
            item={item}
            stretch={stretch}
            className="text-[16px] font-medium leading-[1.25] tracking-[-0.02em] text-fg"
          />
          {item.id === 'izkito' ? (
            <BlueprintNote className="mt-1 block whitespace-nowrap">
              {'::first-letter { color: #00D4FF }'}
            </BlueprintNote>
          ) : null}
          <p className="mt-1 text-[14px] leading-[1.35] text-fg-muted">
            {description}
          </p>
          <p className="lab-row-meta">
            {type} · {item.year}
          </p>
          <LabItemLinks item={item} />
        </div>
      </div>
      <p className="lab-row-type">{type}</p>
      <p className="lab-row-year">{item.year}</p>
    </>
  );

  return (
    <LabHit
      item={item}
      stretch={stretch}
      className={stretch ? 'lab-row lab-row--ext' : 'lab-row'}
      label={item.external ? t(`hit.${item.id}`) : undefined}
    >
      {inner}
    </LabHit>
  );
}

export function LabExplorer() {
  const t = useTranslations('lab');
  const view = useSyncExternalStore(
    subscribeLabView,
    readLabView,
    () => 'gallery' as const,
  );
  const [filter, setFilter] = useState<LabFilter>('all');
  const [fading, setFading] = useState(false);
  const [ready, setReady] = useState(false);
  const fadeRef = useRef<number | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const fluidRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.dataset.labView = readLabView();
    const id = window.setTimeout(() => setReady(true), 0);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    return () => {
      if (fadeRef.current !== null) window.clearTimeout(fadeRef.current);
    };
  }, []);

  const items = LAB_ITEMS.filter(
    (item) => filter === 'all' || item.filter === filter,
  );

  useLabFluidHover(listRef, fluidRef, `${view}:${filter}:${items.map((item) => item.id).join(',')}`);

  function hideFluid() {
    fluidRef.current?.classList.remove('is-on', 'is-move');
  }

  function onView(next: LabView) {
    hideFluid();
    writeLabView(next);
  }

  function onFilter(next: LabFilter) {
    if (next === filter) return;
    hideFluid();
    setFading(true);
    if (fadeRef.current !== null) window.clearTimeout(fadeRef.current);
    fadeRef.current = window.setTimeout(() => {
      setFilter(next);
      setFading(false);
      fadeRef.current = null;
    }, FILTER_FADE_MS);
  }

  return (
    <div className="lab-page">
      <header className="site-grid">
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
          <h1 className="text-[32px] font-medium leading-[1.25] tracking-[-0.02em] text-fg md:text-[40px] md:leading-[1.2]">
            {t('title')}
          </h1>
          <p className="mt-5 text-[20px] font-normal leading-[1.45] text-fg">
            {t('lead')}
          </p>
        </div>
      </header>

      <div className="mt-10 flex flex-col gap-6 md:mt-14 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-2">
        <BlueprintNote className="block md:hidden whitespace-nowrap">
          display: flex · gap: 8px 20px
        </BlueprintNote>
        <div
          className="flex flex-wrap gap-x-5 gap-y-2"
          role="tablist"
          aria-label={t('filtersLabel')}
        >
          {LAB_FILTERS.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              className="lab-filter"
              aria-selected={filter === key}
              onClick={() => onFilter(key)}
            >
              {t(`filters.${key}`)}
            </button>
          ))}
        </div>
        <BlueprintNote className="hidden md:block">
          :hover → bg #232323 · #EDEDED
        </BlueprintNote>
        </div>

        <div className="flex flex-col gap-2 md:items-end">
          <Bp d="display: flex · justify-between · items-center" />
          <div
            className={cn('lab-view-switch', ready && 'is-ready')}
            role="group"
            aria-label={t('viewLabel')}
          >
            <button
              type="button"
              className="lab-toggle"
              data-view="gallery"
              aria-pressed={ready ? view === 'gallery' : undefined}
              onClick={() => onView('gallery')}
            >
              {t('viewGallery')}
            </button>
            <button
              type="button"
              className="lab-toggle"
              data-view="list"
              aria-pressed={ready ? view === 'list' : undefined}
              onClick={() => onView('list')}
            >
              {t('viewList')}
            </button>
          </div>
          <p className="lab-view-hint" aria-hidden="true" inert>
            {t('viewHint')}
          </p>
        </div>
      </div>

      <div
        className={cn('lab-filter-fade mt-10 md:mt-12', fading && 'is-fading')}
      >
        {items.length === 0 ? (
          <p className="border-t border-line py-16 text-[16px] leading-[1.6] text-fg-muted">
            {t('empty')}
          </p>
        ) : (
          <div className={cn('lab-views', view === 'list' && 'is-list')}>
            <div className="lab-view lab-view-gallery">
              <div className="site-grid lab-gallery bp-dimension-grid">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className={cn('min-w-0', LAB_GALLERY[item.id].className)}
                    data-lab-id={item.id}
                  >
                    <p className="lab-view-hint mb-2 hidden lg:block whitespace-nowrap" aria-hidden="true" inert>
                      {LAB_GALLERY[item.id].note}
                    </p>
                    <LabCard
                      item={item}
                      dimensionId={
                        item.id === 'vlogs' ||
                        item.id === 'drawings' ||
                        item.id === 'designSystem'
                          ? `lab-gallery-${item.id}`
                          : undefined
                      }
                    />
                  </div>
                ))}
                {items.some((item) => item.id === 'vlogs') ? (
                  <BlueprintDimension
                    key={`dim-vlogs-${filter}-${view}`}
                    target="lab-gallery-vlogs"
                    column={7}
                  />
                ) : null}
                {items.some((item) => item.id === 'drawings') ? (
                  <BlueprintDimension
                    key={`dim-drawings-${filter}-${view}`}
                    target="lab-gallery-drawings"
                    column={5}
                  />
                ) : null}
                {items.some((item) => item.id === 'designSystem') ? (
                  <BlueprintDimension
                    key={`dim-ds-${filter}-${view}`}
                    target="lab-gallery-designSystem"
                    column={1}
                  />
                ) : null}
              </div>
            </div>
            <div className="lab-view lab-view-list">
              <Bp
                from="lg"
                m="display: block · inner: flex · flex-direction: row · gap: 16px · border-bottom: 1px solid #2E2E2E · padding-block: 20px"
                d="display: grid · cols 1 / 2–9 / 10–11 / 12 · column-gap: 24px · padding-block: 20px"
                className="mb-3"
              />
              <BlueprintNote className="mb-3 block">
                {
                  'primary: <a> on title + ::after · { position: absolute; inset: 0 } · secondary: <a> sibling, z-index: 2 · no nested <a>'
                }
              </BlueprintNote>
              <BlueprintNote className="mb-3 block">
                :hover → bg #232323 · :active → scale(0.97) · :focus-visible → outline on row (::after)
              </BlueprintNote>
              <div className="lab-list" ref={listRef}>
                <div
                  ref={fluidRef}
                  className="lab-fluid"
                  aria-hidden="true"
                />
                {items.map((item) => (
                  <LabRow key={item.id} item={item} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
