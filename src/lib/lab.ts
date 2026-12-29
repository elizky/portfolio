export const LAB_VIEW_KEY = 'izky-lab-view';

export const LAB_FILTERS = [
  'all',
  'izkito',
  'vlogs',
  'music',
  'drawings',
  'designSystem',
] as const;

export type LabFilter = (typeof LAB_FILTERS)[number];
export type LabView = 'gallery' | 'list';

export type LabItemId =
  | 'izkito'
  | 'vlogs'
  | 'music'
  | 'drawings'
  | 'designSystem';

export type LabType = 'hardware' | 'video' | 'music' | 'drawing' | 'system';

export type LabLinkId = 'youtube' | 'spotify';

export const SPOTIFY_ISKI =
  'https://open.spotify.com/artist/1TLNdNsxQmjBxwRsIZECVG';
export const YOUTUBE_ISKI = 'https://www.youtube.com/@izkymusica';
export const YOUTUBE_VLOGS = 'https://www.youtube.com/@soyelizky';

export type LabItem = {
  id: LabItemId;
  filter: Exclude<LabFilter, 'all'>;
  type: LabType;
  year: number;
  href?: string;
  external?: boolean;
  primaryDest?: LabLinkId;
  links: ReadonlyArray<{ id: LabLinkId; href: string | null }>;
};

export const LAB_ITEMS: readonly LabItem[] = [
  {
    id: 'izkito',
    filter: 'izkito',
    type: 'hardware',
    year: 2026,
    href: '/lab/izkito',
    links: [],
  },
  {
    id: 'vlogs',
    filter: 'vlogs',
    type: 'video',
    year: 2026,
    href: YOUTUBE_VLOGS,
    external: true,
    primaryDest: 'youtube',
    links: [],
  },
  {
    id: 'music',
    filter: 'music',
    type: 'music',
    year: 2026,
    href: SPOTIFY_ISKI,
    external: true,
    primaryDest: 'spotify',
    links: [{ id: 'youtube', href: YOUTUBE_ISKI }],
  },
  {
    id: 'drawings',
    filter: 'drawings',
    type: 'drawing',
    year: 2026,
    href: '/lab/drawings',
    links: [],
  },
  {
    id: 'designSystem',
    filter: 'designSystem',
    type: 'system',
    year: 2026,
    href: '/lab/design-system',
    links: [],
  },
];

export const LAB_TEASER_IDS: readonly LabItemId[] = [
  'izkito',
  'vlogs',
  'designSystem',
];

export const LAB_GALLERY = {
  izkito: {
    className: 'col-span-4 lg:col-start-1 lg:col-span-6',
    note: 'col 1–6 · 4:5 · hardware',
    aspect: '4 / 5',
    media: 'image' as const,
    src: '/images/lab/izkito.png',
    letter: '::first-letter { color: #00D4FF }',
  },
  vlogs: {
    className: 'col-span-4 lg:col-start-8 lg:col-span-5 lg:mt-[72px]',
    note: 'empty col 7 · col 8–12 · 16:10 · youtube',
    aspect: '16 / 10',
    media: 'play' as const,
  },
  music: {
    className: 'col-span-4 lg:col-start-1 lg:col-span-4',
    note: 'col 1–4 · 1:1 · music',
    aspect: '1 / 1',
    media: 'wave' as const,
  },
  drawings: {
    className: 'col-span-4 lg:col-start-6 lg:col-span-5 lg:mt-[56px]',
    note: 'empty col 5 · col 6–10 · 4:3 · sketchbook',
    aspect: '4 / 3',
    media: 'pencil' as const,
  },
  designSystem: {
    className: 'col-span-4 lg:col-start-2 lg:col-span-7 lg:mt-[40px]',
    note: 'col 2–8 · 4:3 · system',
    aspect: '4 / 3',
    media: 'default' as const,
  },
} as const;

export function isLabView(value: string | null | undefined): value is LabView {
  return value === 'gallery' || value === 'list';
}

export function readLabView(): LabView {
  if (typeof window === 'undefined') return 'gallery';
  try {
    const value = window.localStorage.getItem(LAB_VIEW_KEY);
    return isLabView(value) ? value : 'gallery';
  } catch {
    return 'gallery';
  }
}

const LAB_VIEW_EVENT = 'izky-lab-view';

export function writeLabView(view: LabView) {
  try {
    window.localStorage.setItem(LAB_VIEW_KEY, view);
  } catch {
    // ponytail: private-mode / blocked storage; view still applies for this session
  }
  document.documentElement.dataset.labView = view;
  window.dispatchEvent(new Event(LAB_VIEW_EVENT));
}

export function subscribeLabView(onStoreChange: () => void) {
  window.addEventListener(LAB_VIEW_EVENT, onStoreChange);
  window.addEventListener('storage', onStoreChange);
  return () => {
    window.removeEventListener(LAB_VIEW_EVENT, onStoreChange);
    window.removeEventListener('storage', onStoreChange);
  };
}
