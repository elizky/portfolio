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
}: {
  label: string;
  className?: string;
  ratio?: string;
  note?: string;
  noteClassName?: string;
  src?: string;
  alt?: string;
}) {
  return (
    <div className={cn('min-w-0', className)}>
      {note ? (
        <BlueprintNote className={cn('mb-2 block', noteClassName)}>
          {note}
        </BlueprintNote>
      ) : null}
      <div
        className="media-slot"
        style={{ aspectRatio: ratio }}
        aria-hidden={src ? undefined : true}
      >
        {src ? (
          <Image
            src={src}
            alt={alt || label}
            fill
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <span className="ed-meta px-4 text-center">{label}</span>
        )}
      </div>
    </div>
  );
}
