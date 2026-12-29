import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { designTokens } from '../src/lib/design-tokens.ts';
import { CV_PDF_HREF, NAV_ITEMS } from '../src/lib/nav.ts';
import { SITE_EMAIL, SITE_ORIGIN, SOCIAL_LINKS } from '../src/lib/site.ts';
import {
  LAB_GALLERY,
  LAB_ITEMS,
  SPOTIFY_ISKI,
  YOUTUBE_ISKI,
  YOUTUBE_VLOGS,
} from '../src/lib/lab.ts';
import {
  DRAWINGS,
  FIXTURE_COUNT,
  allowDrawingsFixture,
  drawingSpan,
  ratioLabel,
  validateDrawingList,
} from '../src/lib/drawings.ts';
import {
  IZKITO_HARDWARE,
  IZKITO_HREF,
  IZKITO_IMAGES,
  IZKITO_YEAR,
} from '../src/lib/izkito.ts';
import { getWork, WORK, WORK_SLUGS } from '../src/lib/work.ts';
import { imageStagger, isBelowFirstScreen } from '../src/lib/scroll-reveal.ts';
import {
  buildCsp,
  CANONICAL_HOST,
  LOCALE_COOKIE_MAX_AGE,
  PRODUCTION_ALIAS_HOSTS,
  UMAMI_GATEWAY_ORIGIN,
  UMAMI_SCRIPT_ORIGIN,
} from '../src/lib/csp.ts';

assert.equal(designTokens.colors.dark.bg, '#1C1C1C');
assert.equal(designTokens.colors.dark.surface, '#232323');
assert.equal(designTokens.colors.dark.fg, '#EDEDED');
assert.equal(designTokens.colors.dark.muted, '#9B9B9B');
assert.equal(designTokens.colors.dark.line, '#2E2E2E');
assert.equal(designTokens.colors.dark.dash, '#333333');
assert.equal(designTokens.colors.dark.tech, '#525252');
assert.equal(designTokens.colors.light.bg, '#FAFAFA');
assert.equal(designTokens.colors.light.surface, '#F2F2F2');
assert.equal(designTokens.colors.light.fg, '#171717');
assert.equal(designTokens.safeMargin.desktop, '180px');
assert.equal(designTokens.safeMargin.mobile, '20px');
assert.equal(designTokens.grid.desktop.columns, 12);
assert.equal(designTokens.grid.desktop.container, '1080px');
assert.equal(designTokens.grid.mobile.columns, 4);
assert.equal(designTokens.grid.mobile.gutter, '14px');
assert.equal(designTokens.typography.logo.fontSize, '18px');
assert.equal(designTokens.typography.logo.fontWeight, 600);
assert.equal(designTokens.typography.hero.fontSize, '68px');
assert.equal(designTokens.typography.hero.mobile.fontSize, '44px');
assert.equal(designTokens.backgrounds.annotationColor, '#525252');
assert.equal(designTokens.backgrounds.readableMeta, '#9B9B9B');
assert.equal(designTokens.brand.kinecta, '#70CBFF');
assert.equal(designTokens.brand.calculizky, '#A78BFA');
assert.equal(designTokens.brand.bitacorizky, '#F97316');
assert.equal(designTokens.brand.izkito, '#00D4FF');
assert.equal(designTokens.brand.fulbito, '#56A964');
assert.equal(designTokens.brand.dividizky, '#22C55E');
assert.equal(CV_PDF_HREF, '/nicolas-gonzalez-resume.pdf');
assert.deepEqual(
  NAV_ITEMS.map((item) => item.key),
  ['work', 'lab', 'contact'],
);
assert.equal(NAV_ITEMS.find((item) => item.key === 'work')?.href, '/work');
assert.equal(NAV_ITEMS.find((item) => item.key === 'lab')?.href, '/lab');
assert.equal(NAV_ITEMS.find((item) => item.key === 'contact')?.href, '/#contact');
assert.equal(
  NAV_ITEMS.some((item) => 'download' in item && item.download),
  false,
);
assert.equal(SITE_EMAIL, 'nigd22@gmail.com');
assert.equal(SITE_ORIGIN, 'https://www.izky.dev');
assert.equal(SOCIAL_LINKS.github, 'https://github.com/elizky');
assert.equal(
  SOCIAL_LINKS.linkedin,
  'https://www.linkedin.com/in/nicogonzalez22/',
);
assert.deepEqual([...WORK_SLUGS], [
  'kinecta',
  'calculizky',
  'bitacorizky',
  'dividizky',
  'fondo-agencia',
  'fulbito',
]);
assert.equal(WORK.length, 6);
const kinecta = getWork('kinecta');
assert.ok(kinecta);
assert.equal(kinecta.accent, designTokens.brand.kinecta);
assert.equal(kinecta.liveUrl, undefined);
assert.equal(
  kinecta.stack,
  'Next.js 16 · React 19 · TypeScript · Tailwind CSS · Radix UI · Prisma · PostgreSQL (Neon) · NextAuth',
);
const bitacorizky = getWork('bitacorizky');
assert.ok(bitacorizky);
assert.equal(bitacorizky.accent, designTokens.brand.bitacorizky);
assert.ok(bitacorizky.stack.includes('Auth.js'));
assert.ok(bitacorizky.stack.includes('Prisma'));
assert.ok(bitacorizky.stack.includes('PostgreSQL (Neon)'));
const fulbito = getWork('fulbito');
assert.ok(fulbito);
assert.equal(fulbito.liveUrl, undefined);
assert.equal(fulbito.accent, designTokens.brand.fulbito);
assert.equal(fulbito.image?.src, '/images/work/fulbito.png');
assert.equal(kinecta.hero?.src, '/images/work/kinecta-hero.png');
assert.equal(kinecta.image?.src, '/images/work/kinecta.png');
assert.equal(
  getWork('calculizky')?.image?.mobileSrc,
  '/images/work/mobile/calculizky.png',
);
const fondo = getWork('fondo-agencia');
assert.ok(fondo);
assert.equal(fondo.accent, undefined);
assert.equal(LAB_ITEMS.length, 5);
assert.deepEqual(
  LAB_ITEMS.map((item) => item.id),
  ['izkito', 'vlogs', 'music', 'drawings', 'designSystem'],
);
assert.equal(LAB_ITEMS[0].id, 'izkito');
assert.equal(LAB_ITEMS[0].href, IZKITO_HREF);
assert.equal(LAB_ITEMS[0].href, '/lab/izkito');
assert.equal(LAB_ITEMS[1].href, YOUTUBE_VLOGS);
assert.equal(LAB_ITEMS[2].href, SPOTIFY_ISKI);
assert.equal(LAB_ITEMS[2].links[0]?.href, YOUTUBE_ISKI);
assert.equal(LAB_ITEMS[3].href, '/lab/drawings');
assert.equal(LAB_ITEMS[4].href, '/lab/design-system');
assert.equal(SPOTIFY_ISKI.includes('?'), false);
assert.equal(YOUTUBE_ISKI, 'https://www.youtube.com/@izkymusica');
assert.equal(YOUTUBE_VLOGS, 'https://www.youtube.com/@soyelizky');
assert.equal(DRAWINGS.length, 0);
assert.equal(FIXTURE_COUNT, 11);
validateDrawingList(DRAWINGS);
assert.deepEqual(drawingSpan(900, 1200), { lg: 3, sm: 2 });
assert.deepEqual(drawingSpan(1000, 1000), { lg: 3, sm: 2 });
assert.deepEqual(drawingSpan(1600, 900), { lg: 6, sm: 4 });
assert.deepEqual(drawingSpan(1200, 900), { lg: 6, sm: 4 });
assert.equal(ratioLabel(1600, 900), '16:9');
assert.equal(ratioLabel(900, 1200), '3:4');
assert.equal(LAB_GALLERY.izkito.className.includes('col-span-6'), true);
assert.equal(LAB_GALLERY.vlogs.className.includes('col-start-8'), true);
assert.equal(LAB_GALLERY.music.className.includes('col-span-4'), true);
assert.equal(LAB_GALLERY.drawings.className.includes('col-start-6'), true);
assert.equal(LAB_GALLERY.designSystem.className.includes('col-start-2'), true);

