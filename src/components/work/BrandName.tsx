export function BrandName({
  name,
  accent,
}: {
  name: string;
  accent?: string;
}) {
  if (!accent || name.length === 0) return name;
  return (
    <>
      <span style={{ color: accent }}>{name.slice(0, 1)}</span>
      {name.slice(1)}
    </>
  );
}
