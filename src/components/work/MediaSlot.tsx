import { cn } from '@/lib/utils';
import { BlueprintNote } from '@/components/BlueprintNote';

export function MediaSlot({
  label,
  className,
  ratio = '16 / 10',
  note,
  noteClassName,
}: {
  label: string;
  className?: string;
  ratio?: string;
  note?: string;
  noteClassName?: string;
}) {
  return (
    <div className={cn('min-w-0', className)}>
      {note ? (
        <BlueprintNote className={cn('mb-2 block', noteClassName)}>
          {note}
        </BlueprintNote>
      ) : null}
      <div className="media-slot" style={{ aspectRatio: ratio }} aria-hidden="true">
        <span className="ed-meta px-4 text-center">{label}</span>
      </div>
    </div>
  );
}
