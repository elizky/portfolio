'use client';

import { useLayoutEffect, useRef } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { registerReveal } from '@/lib/scroll-reveal';
import { BlueprintNote } from '@/components/BlueprintNote';

export function MediaSlot({
  label,
  className,
  ratio = '16 / 10',
  note,
  noteMobile,
  noteClassName,
  caption,
  legend,
  src,
  mobileSrc,
  alt = '',
  fit = 'cover',
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority = false,
  unoptimized = false,
  dimensionId,
}: {
  label: string;
  className?: string;
  ratio?: string;
  note?: string;
  noteMobile?: string;
  noteClassName?: string;
  caption?: string;
  legend?: string;
  src?: string;
  mobileSrc?: string;
  alt?: string;
  fit?: 'cover' | 'contain';
  sizes?: string;
  priority?: boolean;
  unoptimized?: boolean;
  dimensionId?: string;
}) {
  const mediaRef = useRef<HTMLElement | null>(null);
  const imgClass =
    fit === 'contain'
      ? 'h-full w-full object-contain object-center'
      : 'h-full w-full object-cover object-top';

  useLayoutEffect(() => {
    const el = mediaRef.current;
    if (!el || priority || !src) return;
    return registerReveal(el, {
      kind: 'image',
      persistKey: `${window.location.pathname}:media:${dimensionId ?? src}`,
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
    });
  }, [priority, src, dimensionId]);

  const frame = (
    <div
      className={cn('media-slot', fit === 'contain' && 'media-slot--matte')}
      style={{ aspectRatio: ratio }}
      aria-hidden={src ? undefined : true}
      inert={src ? undefined : true}
      data-dimension-id={dimensionId}
    >
      {src ? (
        mobileSrc ? (
          <picture
            ref={(node) => {
              mediaRef.current = node;
            }}
            className={cn(
              'media-slot-media',
              fit === 'contain' && 'media-slot-media--padded',
            )}
          >
            <source media="(max-width: 639px)" srcSet={mobileSrc} />
            {/* native img so <picture> currentSrc switches at 639px */}
            <img
              src={src}
              alt={alt || label}
              className={imgClass}
              fetchPriority={priority ? 'high' : undefined}
            />
          </picture>
        ) : (
          <span
            ref={(node) => {
              mediaRef.current = node;
            }}
            className={cn(
              'media-slot-media',
              fit === 'contain' && 'media-slot-media--padded',
            )}
          >
            <Image
              src={src}
              alt={alt || label}
              fill
              sizes={sizes}
              priority={priority}
              fetchPriority={priority ? 'high' : 'auto'}
              unoptimized={unoptimized}
              className={imgClass}
            />
          </span>
        )
      ) : (
        <span className="ed-meta px-4 text-center">{label}</span>
      )}
    </div>
  );

  return (
    <div className={cn('min-w-0', className)}>
      {noteMobile ? (
        <BlueprintNote className="mb-2 block lg:hidden">{noteMobile}</BlueprintNote>
      ) : null}
      {note ? (
        <BlueprintNote
          className={cn(
            'mb-2 block',
            noteMobile ? 'hidden lg:block' : noteClassName,
          )}
        >
          {note}
        </BlueprintNote>
      ) : null}
      {legend ? (
        <figure className="min-w-0">
          {frame}
          {caption ? (
            <span
              className="bp-note"
              aria-hidden="true"
              inert
              style={{ display: 'block', marginTop: '8px' }}
            >
              {caption}
            </span>
          ) : null}
          <figcaption className="mt-3 text-[14px] leading-[1.35] text-fg-muted">
            {legend}
          </figcaption>
        </figure>
      ) : (
        <>
          {frame}
          {caption ? (
            <span
              className="bp-note"
              aria-hidden="true"
              inert
              style={{ display: 'block', marginTop: '8px' }}
            >
              {caption}
            </span>
          ) : null}
        </>
      )}
    </div>
  );
}
