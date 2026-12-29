import type { Drawing } from '@/lib/drawings';

function svg(width: number, height: number, label: string): string {
  const size = Math.max(12, Math.round(Math.min(width, height) / 18));
  const markup = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#232323"/><text x="50%" y="50%" fill="#525252" font-family="ui-monospace, monospace" font-size="${size}" letter-spacing="0.04em" text-anchor="middle" dominant-baseline="middle">DRAWING · ${label}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
}

const SEQUENCE: ReadonlyArray<{
  id: string;
  date: string;
  width: number;
  height: number;
  label: string;
  n: string;
}> = [
  { id: '2026-12-14-ejemplo-01', date: '2026-12-14', width: 900, height: 1200, label: '3:4', n: '01' },
  { id: '2026-12-02-ejemplo-02', date: '2026-12-02', width: 1600, height: 900, label: '16:9', n: '02' },
  { id: '2026-11-20-ejemplo-03', date: '2026-11-20', width: 1000, height: 1000, label: '1:1', n: '03' },
  { id: '2026-11-08-ejemplo-04', date: '2026-11-08', width: 1200, height: 900, label: '4:3', n: '04' },
  { id: '2026-10-27-ejemplo-05', date: '2026-10-27', width: 900, height: 1200, label: '3:4', n: '05' },
  { id: '2026-10-15-ejemplo-06', date: '2026-10-15', width: 1000, height: 1000, label: '1:1', n: '06' },
  { id: '2026-09-30-ejemplo-07', date: '2026-09-30', width: 1200, height: 900, label: '4:3', n: '07' },
  { id: '2026-09-12-ejemplo-08', date: '2026-09-12', width: 900, height: 1200, label: '3:4', n: '08' },
  { id: '2026-08-25-ejemplo-09', date: '2026-08-25', width: 1600, height: 900, label: '16:9', n: '09' },
  { id: '2026-08-03-ejemplo-10', date: '2026-08-03', width: 1000, height: 1000, label: '1:1', n: '10' },
  { id: '2026-07-19-ejemplo-11', date: '2026-07-19', width: 900, height: 1200, label: '3:4', n: '11' },
];

export const FIXTURE_DRAWINGS: readonly Drawing[] = SEQUENCE.map((item) => ({
  id: item.id,
  src: svg(item.width, item.height, item.label),
  width: item.width,
  height: item.height,
  date: item.date,
  title: {
    en: `Ejemplo ${item.n}`,
    es: `Ejemplo ${item.n}`,
  },
  alt: {
    en: `Placeholder drawing ${item.label}`,
    es: `Dibujo de prueba ${item.label}`,
  },
}));
