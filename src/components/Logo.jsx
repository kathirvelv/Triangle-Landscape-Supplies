import React from 'react';

export default function Logo({ variant = 'dark', showSubtext = true }) {
  const isLightText = variant === 'light';

  return (
    <div className="inline-flex items-center gap-3 shrink-0 select-none">
      {/* Custom Geometric Triangle Landscape Emblem */}
      <svg
        width="42"
        height="42"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10 shrink-0"
        aria-hidden="true"
      >
        <rect
          width="64"
          height="64"
          rx="14"
          fill={isLightText ? '#1B4332' : '#143225'}
        />
        <path
          d="M32 10L54 50H10L32 10Z"
          stroke="#F7F5F0"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M32 18L42.5 37H21.5L32 18Z" fill="#2D6A4F" />
        <circle cx="32" cy="28.5" r="4" fill="#E07A2E" />
        <path d="M18.5 41.5H45.5L49 48H15L18.5 41.5Z" fill="#D4A373" />
        <path
          d="M14 50H50"
          stroke="#E07A2E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Wordmark Lockup */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight text-base sm:text-lg whitespace-nowrap ${
            isLightText ? 'text-[#FAF8F5]' : 'text-[#143225]'
          }`}
        >
          TRIANGLE
        </span>
        {showSubtext && (
          <span
            className={`text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap mt-1 ${
              isLightText ? 'text-[#D4A373]' : 'text-[#C86D2D]'
            }`}
          >
            Landscape Supplies
          </span>
        )}
      </div>
    </div>
  );
}
