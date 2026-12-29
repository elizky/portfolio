import { cn } from '@/lib/utils';

export function BlueprintNote({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  const parts = children.split(' · ');
  const lock = className?.includes('whitespace-nowrap');
  return (
    <span className={cn('bp-note', className)} aria-hidden="true" inert>
      {parts.length === 1 ? (
        children
      ) : (
        <span
          className={cn(
            'inline-flex max-w-full gap-x-1.5',
            lock ? 'flex-nowrap' : 'flex-wrap',
          )}
        >
          {parts.map((part, index) => (
            <span key={`${index}-${part}`} className="whitespace-nowrap">
              {index > 0 ? `· ${part}` : part}
            </span>
          ))}
        </span>
      )}
    </span>
  );
}

/** Pair of notes that match the active breakpoint. `from="lg"` follows the 12-col ruler. */
export function Bp({
  m,
  d,
  from = 'md',
  className,
}: {
  m?: string;
  d?: string;
  from?: 'md' | 'lg';
  className?: string;
}) {
  const showM = from === 'lg' ? 'block lg:hidden' : 'block md:hidden';
  const showD = from === 'lg' ? 'hidden lg:block' : 'hidden md:block';
  return (
    <>
      {m ? (
        <BlueprintNote className={cn(className, showM)}>{m}</BlueprintNote>
      ) : null}
      {d ? (
        <BlueprintNote className={cn(className, showD)}>{d}</BlueprintNote>
      ) : null}
    </>
  );
}
