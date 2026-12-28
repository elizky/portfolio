import type { LabItemId } from '@/lib/lab';
import { cn } from '@/lib/utils';

export function BrandName({
  id,
  name,
  className,
}: {
  id: LabItemId;
  name: string;
  className?: string;
}) {
  if (id !== 'izkito' || !name.startsWith('I')) {
    return <span className={className}>{name}</span>;
  }

  return (
    <span
      className={cn('brand-letter', className)}
      style={{ ['--brand-letter' as string]: '#00D4FF' }}
    >
      {name}
    </span>
  );
}
