import Image from 'next/image';
import { cn } from '@/lib/utils';
import { BlueprintNote } from '@/components/BlueprintNote';

export function MediaSlot({
  label,
  className,
  ratio = '16 / 10',
  note,
  noteClassName,
  src,
  alt = '',
  fit = 'cover',
  caption,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority = false,
}: {
  label: string;
  className?: string;
  ratio?: string;
  note?: string;
  noteClassName?: string;
  src?: string;
  alt?: string;
  fit?: 'cover' | 'contain';
  caption?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const frame = (
    <div
      className={cn('media-slot', fit === 'contain' && 'media-slot--matte')}
      style={{ aspectRatio: ratio }}
      aria-hidden={src ? undefined : true}
    >
      {src ? (
        <span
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
            className={
              fit === 'contain'
                ? 'object-contain object-center'
                : 'object-cover object-top'
            }
          />
        </span>
      ) : (
        <span className="ed-meta px-4 text-center">{label}</span>
      )}
    </div>
  );

  return (
    <div className={cn('min-w-0', className)}>
      {note ? (
        <BlueprintNote className={cn('mb-2 block', noteClassName)}>
          {note}
        </BlueprintNote>
      ) : null}
      {caption ? (
        <figure className="min-w-0">
          {frame}
          <figcaption className="mt-3 text-[14px] leading-[1.35] text-fg-muted">
            {caption}
          </figcaption>
        </figure>
      ) : (
        frame
      )}
    </div>
  );
}
