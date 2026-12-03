import React from 'react';

interface VedLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  lightMode?: boolean;
}

export const VedLogo: React.FC<VedLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  lightMode = false,
}) => {
  const iconDimensions = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-14 h-14',
    xl: 'w-18 h-18',
  }[size];

  return (
    <div className={`flex items-center gap-3 sm:gap-4 ${className}`}>
      {/* Stylized Vector Book & Flame Logo from Poster */}
      <div className={`relative ${iconDimensions} flex-shrink-0`}>
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full drop-shadow-sm">
          {/* Base Open Book */}
          <path
            d="M50 82 C34 76 18 78 10 82 L10 63 C20 59 34 57 50 63 C66 57 80 59 90 63 L90 82 C82 78 66 76 50 82 Z"
            fill="#132E63"
          />
          <path
            d="M50 78 C35 72 20 74 13 78 L13 65 C22 61 35 60 50 65 C65 60 78 61 87 65 L87 78 C80 74 65 72 50 78 Z"
            fill="#2563EB"
          />
          {/* Open Page Highlights */}
          <path d="M50 65 L50 78" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

          {/* Ascending Knowledge Leaves / Figures */}
          {/* Green Left */}
          <path
            d="M36 54 C28 46 25 33 32 24 C38 31 40 43 36 54 Z"
            fill="#10B981"
          />
          {/* Amber / Yellow Middle-Left */}
          <path
            d="M44 49 C39 37 40 22 49 16 C53 25 51 38 44 49 Z"
            fill="#F5B82E"
          />
          {/* Cyan Middle-Right */}
          <path
            d="M56 49 C61 37 60 22 51 16 C47 25 49 38 56 49 Z"
            fill="#06B6D4"
          />
          {/* Royal Navy Right */}
          <path
            d="M64 54 C72 46 75 33 68 24 C62 31 60 43 64 54 Z"
            fill="#1E40AF"
          />
          {/* Rising Light / Spark */}
          <circle cx="50" cy="14" r="4.5" fill="#F5B82E" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col text-left">
          <div className="flex items-baseline gap-1.5">
            <span
              className={`font-gujarati font-black leading-none tracking-tight ${
                lightMode ? 'text-white' : 'text-charcoal-900'
              } ${
                size === 'sm'
                  ? 'text-lg'
                  : size === 'md'
                    ? 'text-xl sm:text-2xl'
                    : size === 'lg'
                      ? 'text-2xl sm:text-3xl'
                      : 'text-3xl sm:text-4xl'
              }`}
            >
              વેદ પબ્લિશિંગ હાઉસ
            </span>
          </div>
          <span
            className={`text-[10px] sm:text-[11px] tracking-[0.18em] font-extrabold uppercase transition-colors ${
              lightMode ? 'text-brand-yellow' : 'text-brand-blue'
            }`}
          >
            VED PUBLISHING HOUSE
          </span>
        </div>
      )}
    </div>
  );
};
