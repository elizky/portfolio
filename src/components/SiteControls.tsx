import { getUserLocale } from '@/lib/service';
import { ModeToggle } from './ModeToggle';
import Lang from './Lang';

export async function SiteControls() {
  const locale = await getUserLocale();

  return (
    <div className="flex justify-end gap-1">
      <ModeToggle />
      <Lang lang={locale} />
    </div>
  );
}
