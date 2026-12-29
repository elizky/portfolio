export const CV_PDF_HREF = '/nicolas-gonzalez-resume.pdf';

export const NAV_ITEMS = [
  { key: 'work', href: '/work' },
  { key: 'lab', href: '/lab' },
  { key: 'contact', href: '/#contact' },
] as const;

export type NavItemKey = (typeof NAV_ITEMS)[number]['key'];
