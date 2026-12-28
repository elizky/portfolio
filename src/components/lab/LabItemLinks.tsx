import { useTranslations } from 'next-intl';
import type { LabItem } from '@/lib/lab';

export function LabItemLinks({ item }: { item: LabItem }) {
  const t = useTranslations('lab');
  if (item.links.length === 0) return null;

  return (
    <ul className="mt-2 flex flex-wrap gap-3">
      {item.links.map((link) => (
        <li key={link.id}>
          {link.href ? (
            <a
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="nav-link"
            >
              {t(`links.${link.id}`)}
            </a>
          ) : (
            <span className="lab-link-slot">{t(`links.${link.id}`)}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
