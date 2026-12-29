'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { registerReveal } from '@/lib/scroll-reveal';

const DESKTOP_MQ = '(min-width: 1024px)';
const MIN_LINE_PX = 8;
const GAP_PX = 8;
const TEXT_RESERVE_PX = 36;

type BlueprintDimensionProps = {
  /** Valor de data-dimension-id del elemento medido. Único dentro de su .site-grid. */
  target: string;
  /** Columna desktop que contiene la guía. */
  column: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
  /** Marcas perpendiculares en los extremos. Default: 'ends'. */
  ticks?: 'ends' | 'none';
};

type Box = {
  left: number;
  width: number;
  top: number;
  height: number;
  label: string;
};

function columnBox(grid: HTMLElement, column: number) {
  const cs = getComputedStyle(grid);
  const cols = cs.gridTemplateColumns.split(' ').map((part) => Number.parseFloat(part));
  const gap = Number.parseFloat(cs.columnGap) || 0;
  const paddingLeft = Number.parseFloat(cs.paddingLeft) || 0;
  let left = paddingLeft;
  for (let i = 0; i < column - 1; i += 1) {
    left += (cols[i] ?? 0) + gap;
  }
  return { left, width: cols[column - 1] ?? 0 };
}

function isShown(el: HTMLElement) {
  if (el.getClientRects().length === 0) return false;
  const cs = getComputedStyle(el);
  return cs.display !== 'none' && cs.visibility !== 'hidden';
}

function ancestorScale(el: HTMLElement, grid: HTMLElement) {
  let scale = 1;
  let node: HTMLElement | null = el;
  while (node && node !== grid) {
    const transform = getComputedStyle(node).transform;
    if (transform && transform !== 'none') {
      scale *= new DOMMatrixReadOnly(transform).a;
    }
    node = node.parentElement;
  }
  return scale;
}

function sameBox(a: Box | null, b: Box | null) {
  if (a === b) return true;
  if (!a || !b) return false;
  return (
    a.left === b.left &&
    a.width === b.width &&
    a.top === b.top &&
    a.height === b.height &&
    a.label === b.label
  );
}

export function BlueprintDimension({
  target,
  column,
  ticks = 'ends',
}: BlueprintDimensionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<Box | null>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const grid = root.parentElement;
    if (!grid?.classList.contains('site-grid')) return;

    const mq = window.matchMedia(DESKTOP_MQ);
    let raf = 0;
    let ro: ResizeObserver | null = null;
    let mo: MutationObserver | null = null;
    let layoutHeight = 0;
    let stopped = false;

    const apply = (next: Box | null) => {
      setBox((prev) => (sameBox(prev, next) ? prev : next));
    };

    const disconnect = () => {
      ro?.disconnect();
      ro = null;
      mo?.disconnect();
      mo = null;
    };

    const measure = () => {
      if (stopped || !mq.matches) {
        apply(null);
        return;
      }
      const el = grid.querySelector(`[data-dimension-id="${CSS.escape(target)}"]`);
      if (!(el instanceof HTMLElement) || !isShown(el)) {
        apply(null);
        return;
      }

      const col = columnBox(grid, column);
      const targetRect = el.getBoundingClientRect();
      const gridRect = grid.getBoundingClientRect();
      const scale = ancestorScale(el, grid);
      const height =
        layoutHeight ||
        (scale !== 0 ? targetRect.height / Math.abs(scale) : el.offsetHeight);
      if (height <= 0 || col.width <= 0) {
        apply(null);
        return;
      }
      if (height < MIN_LINE_PX * 2 + GAP_PX * 2 + TEXT_RESERVE_PX) {
        apply(null);
        return;
      }

      let top = targetRect.top - gridRect.top - grid.clientTop;
      if (scale !== 1 && scale !== 0) {
        const center = targetRect.top + targetRect.height / 2;
        top = center - height / 2 - gridRect.top - grid.clientTop;
      }

      apply({
        left: col.left,
        width: col.width,
        top,
        height,
        label: `${Math.round(height)}px`,
      });
    };

    const schedule = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        measure();
      });
    };

    const observe = () => {
      disconnect();
      if (!mq.matches) return;
      ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          if (!(entry.target instanceof HTMLElement)) continue;
          if (entry.target.getAttribute('data-dimension-id') !== target) continue;
          const size = entry.borderBoxSize?.[0];
          layoutHeight = size ? size.blockSize : entry.contentRect.height;
        }
        schedule();
      });
      ro.observe(grid);
      const el = grid.querySelector(`[data-dimension-id="${CSS.escape(target)}"]`);
      if (el instanceof HTMLElement) ro.observe(el);
      for (const child of grid.children) {
        if (!(child instanceof HTMLElement) || child === root) continue;
        const pos = getComputedStyle(child).position;
        if (pos === 'absolute' || pos === 'fixed') continue;
        ro.observe(child);
      }
      if (grid.classList.contains('lab-gallery')) {
        mo = new MutationObserver(() => {
          observe();
          schedule();
        });
        mo.observe(grid, { childList: true });
      }
    };

    const onMq = () => {
      if (!mq.matches) {
        disconnect();
        apply(null);
        return;
      }
      observe();
      measure();
    };

    const onTransitionEnd = () => {
      measure();
    };

    mq.addEventListener('change', onMq);
    grid.addEventListener('transitionend', onTransitionEnd);
    void document.fonts.ready.then(() => {
      if (!stopped) measure();
    });

    if (mq.matches) {
      observe();
      measure();
    } else {
      apply(null);
    }

    return () => {
      stopped = true;
      if (raf) window.cancelAnimationFrame(raf);
      disconnect();
      mq.removeEventListener('change', onMq);
      grid.removeEventListener('transitionend', onTransitionEnd);
    };
  }, [target, column]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !box) return;
    let doneTimer = 0;
    const stop = registerReveal(root, {
      kind: 'guide',
      persistKey: `${window.location.pathname}:${target}`,
      onArm() {
        root.dataset.draw = 'pending';
      },
      onReveal(delayMs) {
        if (delayMs === null) {
          delete root.dataset.draw;
          return;
        }
        root.dataset.draw = 'in';
        doneTimer = window.setTimeout(() => {
          root.dataset.draw = 'done';
        }, 600);
      },
    });
    return () => {
      if (doneTimer) window.clearTimeout(doneTimer);
      stop();
    };
  }, [box, target]);

  return (
    <div
      ref={rootRef}
      className="bp-dimension bp-dimension--vertical"
      aria-hidden="true"
      inert
      data-dimension-target={target}
      data-ready={box ? '' : undefined}
      style={
        box
          ? {
              left: box.left,
              width: box.width,
              top: box.top,
              height: box.height,
            }
          : undefined
      }
    >
      {box ? (
        <>
          <span className="bp-dimension-segment bp-dimension-segment--start" />
          <span className="bp-note">{box.label}</span>
          <span className="bp-dimension-segment bp-dimension-segment--end" />
          {ticks === 'ends' ? (
            <>
              <span className="bp-dimension-tick bp-dimension-tick--start" />
              <span className="bp-dimension-tick bp-dimension-tick--end" />
            </>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
