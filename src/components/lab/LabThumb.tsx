import Image from 'next/image';
import { cn } from '@/lib/utils';
import { LAB_GALLERY, type LabItem } from '@/lib/lab';

function PlayIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="12.25" stroke="#9B9B9B" strokeWidth="1.25" />
      <path d="M11.5 9.5v9l8-4.5-8-4.5Z" fill="#9B9B9B" />
    </svg>
  );
}

function WaveIcon() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M4 16h2.5l2-6 3 12 3-16 3 16 3-10 2.5 4H28"
        stroke="#9B9B9B"
        strokeWidth="1.25"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PencilIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M17.5 6.5 21.5 10.5 11 21H7v-4L17.5 6.5Z"
        stroke="#9B9B9B"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path d="M15.5 8.5 19.5 12.5" stroke="#9B9B9B" strokeWidth="1.25" />
    </svg>
  );
}

export function LabThumb({
  item,
  label,
  className,
  dimensionId,
  aspect,
  decorativeImage,
}: {
  item: LabItem;
  label: string;
  className?: string;
  dimensionId?: string;
  aspect?: string;
  decorativeImage?: boolean;
}) {
  const spec = LAB_GALLERY[item.id];
  const media = spec.media;
  const isRow = className?.includes('lab-thumb--row');
  const decorative = Boolean(decorativeImage) || media !== 'image';

  return (
    <div
      className={cn('lab-thumb', className)}
      style={isRow ? undefined : { aspectRatio: aspect ?? spec.aspect }}
      aria-hidden={decorative ? true : undefined}
      data-dimension-id={dimensionId}
    >
      {media === 'image' && 'src' in spec && spec.src ? (
        <Image
          src={spec.src}
          alt={decorativeImage ? '' : label}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      ) : media === 'play' ? (
        <span className="lab-thumb-icon">
          <PlayIcon />
        </span>
      ) : media === 'wave' ? (
        <span className="lab-thumb-icon">
          <WaveIcon />
        </span>
      ) : media === 'pencil' ? (
        <span className="lab-thumb-icon">
          <PencilIcon />
        </span>
      ) : (
        <span className="lab-thumb-label" aria-hidden="true" inert>
          {label}
        </span>
      )}
    </div>
  );
}
