import type { Metadata } from 'next';
import { JetBrains_Mono, Schibsted_Grotesk } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale } from 'next-intl/server';

import './globals.css';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/lib/theme-provider';
import { SiteHeader } from '@/components/SiteHeader';
import Footer from '@/components/Footer';
import { GridGuides } from '@/components/GridGuides';
import { ColumnRuler } from '@/components/ColumnRuler';
import { Locale } from '@/lib/config';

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

export const metadata: Metadata = {
  metadataBase: new URL('https://www.izky.dev/'),
  title: {
    default: 'Izky',
    template: 'Izky | %s',
  },
  description: 'Developer, producer, and creator.',
  keywords: [
    'Izky',
    'Nicolas Gonzalez',
    'izky dev',
    'calculizky',
    'bitacorizky',
    'dividizky',
    'isqui',
    'izki',
  ],
  openGraph: {
    title: 'Izky',
    description: 'Developer, producer, and creator.',
    url: 'https://www.izky.dev/',
    siteName: 'Izky',
    images: [
      {
        url: '/avatar.png',
        width: 800,
        height: 600,
        alt: 'Imagen de izky',
      },
    ],
    locale: 'en-US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    shortcut: '/favicon.ico',
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = (await getLocale()) as Locale;

  return (
    <html lang={locale} suppressHydrationWarning>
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
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <NextIntlClientProvider>
            <GridGuides />
            <div className="relative z-10 flex min-h-screen flex-col">
              <SiteHeader locale={locale} />
              <ColumnRuler />
              <main className="flex-1">
                <div className="site-container py-8">
                  <div className="mx-auto max-w-xl">{children}</div>
                </div>
              </main>
              <Footer />
            </div>
          </NextIntlClientProvider>
        </ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
