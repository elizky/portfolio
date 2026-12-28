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

/** Desktop/mobile pair so annotations always match the active breakpoint. */
export function Bp({
  m,
  d,
  className,
}: {
  m?: string;
  d?: string;
  className?: string;
}) {
  return (
    <>
      {m ? (
        <BlueprintNote className={cn(className, 'block md:hidden')}>{m}</BlueprintNote>
      ) : null}
      {d ? (
        <BlueprintNote className={cn(className, 'hidden md:block')}>{d}</BlueprintNote>
      ) : null}
    </>
  );
}
