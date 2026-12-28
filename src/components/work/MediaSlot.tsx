import { cn } from '@/lib/utils';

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
    <div
      className={cn('media-slot relative', className)}
      style={{ aspectRatio: ratio }}
      aria-hidden="true"
    >
      <span className="ed-meta px-4 text-center">{label}</span>
      {note ? (
        <span className={cn('bp-note absolute bottom-2 left-2', noteClassName)}>
          {note}
        </span>
      ) : null}
    </div>
  );
}
