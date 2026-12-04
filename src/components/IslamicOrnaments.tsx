import React from 'react';

/**
 * Subtle Islamic Geometric Lattice Pattern (SVG)
 */
export const IslamicGeometricPattern: React.FC<{
  id?: string;
  strokeColor?: string;
  opacity?: number;
  className?: string;
}> = ({
  id = 'girih-pattern',
  strokeColor = '#E5B85B',
  opacity = 0.05,
  className = '',
}) => (
  <svg
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
    width="100%"
    height="100%"
  >
    <defs>
      <pattern
        id={id}
        width="120"
        height="120"
        patternUnits="userSpaceOnUse"
      >
        <path
          d="M60 0 L77.57 42.43 L120 60 L77.57 77.57 L60 120 L42.43 77.57 L0 60 L42.43 42.43 Z"
          fill="none"
          stroke={strokeColor}
          strokeWidth="0.85"
          strokeOpacity={opacity}
        />
        <rect
          x="36"
          y="36"
          width="48"
          height="48"
          fill="none"
          stroke={strokeColor}
          strokeWidth="0.65"
          strokeOpacity={opacity * 0.85}
        />
        <rect
          x="36"
          y="36"
          width="48"
          height="48"
          transform="rotate(45 60 60)"
          fill="none"
          stroke={strokeColor}
          strokeWidth="0.65"
          strokeOpacity={opacity * 0.85}
        />
        <circle
          cx="60"
          cy="60"
          r="9"
          fill="none"
          stroke={strokeColor}
          strokeWidth="0.6"
          strokeOpacity={opacity}
        />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
);

/**
 * Institution Logo Emblem (Forest Emerald & Warm Gold)
 */
export const InstitutionEmblem: React.FC<{
  logoUrl?: string;
  alt?: string;
  sizeClass?: string;
}> = ({ logoUrl, alt = 'جامعہ اسلامیہ محمودیہ', sizeClass = 'w-10 h-10' }) => {
  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`${sizeClass} rounded-xl object-cover border border-[#C8922A]/50 shadow-sm`}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} relative flex items-center justify-center rounded-xl bg-[#053D29] border border-[#E5B85B]/55 shadow-sm shrink-0`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="w-6 h-6">
        <defs>
          <linearGradient id="emblemBrass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF3CE" />
            <stop offset="55%" stopColor="#E5B85B" />
            <stop offset="100%" stopColor="#C8922A" />
          </linearGradient>
        </defs>
        <path
          d="M11 39 V22 C11 14 24 8 24 8 C24 8 37 14 37 22 V39"
          fill="none"
          stroke="url(#emblemBrass)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M15 33 C18 31 22 31.5 24 33.5 C26 31.5 30 31 33 33 V23 C30 21.5 26 22 24 24 C22 22 18 21.5 15 23 Z"
          fill="none"
          stroke="url(#emblemBrass)"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <line
          x1="24"
          y1="24"
          x2="24"
          y2="33.5"
          stroke="url(#emblemBrass)"
          strokeWidth="1.5"
        />
        <path
          d="M25.5 14.5 A2.6 2.6 0 1 1 22.8 11.8 A2 2 0 1 0 25.5 14.5 Z"
          fill="url(#emblemBrass)"
        />
      </svg>
    </div>
  );
};

/**
 * Clean Architectural Accent Bar for Section Headings
 */
export const SectionHeader: React.FC<{
  title: string;
  subtitle?: string;
  dark?: boolean;
}> = ({ title, subtitle, dark = false }) => (
  <div className="text-center mb-10 sm:mb-12">
    <div
      aria-hidden="true"
      className="mx-auto mb-3.5 flex items-center justify-center gap-2"
    >
      <span className="h-[3px] w-10 rounded-full bg-gradient-to-l from-[#059669] to-[#0284C7]" />
      <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-[#F59E0B]" />
      <span className="h-[3px] w-10 rounded-full bg-gradient-to-r from-[#D97706] to-[#E11D48]" />
    </div>
    <h2
      className={`font-urdu-heading text-3xl sm:text-4xl text-balance ${
        dark ? 'text-white' : 'text-[#063A2E]'
      }`}
    >
      {title}
    </h2>
    {subtitle && (
      <p
        className={`mt-2.5 max-w-2xl mx-auto font-urdu-body text-base sm:text-lg ${
          dark ? 'text-emerald-100/90' : 'text-[#33514B]'
        }`}
      >
        {subtitle}
      </p>
    )}
  </div>
);
