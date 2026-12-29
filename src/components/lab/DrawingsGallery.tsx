'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { createPortal } from 'react-dom';
import { useLocale, useTranslations } from 'next-intl';
import {
  drawingSpan,
  ratioLabel,
  type Drawing,
} from '@/lib/drawings';
import type { Locale } from '@/lib/config';
import { registerReveal } from '@/lib/scroll-reveal';

const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';
const OPEN_MS = 280;
const CLOSE_MS = 200;
const FADE_MS = 150;
const SWIPE_PX = 48;
const SWIPE_DOWN = 80;
const SWIPE_V = 0.11;
const SWIPE_DEAD = 8;

function reducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function visible(el: Element) {
  const r = el.getBoundingClientRect();
  return r.bottom > 8 && r.top < window.innerHeight - 8;
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

function Chevron({ dir }: { dir: 'prev' | 'next' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      {dir === 'prev' ? (
        <path d="M10 3.5L5.5 8l4.5 4.5" stroke="currentColor" strokeWidth="1.25" />
      ) : (
        <path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.25" />
      )}
    </svg>
  );
}

function copy(drawing: Drawing, locale: Locale) {
  return {
    title: drawing.title?.[locale] ?? drawing.date,
    alt: drawing.alt[locale],
    ratio: ratioLabel(drawing.width, drawing.height),
  };
}

export function DrawingsGallery({ drawings }: { drawings: Drawing[] }) {
  const t = useTranslations('drawings');
  const locale = useLocale() as Locale;
  const [index, setIndex] = useState<number | null>(null);
  const [broken, setBroken] = useState<Record<string, boolean>>({});
  const originRef = useRef<DOMRect | null>(null);
  const closingRef = useRef(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const gridRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const imgBoxRef = useRef<HTMLDivElement | null>(null);
  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    t: number;
    dx: number;
    dy: number;
    onImg: boolean;
  } | null>(null);
  const openAnims = useRef<Animation[]>([]);

  const open = index !== null;
  const drawing = open ? drawings[index] : null;

  const setBtn = useCallback((id: string, el: HTMLButtonElement | null) => {
    if (el) buttons.current.set(id, el);
    else buttons.current.delete(id);
  }, []);

  const markBroken = useCallback((id: string) => {
    setBroken((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  }, []);

  const preload = useCallback(
    (i: number) => {
      const prev = drawings[(i + drawings.length - 1) % drawings.length];
      const next = drawings[(i + 1) % drawings.length];
      for (const item of [prev, next]) {
        if (!item || item.src.startsWith('data:') || broken[item.id]) continue;
        const img = new Image();
        img.src = item.src;
      }
    },
    [broken, drawings],
  );

  const close = useCallback(() => {
    const current = index;
    if (current === null || closingRef.current) return;
    closingRef.current = true;
    const reduced = reducedMotion();
    const overlay = overlayRef.current;
    const box = imgBoxRef.current;
    const btn = buttons.current.get(drawings[current].id);
    const origin = btn?.querySelector('.drawing-frame');
    const originRect =
      origin && visible(origin) ? origin.getBoundingClientRect() : null;

    const finish = () => {
      closingRef.current = false;
      document.getElementById('site-shell')?.removeAttribute('inert');
      btn?.focus();
      setIndex(null);
    };

    if (!overlay || !box) {
      finish();
      return;
    }

    const ms = reduced ? FADE_MS : CLOSE_MS;
    overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: ms,
      easing: 'ease',
      fill: 'forwards',
    });

    if (reduced || !originRect) {
      box
        .animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: ms,
          easing: 'ease',
          fill: 'forwards',
        })
        .finished.then(finish)
        .catch(finish);
      return;
    }

    const dest = box.getBoundingClientRect();
    const dx = originRect.left - dest.left;
    const dy = originRect.top - dest.top;
    const sx = originRect.width / Math.max(dest.width, 1);
    const sy = originRect.height / Math.max(dest.height, 1);
    box.style.transformOrigin = 'top left';
    box
      .animate(
        [
          { transform: 'translate(0, 0) scale(1)' },
          { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
        ],
        { duration: CLOSE_MS, easing: EASE, fill: 'forwards' },
      )
      .finished.then(finish)
      .catch(finish);
  }, [drawings, index]);

  const go = useCallback(
    (delta: number, instant: boolean) => {
      const current = index;
      if (current === null) return;
      const next = (current + delta + drawings.length) % drawings.length;
      preload(next);
      if (!instant && !reducedMotion()) {
        imgBoxRef.current?.animate(
          [{ opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }],
          { duration: FADE_MS, easing: 'ease' },
        );
      }
      setIndex(next);
    },
    [drawings.length, index, preload],
  );

  useEffect(() => {
    if (!open) return;
    const shell = document.getElementById('site-shell');
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    shell?.setAttribute('inert', '');
    overlayRef.current?.focus();
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
      shell?.removeAttribute('inert');
    };
  }, [open]);

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const frames = [...grid.querySelectorAll<HTMLElement>('.drawing-frame')];
    const stops = frames.map((el, i) =>
      registerReveal(el, {
        kind: 'image',
        persistKey: `${window.location.pathname}:drawing:${drawings[i]?.id ?? i}`,
        onArm() {
          el.dataset.reveal = 'pending';
        },
        onReveal(delayMs) {
          if (delayMs === null) {
            delete el.dataset.reveal;
            el.style.removeProperty('--reveal-delay');
            return;
          }
          el.style.setProperty('--reveal-delay', `${delayMs}ms`);
          el.dataset.reveal = 'in';
        },
      }),
    );
    return () => stops.forEach((stop) => stop());
  }, [drawings]);

  useLayoutEffect(() => {
    if (index === null) return;
    preload(index);
    const overlay = overlayRef.current;
    const box = imgBoxRef.current;
    const origin = originRef.current;
    if (!overlay || !box) return;

    const settle = (anim: Animation, el: HTMLElement, styles: Record<string, string>) => {
      openAnims.current.push(anim);
      anim.finished
        .then(() => {
          Object.assign(el.style, styles);
          anim.cancel();
        })
        .catch(() => {
          Object.assign(el.style, styles);
        });
    };

    overlay.style.opacity = '1';
    if (!origin) return;
    originRef.current = null;
    const reduced = reducedMotion();
    overlay.style.opacity = '0';
    settle(
      overlay.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: reduced ? FADE_MS : 200,
        easing: 'ease',
        fill: 'forwards',
      }),
      overlay,
      { opacity: '1' },
    );
    if (reduced) {
      settle(
        box.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: FADE_MS,
          easing: 'ease',
          fill: 'forwards',
        }),
        box,
        { opacity: '1' },
      );
    } else {
      const dest = box.getBoundingClientRect();
      const dx = origin.left - dest.left;
      const dy = origin.top - dest.top;
      const sx = origin.width / Math.max(dest.width, 1);
      const sy = origin.height / Math.max(dest.height, 1);
      box.style.transformOrigin = 'top left';
      settle(
        box.animate(
          [
            { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
            { transform: 'translate(0, 0) scale(1)' },
          ],
          { duration: OPEN_MS, easing: EASE, fill: 'forwards' },
        ),
        box,
        { transform: 'none' },
      );
    }
    return () => {
      for (const anim of openAnims.current) anim.cancel();
      openAnims.current = [];
    };
  }, [index, preload]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        go(-1, true);
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        go(1, true);
        return;
      }
      if (event.key !== 'Tab' || !overlayRef.current) return;
      const list = [
        ...overlayRef.current.querySelectorAll<HTMLElement>('button:not([hidden])'),
      ].filter((el) => el.offsetParent !== null);
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === overlayRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      } else if (!overlayRef.current.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close, go]);

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    if ((event.target as HTMLElement).closest('button')) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      t: event.timeStamp,
      dx: 0,
      dy: 0,
      onImg: Boolean((event.target as HTMLElement).closest('.lb-img')),
    };
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    start.dx = event.clientX - start.x;
    start.dy = event.clientY - start.y;
    const box = imgBoxRef.current;
    const overlay = overlayRef.current;
    if (reducedMotion() || !box || !overlay) return;
    if (Math.abs(start.dy) > Math.abs(start.dx) && start.dy > 0) {
      box.style.transform = `translateY(${start.dy}px)`;
      overlay.style.opacity = String(Math.max(0.4, 1 - start.dy / 320));
    } else if (Math.abs(start.dx) > Math.abs(start.dy)) {
      box.style.transform = `translateX(${start.dx}px)`;
    }
  }

  function onPointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    drag.current = null;
    const dt = Math.max(event.timeStamp - start.t, 1);
    const vx = start.dx / dt;
    const vy = start.dy / dt;
    const box = imgBoxRef.current;
    const overlay = overlayRef.current;
    if (box) box.style.transform = '';
    if (overlay) overlay.style.opacity = '1';

    const dist = Math.hypot(start.dx, start.dy);
    if (dist <= SWIPE_DEAD) {
      if (!start.onImg) close();
      else overlay?.focus();
      return;
    }

    const horizontal =
      Math.abs(start.dx) >= Math.abs(start.dy) &&
      (Math.abs(start.dx) > SWIPE_PX || Math.abs(vx) > SWIPE_V);
    const down =
      start.dy > 0 &&
      Math.abs(start.dy) >= Math.abs(start.dx) &&
      (start.dy > SWIPE_DOWN || vy > SWIPE_V);

    if (down) {
      close();
      return;
    }
    if (horizontal) {
      go(start.dx < 0 ? 1 : -1, reducedMotion());
    }
  }

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <>
      <div className="drawings-grid" ref={gridRef}>
        {drawings.map((item, i) => {
          const span = drawingSpan(item.width, item.height);
          const text = copy(item, locale);
          const failed = broken[item.id];
          return (
            <figure
              key={item.id}
              className="drawing"
              data-span-lg={span.lg}
              data-span-sm={span.sm}
              style={
                {
                  '--span-lg': span.lg,
                  '--span-sm': span.sm,
                  '--w': item.width,
                  '--h': item.height,
                } as CSSProperties
              }
            >
              <button
                type="button"
                className="drawing-btn"
                aria-label={t('open', { title: text.title })}
                ref={(el) => setBtn(item.id, el)}
                onClick={(event) => {
                  const frame = event.currentTarget.querySelector('.drawing-frame');
                  originRef.current = frame?.getBoundingClientRect() ?? null;
                  closingRef.current = false;
                  setIndex(i);
                }}
              >
                <span className="drawing-frame">
                  {failed ? (
                    <span className="drawing-missing">{t('unavailable')}</span>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.src}
                      alt={text.alt}
                      width={item.width}
                      height={item.height}
                      onError={() => markBroken(item.id)}
                    />
                  )}
                </span>
              </button>
              <figcaption className="drawing-cap">
                <span>{item.date}</span>
                {item.title ? (
                  <span className="drawing-cap-title"> · {text.title}</span>
                ) : null}
              </figcaption>
            </figure>
          );
        })}
      </div>
      {mounted && drawing && index !== null
        ? createPortal(
            <div
              ref={overlayRef}
              className="lb"
              role="dialog"
              aria-modal="true"
              aria-label={copy(drawing, locale).title}
              tabIndex={-1}
              data-lb-index={index}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
            >
              <div className="lb-top">
                <span className="lb-count">
                  {pad(index + 1)} / {pad(drawings.length)}
                </span>
                <button
                  type="button"
                  className="lb-btn"
                  data-lb-close=""
                  aria-label={t('close')}
                  onClick={close}
                >
                  <CloseIcon />
                </button>
              </div>
              <div className="lb-stage">
                <button
                  type="button"
                  className="lb-btn lb-nav lb-prev"
                  aria-label={t('prev')}
                  onClick={() => go(-1, false)}
                >
                  <Chevron dir="prev" />
                </button>
                <button
                  type="button"
                  className="lb-btn lb-nav lb-next"
                  aria-label={t('next')}
                  onClick={() => go(1, false)}
                >
                  <Chevron dir="next" />
                </button>
                <figure className="lb-fig">
                  <div
                    ref={imgBoxRef}
                    className="lb-img"
                    style={
                      {
                        '--w': drawing.width,
                        '--h': drawing.height,
                      } as CSSProperties
                    }
                  >
                    {broken[drawing.id] ? (
                      <span className="drawing-missing">{t('unavailable')}</span>
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={drawing.src}
                        alt={copy(drawing, locale).alt}
                        width={drawing.width}
                        height={drawing.height}
                        onError={() => markBroken(drawing.id)}
                      />
                    )}
                  </div>
                </figure>
              </div>
              <div className="lb-bottom">
                <span className="lb-title">{copy(drawing, locale).title}</span>
                <span className="lb-meta">
                  {drawing.date} · {copy(drawing, locale).ratio}
                </span>
                <span className="lb-hint lb-hint-desk">{t('hintDesktop')}</span>
                <span className="lb-hint lb-hint-mob">{t('hintMobile')}</span>
              </div>
              <div className="sr-only" aria-live="polite">
                {t('live', {
                  n: index + 1,
                  total: drawings.length,
                  title: copy(drawing, locale).title,
                })}
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
