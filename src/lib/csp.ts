export const UMAMI_SCRIPT_ORIGIN = 'https://cloud.umami.is';
export const UMAMI_GATEWAY_ORIGIN = 'https://gateway.umami.is';

export function buildCsp(nonce: string, { isDev }: { isDev: boolean }): string {
  const scriptSrc = [
    "'self'",
    `'nonce-${nonce}'`,
    "'strict-dynamic'",
    UMAMI_SCRIPT_ORIGIN,
    ...(isDev ? ["'unsafe-eval'"] : []),
  ].join(' ');

  return [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    // Dev overlay injects inline styles. A nonce on style-src disables 'unsafe-inline'.
    `style-src ${isDev ? "'self' 'unsafe-inline'" : `'self' 'nonce-${nonce}'`}`,
    "style-src-attr 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    `connect-src 'self' ${UMAMI_SCRIPT_ORIGIN} ${UMAMI_GATEWAY_ORIGIN}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    'upgrade-insecure-requests',
  ].join('; ');
}

export const PRODUCTION_ALIAS_HOSTS = new Set(['portfolio-psi-six-78.vercel.app']);
export const CANONICAL_HOST = 'www.izky.dev';
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
