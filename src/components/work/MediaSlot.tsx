import { cn } from '@/lib/utils';

export function MediaSlot({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div className={cn('media-slot', className)} aria-hidden="true">
      <span className="ed-meta px-4 text-center">{label}</span>
    </div>
  );
}
