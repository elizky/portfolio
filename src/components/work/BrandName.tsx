export function BrandName({
  name,
  accent,
}: {
  name: string;
  accent?: string;
}) {
  if (!accent || name.length === 0) return name;
  return (
    <span
      className="brand-letter"
      style={{ ['--brand-letter' as string]: accent }}
    >
      {name}
    </span>
  );
}
