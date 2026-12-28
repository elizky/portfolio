export const CV_PDF_HREF = '/NicolasGonzalez-en.pdf';

export const NAV_ITEMS = [
  { key: 'work', href: '/#work' },
  { key: 'lab', href: '/#lab' },
  { key: 'cv', href: CV_PDF_HREF, download: true },
  { key: 'contact', href: '/#contact' },
] as const;

export type NavItemKey = (typeof NAV_ITEMS)[number]['key'];
