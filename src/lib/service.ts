'use server';

import { cookies } from 'next/headers';
import { Locale, defaultLocale, locales } from './config';
import { LOCALE_COOKIE_MAX_AGE } from './csp';

const COOKIE_NAME = 'NEXT_LOCALE';

function isLocale(value: string | undefined): value is Locale {
  return value !== undefined && (locales as readonly string[]).includes(value);
}

export async function getUserLocale(): Promise<Locale> {
  const store = await cookies();
  const value = store.get(COOKIE_NAME)?.value;
  return isLocale(value) ? value : defaultLocale;
}

export async function setUserLocale(locale: string) {
  if (!isLocale(locale)) return;
  const store = await cookies();
  store.set(COOKIE_NAME, locale, {
    path: '/',
    maxAge: LOCALE_COOKIE_MAX_AGE,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
}
