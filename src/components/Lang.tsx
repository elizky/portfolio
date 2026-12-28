'use client';

import { startTransition } from 'react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Locale } from '@/lib/config';
import { setUserLocale } from '@/lib/service';

const Lang = ({ lang }: { lang: Locale }) => {
  function onChange(value: Locale) {
    startTransition(() => {
      setUserLocale(value);
    });
  }

  const nextLocale: Locale = lang === 'en' ? 'es' : 'en';

  return (
    <Button
      variant="ghost"
      aria-label="toggle language"
      className={cn(
        buttonVariants({ variant: 'ghost', size: 'icon' }),
        'size-12 rounded-full',
      )}
      onClick={() => onChange(nextLocale)}
    >
      {lang === 'en' ? 'EN' : 'ES'}
    </Button>
  );
};

export default Lang;
