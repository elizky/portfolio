import { cn } from '@/lib/utils';

export function BlueprintNote({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <span className={cn('bp-note', className)} aria-hidden="true">
      {children}
    </span>
  );
}
