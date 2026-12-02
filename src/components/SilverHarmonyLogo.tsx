import React from 'react';

interface SilverHarmonyLogoProps {
  className?: string;
  variant?: 'gold' | 'ivory' | 'espresso';
}

/**
 * Circular Silver Harmony emblem combining protective hands,
 * botanical leaves, and a graceful tai chi posture.
 */
export const SilverHarmonyLogo: React.FC<SilverHarmonyLogoProps> = ({
  className = 'w-11 h-11',
  variant = 'gold',
}) => {
  const strokeColor =
    variant === 'ivory'
      ? '#F6F1E7'
      : variant === 'espresso'
        ? '#583A21'
        : 'url(#sh-gold-grad)';

  const fillPrimary =
    variant === 'ivory'
      ? '#F6F1E7'
      : variant === 'espresso'
        ? '#583A21'
        : 'url(#sh-gold-grad)';

  const fillSoft =
    variant === 'ivory'
      ? 'rgba(246, 241, 231, 0.72)'
      : variant === 'espresso'
        ? 'rgba(88, 58, 33, 0.78)'
        : 'url(#sh-sand-grad)';

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sh-gold-grad" x1="12" y1="8" x2="68" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E2C799" />
          <stop offset="52%" stopColor="#C58E2B" />
          <stop offset="100%" stopColor="#7A5122" />
        </linearGradient>
        <linearGradient id="sh-sand-grad" x1="14" y1="20" x2="64" y2="70" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EDE3D2" />
          <stop offset="100%" stopColor="#C58E2B" />
        </linearGradient>
      </defs>

      {/* Outer circular sanctuary ring */}
      <circle cx="40" cy="40" r="36.5" stroke={strokeColor} strokeWidth="1.75" />
      <circle cx="40" cy="40" r="32.5" stroke={strokeColor} strokeWidth="0.9" strokeOpacity="0.65" />

      {/* Left botanical leaves */}
      <path
        d="M36 66C24 63 14.5 52 14.5 39C14.5 32.5 17 26.5 21 22C21.5 31 25.5 39 33 45.5C37 49 38.5 56 36 66Z"
        fill={fillSoft}
      />
      <path
        d="M34 65C26 57.5 22 48 21.5 36.5"
        stroke={variant === 'ivory' ? '#583A21' : '#F6F1E7'}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.6"
      />

      {/* Right protective cradling hand */}
      <path
        d="M42.5 67C54 66 64 57.5 65.5 45.5C65.8 43 63.2 42 61.5 44C58.2 48 54.5 52 48.5 54C46 54.8 44 54.2 43 53C45.5 51.5 49.5 49.5 51 47C52 45.3 50.2 43.8 48.2 44.8C44.5 46.6 40.5 50.5 39 56C38 59.8 39.2 65.5 42.5 67Z"
        fill={fillPrimary}
      />

      {/* Graceful Tai Chi figure */}
      <circle cx="45.5" cy="21" r="4" fill={fillPrimary} />
      <path
        d="M45 27C41 28 36 28.5 31.5 26.5C30 25.8 29 27.6 30.4 28.8C34.5 32.2 39.5 33 43.2 32.8L41.5 41.5L35 48.5C33.8 49.8 35.6 51.8 37.2 50.4L44.2 44.2L48.5 50.2C49.6 51.7 52 50.3 51.1 48.6L47.2 40.5L49.5 33.2C52.5 34.4 55.2 37.2 56.8 39.6C57.8 41.1 59.9 39.7 59 38C56.8 33.8 52.8 29.5 48.2 27.6C47.1 27.1 46 26.8 45 27Z"
        fill={fillPrimary}
      />
    </svg>
  );
};