const css = readFileSync(new URL('../src/app/globals.css', import.meta.url), 'utf8');
assert.match(
  css,
  /@media \(min-width: 1024px\) \{[\s\S]*?\.grid-guides-inner--desktop/,
);
assert.match(
  css,
  /@media \(min-width: 1024px\) \{[\s\S]*?\.column-ruler-inner--desktop/,
);

const srcFiles = [
  '../src/lib/work.ts',
  '../src/lib/lab.ts',
  '../src/app/work/page.tsx',
  '../src/app/sitemap.ts',
  '../src/app/robots.ts',
  '../src/app/page.tsx',
  '../src/components/home/ContactBlock.tsx',
  '../src/components/home/Hero.tsx',
  '../src/components/work/CaseStudy.tsx',
  '../src/components/lab/IzkitoCase.tsx',
  '../src/app/lab/izkito/page.tsx',
  '../src/lib/izkito.ts',
  '../src/lib/nav.ts',
];
const srcBlob = srcFiles
  .map((file) => readFileSync(new URL(file, import.meta.url), 'utf8'))
  .join('\n');
assert.equal(srcBlob.toLowerCase().includes('supabase'), false);
assert.equal(srcBlob.toLowerCase().includes('tongapp'), false);
assert.equal(srcBlob.toLowerCase().includes('kinecta.izky'), false);
assert.equal(srcBlob.includes('mailto:${SITE_EMAIL}'), true);
assert.equal(
  (srcBlob.match(/mailto:\$\{SITE_EMAIL\}/g) || []).length >= 1,
  true,
);

const en = JSON.parse(
  readFileSync(new URL('../messages/en.json', import.meta.url), 'utf8'),
) as {
  lab: {
    izkito: { detail: string };
    lead: string;
    viewHint: string;
    vlogs: { name: string };
    music: { name: string };
    drawings: { name: string };
    hit: { music: string; vlogs: string };
  };
  drawings: { emptyTitle: string };
  contact: { lead: string; downloadCv: string };
  hero: {
    copyEmail: string;
    copyHint: string;
    lead: string;
    bookCall: string;
    nowLabel: string;
    downloadCvPdf: string;
  };
  notFound: { link: string };
  selectedWork: { allWork: string };
  work: { viewCase: string };
  cases: {
    kinecta: { subtitle: string };
    izkito: {
      role: string;
      subtitle: string;
      context: string | string[];
      coverCaption: string;
      processV1Caption: string;
      processV2Caption: string;
      built: string[];
    };
  };
  meta: {
    izkitoTitle: string;
    homeDescription: string;
    labDescription: string;
    designSystemDescription: string;
    drawingsTitle: string;
    drawingsDescription: string;
    izkitoDescription: string;
    workIndexDescription: string;
    cases: Record<string, string>;
  };
  nav: { skipToContent: string };
  footer: { navLabel: string };
};
const es = JSON.parse(
  readFileSync(new URL('../messages/es.json', import.meta.url), 'utf8'),
) as {
  lab: {
    izkito: { detail: string };
    lead: string;
    viewHint: string;
    vlogs: { name: string };
    music: { name: string };
    drawings: { name: string };
    hit: { music: string; vlogs: string };
  };
  drawings: { emptyTitle: string };
  contact: { lead: string; downloadCv: string };
  hero: {
    copyEmail: string;
    copyHint: string;
    lead: string;
    bookCall: string;
    nowLabel: string;
    downloadCvPdf: string;
  };
  notFound: { link: string };
  selectedWork: { allWork: string };
  work: { viewCase: string };
  cases: {
    kinecta: { subtitle: string };
    izkito: {
      role: string;
      subtitle: string;
      context: string | string[];
      coverCaption: string;
      processV1Caption: string;
      processV2Caption: string;
      built: string[];
    };
  };
  meta: {
    izkitoTitle: string;
    homeDescription: string;
    labDescription: string;
    designSystemDescription: string;
    drawingsTitle: string;
    drawingsDescription: string;
    izkitoDescription: string;
    workIndexDescription: string;
    cases: Record<string, string>;
  };
  nav: { skipToContent: string };
  footer: { navLabel: string };
};
assert.equal(en.lab.izkito.detail, 'Waveshare ESP32-S3 touch LCD');
assert.equal(es.lab.izkito.detail, 'Waveshare ESP32-S3 touch LCD');
assert.equal(en.lab.viewHint, 'onClick → change view');
assert.equal(es.lab.viewHint, 'onClick → change view');
assert.equal(
  en.lab.lead,
  'Hardware experiments, vlogs, music as Izky, and Fantasmita sketches — outside client work.',
);
assert.equal(
  es.lab.lead,
  'Acá junto lo que hago por mi cuenta: experimentos con hardware, vlogs, música como Izky y bocetos del Fantasmita.',
);
assert.equal(
  en.contact.lead,
  "Book a call or email me. I'm also on LinkedIn and GitHub.",
);
assert.equal(
  es.contact.lead,
  'Agendá una llamada o escribime por mail. También estoy en LinkedIn y GitHub.',
);
assert.equal(en.hero.copyEmail, 'Copy email');
assert.equal(es.hero.copyEmail, 'Copiar mail');
assert.equal(
  en.hero.lead,
  'Frontend engineer crafting minimal web products and playful side experiments.',
);
assert.equal(
  es.hero.lead,
  'Soy desarrollador frontend. Diseño y construyo productos web',
);
assert.equal(es.hero.bookCall, 'Agendar llamada');
assert.equal(en.hero.nowLabel, 'NOW');
assert.equal(en.hero.fantasmitaTitle, 'Izky');
assert.equal(en.hero.fantasmitaNote, 'v1: avatar · v2: fantasmita goes live');
const heroSrc = readFileSync(
  new URL('../src/components/home/Hero.tsx', import.meta.url),
  'utf8',
);
assert.equal(heroSrc.includes('col 9–12 · +56'), true);
assert.equal(heroSrc.includes('lg:mt-14'), true);
assert.equal(heroSrc.includes('sr-only'), true);
assert.equal(heroSrc.includes('mailto:'), false);
assert.equal(heroSrc.includes('fantasmita-thumb'), true);

const messagesBlob = `${JSON.stringify(en)}\n${JSON.stringify(es)}`;
assert.equal(messagesBlob.toLowerCase().includes('oled'), false);
assert.equal(messagesBlob.toLowerCase().includes('supabase'), false);
assert.equal(srcBlob.toLowerCase().includes('oled'), false);
assert.equal(srcBlob.includes('17420'), false);
assert.equal(srcBlob.includes('127.0.0.1'), false);
assert.equal(messagesBlob.includes('17420'), false);
assert.equal(messagesBlob.includes('127.0.0.1'), false);
assert.equal(JSON.stringify(LAB_ITEMS).toLowerCase().includes('oled'), false);
assert.equal(JSON.stringify(WORK).toLowerCase().includes('firebase'), false);
assert.equal(srcBlob.toLowerCase().includes('firebase'), false);
assert.equal(
  messagesBlob
    .toLowerCase()
    .replaceAll('no firebase', '')
    .replaceAll('sin firebase', '')
    .includes('firebase'),
  false,
);

const sitemap = readFileSync(new URL('../src/app/sitemap.ts', import.meta.url), 'utf8');
assert.equal(sitemap.includes('/blog'), false);
assert.equal(sitemap.includes('/about'), false);
assert.equal(sitemap.includes('${SITE_ORIGIN}/work'), true);
assert.equal(sitemap.includes('/work/${project.slug}'), true);

const nextConfig = readFileSync(
  new URL('../next.config.mjs', import.meta.url),
  'utf8',
);
assert.equal(nextConfig.includes("source: '/about'"), true);
assert.equal(nextConfig.includes("destination: '/'"), true);
assert.equal(nextConfig.includes("source: '/blog'"), true);
assert.equal(nextConfig.includes("source: '/blog/me'"), true);
assert.equal(nextConfig.includes("source: '/opengraph-image'"), true);
assert.equal(nextConfig.includes("destination: '/opengraph-image/en'"), true);
assert.equal(nextConfig.includes("source: '/work'"), false);
assert.equal(nextConfig.includes("destination: '/work'"), true);
assert.equal(nextConfig.includes("destination: '/#work'"), false);

const notFound = readFileSync(
  new URL('../src/app/not-found.tsx', import.meta.url),
  'utf8',
);
assert.equal(notFound.includes('index: false'), true);
assert.equal(notFound.includes('follow: false'), true);
assert.equal(notFound.includes("href=\"/\""), true);
assert.equal(notFound.includes('href="/work"'), true);
assert.equal(notFound.includes("canonical: null"), true);

const seo = readFileSync(new URL('../src/lib/seo.ts', import.meta.url), 'utf8');
assert.equal(seo.includes('openGraph.images') || seo.includes('images: [ogImage]'), true);
assert.equal(seo.includes("images: [ogImage.url]"), true);
assert.equal(seo.includes('PERSON_ID'), true);
assert.equal(seo.includes('PERSON_IMAGE'), true);
assert.equal(seo.includes('SOCIAL_LINKS.linkedin'), true);
assert.equal(seo.includes('BreadcrumbList'), true);
assert.equal(seo.includes('SoftwareApplication'), true);

const header = readFileSync(
  new URL('../src/components/SiteHeader.tsx', import.meta.url),
  'utf8',
);
assert.equal(header.includes('data-menu-close'), true);
assert.equal(header.includes("text-[#8A8A8A]"), true);
assert.equal(header.includes('position: sticky · top: 0'), true);
assert.equal(header.includes('height: 100dvh'), true);
const footer = readFileSync(
  new URL('../src/components/Footer.tsx', import.meta.url),
  'utf8',
);
assert.equal(footer.includes("tFooter('navLabel')"), true);

const bpNote = readFileSync(
  new URL('../src/components/BlueprintNote.tsx', import.meta.url),
  'utf8',
);
assert.equal(bpNote.includes("aria-hidden=\"true\""), true);
assert.equal(bpNote.includes('inert'), true);
assert.equal(bpNote.includes('bp-note'), true);
assert.equal(bpNote.includes("split(' · ')"), true);

const mediaSlot = readFileSync(
  new URL('../src/components/work/MediaSlot.tsx', import.meta.url),
  'utf8',
);
assert.equal(mediaSlot.includes('<picture'), true);
assert.equal(mediaSlot.includes('(max-width: 639px)'), true);
assert.equal(mediaSlot.includes("display: 'block'"), true);
assert.equal(mediaSlot.includes("marginTop: '8px'"), true);
assert.equal(mediaSlot.includes("sizes = '(min-width: 1024px) 50vw, 100vw'"), true);
assert.equal(mediaSlot.includes('sizes={sizes}'), true);

const selectedWork = readFileSync(
  new URL('../src/components/home/SelectedWork.tsx', import.meta.url),
  'utf8',
);
assert.equal(selectedWork.includes("target=\"work-kinecta\" column={9}"), true);
assert.equal(selectedWork.includes('empty · 9'), false);
assert.equal(selectedWork.includes('::first-letter { color:'), true);
assert.equal(selectedWork.includes('#EDEDED'), true);
assert.equal(selectedWork.includes("variant === 'index'"), true);
assert.equal(selectedWork.includes('bitacorizky-screenshot.png'), true);
assert.equal(selectedWork.includes('mobileSrc'), true);
assert.equal(
  selectedWork.includes(
    '(min-width: 1440px) 712px, (min-width: 1024px) 66vw, 100vw',
  ),
  true,
);

const caseStudy = readFileSync(
  new URL('../src/components/work/CaseStudy.tsx', import.meta.url),
  'utf8',
);
assert.equal(caseStudy.includes('01 · CONTEXT'), true);
assert.equal(caseStudy.includes('col 9–12 · label left · value right'), true);
assert.equal(caseStudy.includes('aspect: 16/9'), true);
assert.equal(caseStudy.includes('+80'), true);
assert.equal(caseStudy.includes('justify-end · text-align: right'), true);
assert.equal(caseStudy.includes('col 1–4 · aspect: 16/9'), true);
assert.equal(caseStudy.includes('hidden lg:block'), true);
assert.equal(caseStudy.includes('kinecta.izky'), false);
assert.equal(caseStudy.includes('project.hero?.src'), true);
assert.equal(
  caseStudy.includes('(min-width: 1440px) 1080px, 100vw'),
  true,
);
assert.equal(caseStudy.includes('kinecta-patient-mobile.png'), true);

const labExplorer = readFileSync(
  new URL('../src/components/lab/LabExplorer.tsx', import.meta.url),
  'utf8',
);
assert.equal(labExplorer.includes('::first-letter'), true);
assert.equal(labExplorer.includes('display: flex · justify-between'), true);
assert.equal(labExplorer.includes('border-bottom: 1px solid #2E2E2E'), true);
assert.equal(labExplorer.includes('cols 1 / 2–9 / 10–11 / 12'), true);
assert.equal(
  labExplorer.includes(
    'display: block · inner: flex · flex-direction: row · gap: 16px',
  ),
  true,
);
assert.equal(labExplorer.includes('data-view="gallery"'), true);
assert.equal(labExplorer.includes('data-view="list"'), true);
assert.equal(labExplorer.includes("ready && 'is-ready'"), true);
assert.equal(labExplorer.includes('setReady(true)'), true);
assert.equal(
  labExplorer.includes("aria-pressed={ready ? view === 'gallery' : undefined}"),
  true,
);
assert.equal(
  labExplorer.includes("aria-pressed={ready ? view === 'list' : undefined}"),
  true,
);
assert.match(
  css,
  /html:not\(\[data-lab-view='list'\]\) \.lab-toggle\[data-view='gallery'\]/,
);
assert.match(
  css,
  /html\[data-lab-view='list'\] \.lab-toggle\[data-view='list'\]/,
);
assert.equal(css.includes(".lab-toggle[aria-pressed='true']"), false);
assert.match(css, /\.lab-view-switch\.is-ready \.lab-toggle \{[\s\S]*transition:/);

assert.match(css, /\.bp-note \{[\s\S]*font-size: 10px/);
assert.match(css, /\.bp-note \{[\s\S]*pointer-events: none/);
assert.match(css, /\.bp-note \{[\s\S]*user-select: none/);
assert.match(css, /\.ed-btn:hover[\s\S]*background: #ffffff/);
assert.match(css, /button:not\(:disabled\),\s*a\[href\]/);
assert.match(css, /\.bp-safe-180/);
assert.match(css, /\.brand-letter::first-letter/);
assert.match(css, /cursor: pointer/);
assert.match(css, /outline: 1px solid #ededed/);
assert.equal(es.contact.downloadCv, 'Descargar CV (EN)');
assert.equal(selectedWork.includes('bp-safe-180'), true);
assert.equal(header.includes('pendingHash'), true);
assert.equal(labExplorer.includes('display: flex · gap: 8px 20px'), true);
assert.equal(css.includes('a.cta-dash:active'), true);
assert.equal(css.includes('border: 1px solid var(--line)'), true);
assert.equal(css.includes('.lab-thumb:hover'), false);
assert.equal(css.includes('a.lab-card:hover .lab-thumb'), true);
assert.equal(css.includes('a.lab-row:hover .lab-thumb'), true);
assert.equal(css.includes('.lab-stretched::after'), true);
assert.match(css, /\.media-slot--matte \{[\s\S]*background: #232323/);
assert.equal(css.includes('width: calc(100% - 24px)'), true);
assert.equal(css.includes('height: calc(100% - 24px)'), true);
assert.equal(/\.lab-thumb \{[^}]*box-shadow/.test(css), false);
assert.equal(existsSync(new URL('../public/images/work/kinecta.png', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/images/work/kinecta-hero.png', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/images/work/kinecta-patient-mobile.png', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/images/work/kinecta-plan-builder.png', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/images/work/calculizky.png', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/images/work/mobile/calculizky.png', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/images/work/bitacorizky.png', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/images/work/fulbito.png', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/images/lab/izkito.png', import.meta.url)), true);
assert.equal(en.work.viewCase, 'View case study');
assert.equal(es.work.viewCase, 'Ver el proyecto');
assert.equal(en.hero.downloadCvPdf, 'Download CV (PDF)');
assert.equal(es.hero.downloadCvPdf, 'Descargar CV (EN)');
assert.equal(en.cases.kinecta.subtitle.includes('physiotherapists'), true);
assert.equal(en.lab.vlogs.name, 'Vlogs @soyelizky');
assert.equal(en.lab.music.name, 'Music as Izky');
assert.equal(en.lab.drawings.name, 'Fantasmita drawings');
assert.equal(srcBlob.includes('NicolasGonzalez-es.pdf'), false);
assert.equal(messagesBlob.includes('NicolasGonzalez-es.pdf'), false);

const ds = readFileSync(
  new URL('../src/components/lab/DesignSystem.tsx', import.meta.url),
  'utf8',
);
assert.equal(ds.includes('colorLight'), false);
assert.equal(ds.includes("colors.dark"), true);

assert.equal(en.hero.copyHint, ':click → clipboard · “Copied”');
assert.equal(es.hero.copyHint, ':click → clipboard · “Copiado”');
assert.equal(en.notFound.link, 'Back to home');
assert.equal(es.notFound.link, 'Volver al inicio');
assert.equal(en.selectedWork.allWork, 'All work →');
assert.equal(es.selectedWork.allWork, 'Ver todos →');
assert.equal(sitemap.includes("origin/work'"), false);
assert.equal(sitemap.includes('${origin}/work`'), false);
assert.equal(sitemap.includes('/work/${project.slug}'), true);
assert.equal(sitemap.includes('/lab/design-system'), true);
assert.equal(sitemap.includes('/lab/drawings'), true);
assert.equal(sitemap.includes('/lab/izkito'), true);
assert.equal(sitemap.includes('${SITE_ORIGIN}/lab/izkito'), true);
assert.equal(sitemap.includes('lastModified'), false);

const pkg = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
) as {
  version: string;
  engines?: { node?: string };
  dependencies?: Record<string, string>;
};
assert.equal(pkg.version, '0.9.1');
assert.equal(pkg.engines?.node, '22.x');
assert.equal(pkg.dependencies?.['@calcom/embed-react'], undefined);

const cspProd = buildCsp('testnonce', { isDev: false });
assert.equal(cspProd.includes("'unsafe-eval'"), false);
assert.equal(cspProd.includes("'nonce-testnonce'"), true);
assert.equal(cspProd.includes("'strict-dynamic'"), true);
assert.equal(cspProd.includes("object-src 'none'"), true);
assert.equal(cspProd.includes("base-uri 'self'"), true);
assert.equal(cspProd.includes("form-action 'self'"), true);
assert.equal(cspProd.includes("frame-ancestors 'none'"), true);
assert.equal(cspProd.includes("style-src-attr 'unsafe-inline'"), true);
assert.equal(cspProd.includes("style-src 'self' 'nonce-testnonce'"), true);
assert.equal(cspProd.includes("style-src 'self' 'unsafe-inline'"), false);
assert.equal(cspProd.includes(UMAMI_SCRIPT_ORIGIN), true);
assert.equal(cspProd.includes(UMAMI_GATEWAY_ORIGIN), true);
const cspDev = buildCsp('testnonce', { isDev: true });
assert.equal(cspDev.includes("'unsafe-eval'"), true);
assert.equal(cspDev.includes("style-src 'self' 'unsafe-inline'"), true);
assert.equal(cspDev.includes("style-src 'self' 'nonce-testnonce'"), false);
assert.equal(CANONICAL_HOST, 'www.izky.dev');
assert.equal(PRODUCTION_ALIAS_HOSTS.has('portfolio-psi-six-78.vercel.app'), true);
assert.equal(LOCALE_COOKIE_MAX_AGE, 60 * 60 * 24 * 365);

assert.equal(nextConfig.includes('poweredByHeader: false'), true);
assert.equal(nextConfig.includes('X-Content-Type-Options'), true);
assert.equal(nextConfig.includes('X-Frame-Options'), true);

const serviceSrc = readFileSync(new URL('../src/lib/service.ts', import.meta.url), 'utf8');
assert.equal(serviceSrc.includes("sameSite: 'lax'"), true);
assert.equal(serviceSrc.includes('secure:'), true);
assert.equal(serviceSrc.includes('if (!isLocale(locale)) return;'), true);

assert.equal(existsSync(new URL('../public/.well-known/security.txt', import.meta.url)), true);
assert.equal(existsSync(new URL('../SECURITY.md', import.meta.url)), true);
assert.equal(existsSync(new URL('../.github/workflows/ci.yml', import.meta.url)), true);
assert.equal(existsSync(new URL('../.github/dependabot.yml', import.meta.url)), true);

const gitignore = readFileSync(new URL('../.gitignore', import.meta.url), 'utf8');
assert.equal(gitignore.includes('.env*'), true);
assert.equal(gitignore.includes('!.env.example'), true);

const securityTxt = readFileSync(
  new URL('../public/.well-known/security.txt', import.meta.url),
  'utf8',
);
assert.equal(securityTxt.includes('mailto:nigd22@gmail.com'), true);
assert.equal(securityTxt.includes('Expires:'), true);

const ciYml = readFileSync(new URL('../.github/workflows/ci.yml', import.meta.url), 'utf8');
assert.equal(ciYml.includes('permissions:'), true);
assert.equal(ciYml.includes('contents: read'), true);
assert.equal(ciYml.includes('persist-credentials: false'), true);
assert.equal(ciYml.includes('npm audit --audit-level=high'), true);
assert.equal(/uses: actions\/checkout@[0-9a-f]{40}/.test(ciYml), true);
assert.equal(/uses: actions\/setup-node@[0-9a-f]{40}/.test(ciYml), true);

assert.equal(en.drawings.emptyTitle, 'No drawings yet');
assert.equal(es.drawings.emptyTitle, 'Todavía no hay dibujos');
assert.equal(en.lab.hit.music, 'Music as Izky — Spotify');
assert.equal(es.lab.hit.music, 'Escuchar a Izky en Spotify');
assert.equal(
  allowDrawingsFixture({ VERCEL_ENV: 'production', ALLOW_DRAWINGS_FIXTURE: '1' }),
  false,
);
assert.equal(allowDrawingsFixture({ VERCEL_ENV: 'preview', NODE_ENV: 'production' }), true);
assert.equal(allowDrawingsFixture({ NODE_ENV: 'production' }), false);
assert.equal(allowDrawingsFixture({ NODE_ENV: 'development' }), true);
assert.equal(
  allowDrawingsFixture({ NODE_ENV: 'production', ALLOW_DRAWINGS_FIXTURE: '1' }),
  true,
);
assert.equal(
  labExplorer.includes('primary: <a> on title + ::after · { position: absolute'),
  true,
);
const drawingsUi = readFileSync(
  new URL('../src/components/lab/Drawings.tsx', import.meta.url),
  'utf8',
);
const loadingUi = readFileSync(
  new URL('../src/app/lab/drawings/loading.tsx', import.meta.url),
  'utf8',
);
const galleryUi = readFileSync(
  new URL('../src/components/lab/DrawingsGallery.tsx', import.meta.url),
  'utf8',
);
assert.equal(drawingsUi.includes('block md:hidden'), true);
assert.equal(drawingsUi.includes('hidden md:block lg:hidden'), true);
assert.equal(drawingsUi.includes('hidden lg:block'), true);
assert.equal(drawingsUi.includes('lg:flex-row lg:flex-wrap'), true);
assert.equal(drawingsUi.includes('hidden lg:inline-block'), true);
assert.equal(drawingsUi.includes('lg:hidden'), true);
assert.equal(drawingsUi.includes('≤ 1.1 → 3 / 2 · &gt; 1.1 → 6 / 4'), true);
assert.equal(loadingUi.includes('DrawingsFallback'), true);
assert.equal(loadingUi.includes('DrawingsLoadingBody'), true);
assert.equal(loadingUi.includes('mt-16'), false);
assert.equal(galleryUi.includes('onImg'), true);
assert.equal(galleryUi.includes('SWIPE_DEAD'), true);
assert.equal(galleryUi.includes('tabIndex={-1}'), true);
assert.equal(galleryUi.includes('overlayRef.current?.focus()'), true);

assert.equal(IZKITO_YEAR, '2026');
assert.equal(IZKITO_HARDWARE, 'Waveshare ESP32-S3-Touch-LCD-1.83');
assert.equal(IZKITO_HARDWARE.endsWith('touch LCD'), false);
assert.equal(IZKITO_HARDWARE.toLowerCase().includes('oled'), false);
assert.equal(existsSync(new URL('../public/images/lab/izkito/render-v2-pantallas.webp', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/images/lab/izkito/render-v2-editor-caras.webp', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/images/lab/izkito/render-v2-formas-caras.webp', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/images/lab/izkito/render-v2-panel-web.webp', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/images/lab/izkito/diagrama-arquitectura.webp', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/images/lab/izkito/diseno-v1-16-estados.webp', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/images/lab/izkito/diseno-v2-pantallas.webp', import.meta.url)), true);
assert.equal(IZKITO_IMAGES.cover.src, '/images/lab/izkito/render-v2-pantallas.webp');
assert.equal(IZKITO_IMAGES.cover.srcEn, '/images/lab/izkito/render-v2-pantallas-en.webp');
assert.equal(IZKITO_IMAGES.cover.width, 2240);
assert.equal(IZKITO_IMAGES.architecture.width, 3000);
assert.equal(IZKITO_IMAGES.architecture.height, 1572);
assert.equal(IZKITO_IMAGES.panel.width, 2800);
assert.equal(existsSync(new URL('../public/images/lab/izkito/render-v2-pantallas-en.webp', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/images/lab/izkito/diagrama-arquitectura-en.webp', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/images/lab/izkito/render-v2-panel-web-en.webp', import.meta.url)), true);

const izkitoCase = readFileSync(
  new URL('../src/components/lab/IzkitoCase.tsx', import.meta.url),
  'utf8',
);
assert.equal(izkitoCase.includes('01 · CONTEXT'), true);
assert.equal(izkitoCase.includes('04 · ARCHITECTURE'), true);
assert.equal(izkitoCase.includes('06 · NOTES'), true);
assert.equal(izkitoCase.includes('IN PROGRESS'), false);
assert.equal(izkitoCase.includes('media-slot--empty'), false);
assert.equal(izkitoCase.toLowerCase().includes('oled'), false);
assert.equal(izkitoCase.includes('17420'), false);
assert.equal(izkitoCase.includes('127.0.0.1'), false);
assert.equal(
  izkitoCase.includes(
    '(min-width: 1440px) 1080px, (min-width: 768px) calc(100vw - 64px), calc(100vw - 40px)',
  ),
  true,
);
assert.equal(
  izkitoCase.includes(
    '(min-width: 1440px) 528px, (min-width: 1024px) 50vw, 100vw',
  ),
  true,
);
assert.equal(
  izkitoCase.includes(
    '(min-width: 1440px) 436px, (min-width: 1024px) 39vw, 100vw',
  ),
  true,
);

assert.equal(en.meta.izkitoTitle, 'Izkito');
assert.equal(es.meta.izkitoTitle, 'Izkito');
assert.equal(en.cases.izkito.role.includes('Product'), true);
assert.equal(es.cases.izkito.role.includes('Producto'), true);
assert.equal(en.cases.izkito.processV1Caption.startsWith('Initial design'), true);
assert.equal(es.cases.izkito.processV1Caption.startsWith('Diseño inicial'), true);
assert.equal(en.cases.izkito.processV2Caption.startsWith('Initial design'), true);
assert.equal(es.cases.izkito.processV2Caption.startsWith('Diseño inicial'), true);
assert.equal(en.cases.izkito.coverCaption.toLowerCase().includes('render'), true);
assert.equal(es.cases.izkito.coverCaption.toLowerCase().includes('render'), true);
assert.equal(JSON.stringify(en.cases.izkito).toLowerCase().includes('oled'), false);
assert.equal(JSON.stringify(es.cases.izkito).toLowerCase().includes('oled'), false);
assert.equal(JSON.stringify(en.cases.izkito).includes('17420'), false);
assert.equal(JSON.stringify(es.cases.izkito).includes('127.0.0.1'), false);
assert.equal(en.cases.izkito.built.some((p: string) => p.includes('macOS Focus')), true);
assert.equal(es.cases.izkito.built.some((p: string) => p.includes('Concentración')), true);
assert.equal('progress' in en.cases.izkito, false);
assert.equal('progress' in es.cases.izkito, false);
assert.equal(mediaSlot.includes('legend'), true);
assert.equal(mediaSlot.includes('noteMobile'), true);
assert.equal(izkitoCase.includes('NOTE_MOBILE'), true);
assert.equal(izkitoCase.includes('izkitoSrc'), true);
assert.equal(izkitoCase.includes('bg: #232323'), true);
assert.equal(izkitoCase.includes('#0B0B0B'), false);
assert.equal(Array.isArray(en.cases.izkito.context), true);
assert.equal(Array.isArray(es.cases.izkito.context), true);
assert.equal(en.cases.izkito.subtitle.includes('USB-C'), true);
assert.ok(en.cases.izkito.subtitle.length < 140);
assert.ok(es.cases.izkito.subtitle.length < 160);

function assertMetaLength(label: string, value: string) {
  const n = [...value].length;
  assert.ok(n >= 120 && n <= 160, `${label} is ${n}`);
}
assertMetaLength('en.homeDescription', en.meta.homeDescription);
assertMetaLength('es.homeDescription', es.meta.homeDescription);
assertMetaLength('en.labDescription', en.meta.labDescription);
assertMetaLength('es.labDescription', es.meta.labDescription);
assertMetaLength('en.designSystemDescription', en.meta.designSystemDescription);
assertMetaLength('es.designSystemDescription', es.meta.designSystemDescription);
assertMetaLength('en.izkitoDescription', en.meta.izkitoDescription);
assertMetaLength('es.izkitoDescription', es.meta.izkitoDescription);
assertMetaLength('en.workIndexDescription', en.meta.workIndexDescription);
assertMetaLength('es.workIndexDescription', es.meta.workIndexDescription);
for (const key of Object.keys(en.meta.cases)) {
  assertMetaLength(`en.cases.${key}`, en.meta.cases[key]);
  assertMetaLength(`es.cases.${key}`, es.meta.cases[key]);
}
assert.equal(en.nav.skipToContent, 'Skip to content');
assert.equal(es.nav.skipToContent, 'Ir al contenido');
assert.equal(en.footer.navLabel, 'Footer');
assert.equal(es.footer.navLabel, 'Navegación del pie de página');
assert.equal(JSON.stringify(es).includes('que tenemos con un amigo'), false);
assert.equal(es.meta.cases.fondoAgencia.includes('que llevo con un amigo'), true);
const layout = readFileSync(
  new URL('../src/app/layout.tsx', import.meta.url),
  'utf8',
);
assert.equal(css.includes('.skip-link'), true);
assert.equal(layout.includes('SkipLink'), true);
assert.equal(layout.includes('id="main-content"'), true);
assert.equal(layout.includes('/apple-touch-icon.png'), true);
assert.equal(layout.includes('/icon-192.png'), true);
assert.equal(layout.includes('/icon-512.png'), true);
assert.equal(selectedWork.includes("titleTag={isIndex ? 'h2' : 'h3'}"), true);
assert.equal(mediaSlot.includes('fetchPriority'), true);
assert.equal(existsSync(new URL('../public/apple-touch-icon.png', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/icon-192.png', import.meta.url)), true);
assert.equal(existsSync(new URL('../public/icon-512.png', import.meta.url)), true);
assert.equal(existsSync(new URL('../src/app/llms.txt/route.ts', import.meta.url)), true);
assert.equal(existsSync(new URL('../src/app/work/opengraph-image.tsx', import.meta.url)), true);
assert.equal(existsSync(new URL('../src/app/lab/izkito/opengraph-image.tsx', import.meta.url)), true);
assert.equal(existsSync(new URL('../src/app/lab/drawings/opengraph-image.tsx', import.meta.url)), true);
const llms = readFileSync(new URL('../src/app/llms.txt/route.ts', import.meta.url), 'utf8');
assert.equal(llms.includes('/lab/drawings'), true);
assert.equal(llms.includes(en.meta.drawingsTitle), true);
assert.equal(llms.includes(es.meta.drawingsTitle), true);
const jsonLdUi = readFileSync(new URL('../src/components/JsonLd.tsx', import.meta.url), 'utf8');
assert.equal(jsonLdUi.includes('nonce={nonce}'), true);
assert.equal(jsonLdUi.includes("headers()).get('x-nonce')"), true);

assert.equal(imageStagger(0), 0);
assert.equal(imageStagger(1), 40);
assert.equal(imageStagger(2), 80);
assert.equal(imageStagger(3), 120);
assert.equal(imageStagger(4), 120);
assert.equal(isBelowFirstScreen(800, 800), true);
assert.equal(isBelowFirstScreen(799, 800), false);
assert.equal(isBelowFirstScreen(0, 800), false);
assert.equal(pkg.dependencies?.motion, undefined);
assert.equal(pkg.dependencies?.['framer-motion'], undefined);
assert.equal(pkg.dependencies?.['lucide-react'] !== undefined, true);

const copyEmail = readFileSync(
  new URL('../src/components/home/CopyEmail.tsx', import.meta.url),
  'utf8',
);
assert.equal(copyEmail.includes('Check'), true);
assert.equal(copyEmail.includes('copy-icons'), true);
assert.equal(copyEmail.includes('clearTimeout'), true);
assert.equal(copyEmail.includes('2000'), true);
assert.equal(css.includes('.copy-icons'), true);
assert.equal(css.includes('.lab-fluid'), true);
assert.equal(css.includes('translateY(6px)'), true);
assert.equal(css.includes("data-draw='pending'"), true);
assert.equal(
  /a\.lab-row:hover,\s*\.lab-row--ext:hover \{\s*background-color: #232323/.test(css),
  false,
);
assert.equal(labExplorer.includes('lab-fluid'), true);
assert.equal(labExplorer.includes('aria-hidden="true"'), true);
const listBlock = labExplorer.slice(labExplorer.indexOf('className="lab-list"'));
assert.equal(
  listBlock.indexOf('{items.map') < listBlock.indexOf('className="lab-fluid"'),
  true,
);
assert.equal(css.includes('.lab-row:first-child'), true);
const scrollRevealSrc = readFileSync(
  new URL('../src/lib/scroll-reveal.ts', import.meta.url),
  'utf8',
);
assert.equal(
  scrollRevealSrc.includes("el.closest('a, button, article.work-card')"),
  true,
);
assert.equal(mediaSlot.includes('registerReveal'), true);
assert.equal(mediaSlot.includes("'use client'"), true);
const bpDim = readFileSync(
  new URL('../src/components/BlueprintDimension.tsx', import.meta.url),
  'utf8',
);
assert.equal(bpDim.includes('registerReveal'), true);
assert.equal(bpDim.includes("kind: 'guide'"), true);
assert.equal(bpDim.includes('bp-dimension-segment--start'), true);
const drawingsGallery = readFileSync(
  new URL('../src/components/lab/DrawingsGallery.tsx', import.meta.url),
  'utf8',
);
assert.equal(drawingsGallery.includes('registerReveal'), true);
assert.equal(drawingsGallery.includes("kind: 'image'"), true);
assert.equal(drawingsGallery.includes('.lb-img'), true);

console.log('design-tokens check ok');
