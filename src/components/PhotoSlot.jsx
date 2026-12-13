import React from 'react';

const ASPECT_CLASSES = {
  '1:1': 'aspect-square',
  '3:4': 'aspect-[3/4]',
  '4:3': 'aspect-[4/3]',
  '16:10': 'aspect-[16/10]',
};

const TAG_STYLES = {
  BEFORE: 'bg-[#1E293B] text-white border-[#1E293B]',
  AFTER: 'bg-[#047857] text-white border-[#047857]',
  TEAM: 'bg-[#1E293B] text-white border-[#1E293B]',
  FLEET: 'bg-[#1E293B] text-white border-[#1E293B]',
  WAREHOUSE: 'bg-[#1E293B] text-white border-[#1E293B]',
  PHOTO: 'bg-[#1E293B] text-white border-[#1E293B]',
};

/**
 * Anti-Stock-Photo compliant PhotoSlot component.
 * Renders a contrast-checked dashed slot when no verified client photo exists,
 * and switches cleanly to a CLS-safe <img> when `src` is provided.
 */
export default function PhotoSlot({
  src = '',
  alt = '',
  label = '[PHOTO: Verified image slot]',
  tag = 'PHOTO',
  aspect = '4:3',
  width = 800,
  height = 600,
  caption = '',
  priority = false,
  className = '',
}) {
  const aspectClass = ASPECT_CLASSES[aspect] || ASPECT_CLASSES['4:3'];
  const badgeStyle = TAG_STYLES[tag] || TAG_STYLES.PHOTO;

  if (src) {
    return (
      <figure className={`m-0 ${className}`}>
        <div
          className={`relative w-full overflow-hidden border-2 border-[#1E293B] bg-slate-100 ${aspectClass}`}
        >
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : undefined}
            className="h-full w-full object-cover"
          />
        </div>
        {caption ? (
          <figcaption className="mt-2 text-xs font-medium text-[#334155]">
            {caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  return (
    <figure className={`m-0 ${className}`}>
      <div
        role="img"
        aria-label={alt || label}
        className={`relative flex w-full flex-col items-center justify-center border-2 border-dashed border-[#1E293B] bg-slate-100 p-5 text-center ${aspectClass}`}
      >
        <span
          className={`mb-3 inline-block border px-2.5 py-1 text-xs font-bold tracking-wide uppercase ${badgeStyle}`}
        >
          {tag} SLOT
        </span>

        {/* Simple technical framing icon (decorative) */}
        <svg
          aria-hidden="true"
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          className="mb-3 text-[#1E293B]"
        >
          <rect
            x="3"
            y="6"
            width="30"
            height="24"
            rx="2"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="13" cy="14" r="2.5" stroke="currentColor" strokeWidth="2" />
          <path
            d="M6 26l7.5-7.5L19 24l4.5-4.5L30 26"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <p className="max-w-xs text-sm font-semibold leading-snug text-[#1E293B]">
          {label}
        </p>
        <p className="mt-2 text-xs font-medium text-[#334155]">
          Aspect {aspect} · Zero stock portraits · Ready for verified client asset
        </p>
      </div>
      {caption ? (
        <figcaption className="mt-2 text-xs font-medium text-[#334155]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
