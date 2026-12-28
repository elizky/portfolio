'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';

import { cn } from '@/lib/utils';

import { Button, buttonVariants } from '@/components/ui/button';

const emptySubscribe = () => () => {};

export function ModeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const isLight = mounted && resolvedTheme === 'light';

  return (
    <Button
      variant="ghost"
      aria-label="toogle theme"
      className={cn(
        buttonVariants({ variant: 'ghost', size: 'icon' }),
        'size-12 rounded-full',
      )}
      onClick={() => setTheme(isLight ? 'dark' : 'light')}
    >
      {isLight ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  );
}
