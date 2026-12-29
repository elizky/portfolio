/**
 * Blueprint Editorial tokens.
 * CSS variables in globals.css are the runtime source; this module is the
 * typed catalog for /lab/design-system (POR-004) annotations in --tech.
 */
export const designTokens = {
  safeMargin: {
    desktop: '180px',
    tablet: '32px',
    mobile: '20px',
  },
  grid: {
    desktop: {
      columns: 12,
      gutter: '24px',
      container: '1080px',
      columnWidth: '68px',
      canvas: '1440px',
    },
    mobile: {
      columns: 4,
      gutter: '14px',
    },
  },
  gaps: {
    nav: '28px',
    cta: '12px',
    links: '20px',
    side: '20px',
    labStack: '64px',
    sectionPaddingDesktop: '120px',
    sectionPaddingMobile: '72px',
  },
  radius: {
    sm: '8px',
    md: '12px',
    lg: '16px',
  },
  chrome: {
    headerDesktop: '88px',
    headerMobile: '72px',
    menuButton: '40px',
  },
  motion: {
    ease: 'cubic-bezier(0.23, 1, 0.32, 1)',
    duration: '200ms',
    active: '140ms',
    activeScale: 0.97,
  },
  typography: {
    hero: {
      fontSize: '68px',
      fontWeight: 500,
      lineHeight: 1,
      letterSpacing: '-0.03em',
      mobile: {
        fontSize: '44px',
        fontWeight: 500,
        lineHeight: 1,
        letterSpacing: '-0.03em',
      },
    },
    contactH2: {
      fontSize: '40px',
      fontWeight: 500,
      lineHeight: 1.2,
      letterSpacing: '-0.02em',
    },
    sectionH2: {
      fontSize: '32px',
      fontWeight: 500,
      lineHeight: 1.25,
      letterSpacing: '-0.02em',
      mobile: {
        fontSize: '28px',
        fontWeight: 500,
        lineHeight: 1.25,
        letterSpacing: '-0.02em',
      },
    },
    featuredH3: {
      fontSize: '28px',
      fontWeight: 500,
      lineHeight: 1.25,
      letterSpacing: '-0.02em',
    },
    cardH3: {
      fontSize: '22px',
      fontWeight: 500,
      lineHeight: 1.25,
      letterSpacing: '-0.02em',
    },
    lead: {
      fontSize: '20px',
      fontWeight: 400,
      lineHeight: 1.45,
      letterSpacing: '0',
    },
    body: {
      fontSize: '16px',
      fontWeight: 400,
      lineHeight: 1.6,
      letterSpacing: '0',
    },
    ui: {
      fontSize: '15px',
      fontWeight: 500,
      lineHeight: 1.27,
      letterSpacing: '0',
    },
    meta: {
      fontSize: '14px',
      fontWeight: 400,
      lineHeight: 1.35,
      letterSpacing: '0',
    },
    logo: {
      fontSize: '18px',
      fontWeight: 600,
      lineHeight: 1.22,
      letterSpacing: '-0.02em',
    },
    monoLabel: {
      fontSize: '11px',
      fontWeight: 400,
      lineHeight: 1.18,
      letterSpacing: '0.04em',
    },
    monoMicro: {
      fontSize: '10px',
      fontWeight: 400,
      lineHeight: 1.2,
      letterSpacing: '0.04em',
    },
  },
  backgrounds: {
    bg: { dark: '#1C1C1C', light: '#FAFAFA' },
    surface: { dark: '#232323', light: '#F2F2F2' },
    annotationColor: '#525252',
    readableMeta: '#9B9B9B',
  },
  /**
   * First-letter brand accents (POR-002). Fondo Agencia stays neutral.
   * Product primaries: Kinecta/tongapp #70CBFF, Calculizky #A78BFA (dark
   * luminance bump from #7C3AED), Bitacorizky #F97316, Fulbito #56A964
   * (dark luminance bump from #3D7A47), Dividizky green, Izkito cyan.
   */
  brand: {
    kinecta: '#70CBFF',
    calculizky: '#A78BFA',
    bitacorizky: '#F97316',
    gastizky: '#7C3AED',
    izkito: '#00D4FF',
    fulbito: '#56A964',
    dividizky: '#22C55E',
  },
  colors: {
    dark: {
      bg: '#1C1C1C',
      surface: '#232323',
      fg: '#EDEDED',
      muted: '#9B9B9B',
      line: '#2E2E2E',
      dash: '#333333',
      grid: 'rgba(255, 255, 255, 0.035)',
      gridEdge: 'rgba(255, 255, 255, 0.055)',
      tech: '#525252',
      ruler: '#4A4A4A',
    },
    light: {
      bg: '#FAFAFA',
      surface: '#F2F2F2',
      fg: '#171717',
      muted: '#5C5C5C',
      line: '#E5E5E5',
      dash: '#D4D4D4',
      grid: 'rgba(0, 0, 0, 0.04)',
      gridEdge: 'rgba(0, 0, 0, 0.07)',
      tech: '#737373',
      ruler: '#8A8A8A',
    },
  },
} as const;

export type DesignTokens = typeof designTokens;
