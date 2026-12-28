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
}: {
  label: string;
  className?: string;
  ratio?: string;
  note?: string;
  noteClassName?: string;
  src?: string;
  alt?: string;
  fit?: 'cover' | 'contain';
}) {
  return (
    <div className={cn('min-w-0', className)}>
      {note ? (
        <BlueprintNote className={cn('mb-2 block', noteClassName)}>
          {note}
        </BlueprintNote>
      ) : null}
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
              sizes="(min-width: 1024px) 50vw, 100vw"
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
    </div>
  );
}
