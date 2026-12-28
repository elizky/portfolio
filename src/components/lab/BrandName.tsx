import type { LabItemId } from '@/lib/lab';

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
    <span className={className}>
      <span className="text-brand-izkito">I</span>
      {name.slice(1)}
    </span>
  );
}
