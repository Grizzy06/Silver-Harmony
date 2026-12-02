import React, { useState } from 'react';
import { SilverHarmonyLogo } from './SilverHarmonyLogo';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EDE3D2] via-[#E2C799]/60 to-[#C58E2B]/30 text-[#583A21] p-6 text-center ${className}`}
      >
        <SilverHarmonyLogo className="w-12 h-12 mb-3 opacity-80" variant="espresso" />
        <span className="font-serif text-lg font-medium">{fallbackTitle || 'Silver Harmony'}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
