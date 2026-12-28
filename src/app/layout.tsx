import type { Metadata } from 'next';
import { JetBrains_Mono, Schibsted_Grotesk } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';

import './globals.css';
import { cn } from '@/lib/utils';
import { SiteHeader } from '@/components/SiteHeader';
import Footer from '@/components/Footer';
import { GridGuides } from '@/components/GridGuides';
import { ColumnRuler } from '@/components/ColumnRuler';
import { JsonLd } from '@/components/JsonLd';
import { Locale } from '@/lib/config';
import { pageMetadata } from '@/lib/seo';
import { SITE_ORIGIN } from '@/lib/site';

const sans = Schibsted_Grotesk({
  weight: ['400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-sans',
});

const mono = JetBrains_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-mono',
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const t = await getTranslations({ locale, namespace: 'meta' });

  return {
    metadataBase: new URL(SITE_ORIGIN),
    ...pageMetadata({
      title: t('homeTitle'),
      description: t('homeDescription'),
      path: '/',
      locale,
    }),
    title: {
      default: t('homeTitle'),
      template: '%s — Izky',
    },
    robots: {
      index: true,
      follow: true,
    },
    icons: {
      shortcut: '/favicon.ico',
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = (await getLocale()) as Locale;

  return (
    <html lang={locale} className="dark" suppressHydrationWarning>
      <script
        defer
        src="https://cloud.umami.is/script.js"
        data-website-id="9d91314b-e6d3-4b91-b8af-83d7f07067f0"
      ></script>
      <body
        className={cn(
          'min-h-screen bg-bg font-sans text-fg antialiased',
          sans.variable,
          mono.variable,
        )}
      >
        <NextIntlClientProvider>
          <JsonLd />
          <GridGuides />
          <div className="relative z-10 flex min-h-screen flex-col">
            <SiteHeader locale={locale} />
            <ColumnRuler />
            <main className="flex-1">
              <div className="site-container">{children}</div>
            </main>
            <Footer />
          </div>
        </NextIntlClientProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
