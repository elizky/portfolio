'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { CAL_LINKS } from '@/lib/site';

export function BookCall({
  label,
  min15,
  min30,
}: {
  label: string;
  min15: string;
  min30: string;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onPointer = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onPointer);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        className="ed-btn gap-2"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="2"
            y="3.5"
            width="12"
            height="10.5"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.25"
          />
          <path
            d="M2 6.5h12M5.25 2v2.5M10.75 2v2.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>
        {label}
      </button>
      {open ? (
        <div
          id={menuId}
          role="menu"
          className="absolute bottom-full left-0 z-20 mb-2 min-w-40 rounded-[8px] border border-line bg-bg py-1"
        >
          <a
            role="menuitem"
            href={CAL_LINKS.min15}
            target="_blank"
            rel="noreferrer noopener"
            className="block px-3 py-2 text-[15px] font-medium text-fg transition-colors hover:bg-surface"
            onClick={() => setOpen(false)}
          >
            {min15}
          </a>
          <a
            role="menuitem"
            href={CAL_LINKS.min30}
            target="_blank"
            rel="noreferrer noopener"
            className="block px-3 py-2 text-[15px] font-medium text-fg transition-colors hover:bg-surface"
            onClick={() => setOpen(false)}
          >
            {min30}
          </a>
        </div>
      ) : null}
    </div>
  );
}
