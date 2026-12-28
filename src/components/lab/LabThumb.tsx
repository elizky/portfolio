import { cn } from '@/lib/utils';

export function LabThumb({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <div className={cn('lab-thumb', className)} aria-hidden="true">
      <span className="lab-thumb-label">{label}</span>
    </div>
  );
}
