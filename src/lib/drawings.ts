export type Drawing = {
  id: string;
  src: string;
  width: number;
  height: number;
  date: string;
  title?: { en: string; es: string };
  alt: { en: string; es: string };
};

export type DrawingSpan = { lg: 3 | 6; sm: 2 | 4 };

export const DRAWINGS: readonly Drawing[] = [];

export const FIXTURE_COUNT = 11;

export function allowDrawingsFixture(
  env: {
    VERCEL_ENV?: string;
    NODE_ENV?: string;
    ALLOW_DRAWINGS_FIXTURE?: string;
  } = process.env,
) {
  if (env.VERCEL_ENV === 'production') return false;
  if (env.VERCEL_ENV === 'preview') return true;
  return env.NODE_ENV !== 'production' || env.ALLOW_DRAWINGS_FIXTURE === '1';
}

export function shouldLoadFixture(fixture: string | string[] | undefined) {
  const value = Array.isArray(fixture) ? fixture[0] : fixture;
  return value === '1' && allowDrawingsFixture();
}

export function drawingSpan(width: number, height: number): DrawingSpan {
  return width / height <= 1.1 ? { lg: 3, sm: 2 } : { lg: 6, sm: 4 };
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const next = x % y;
    x = y;
    y = next;
  }
  return x || 1;
}

export function ratioLabel(width: number, height: number): string {
  const g = gcd(width, height);
  return `${width / g}:${height / g}`;
}

export function sortDrawings(items: readonly Drawing[]): Drawing[] {
  return [...items].sort((a, b) => {
    if (a.date === b.date) return 0;
    return a.date < b.date ? 1 : -1;
  });
}

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const FILE_SRC = /^\/images\/lab\/drawings\/[A-Za-z0-9._-]+$/;

export function assertDrawingShape(drawing: Drawing) {
  if (!drawing.id.trim()) throw new Error('drawing id is empty');
  if (!Number.isInteger(drawing.width) || drawing.width <= 0) {
    throw new Error(`drawing ${drawing.id}: width`);
  }
  if (!Number.isInteger(drawing.height) || drawing.height <= 0) {
    throw new Error(`drawing ${drawing.id}: height`);
  }
  if (!DATE.test(drawing.date) || Number.isNaN(Date.parse(`${drawing.date}T00:00:00Z`))) {
    throw new Error(`drawing ${drawing.id}: date`);
  }
  if (!drawing.alt.en.trim() || !drawing.alt.es.trim()) {
    throw new Error(`drawing ${drawing.id}: alt`);
  }
  if (drawing.src.startsWith('data:')) return;
  if (!FILE_SRC.test(drawing.src)) {
    throw new Error(`drawing ${drawing.id}: src`);
  }
}

export function validateDrawingList(items: readonly Drawing[]) {
  const ids = new Set<string>();
  for (const drawing of items) {
    if (ids.has(drawing.id)) {
      throw new Error(`drawing id is not unique: ${drawing.id}`);
    }
    ids.add(drawing.id);
    assertDrawingShape(drawing);
  }
}
