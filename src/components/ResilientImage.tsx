import { useLanguage } from '../i18n';
import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({ src, alt, className = '', fallbackTitle, loading = 'lazy' }: ResilientImageProps) {
  const { t } = useLanguage();
  const [failedSource, setFailedSource] = useState<string | null>(null);

  if (failedSource === src) {
    return (
      <div role="img" aria-label={alt} className={`grid place-content-center bg-linen p-5 text-center text-muted ${className}`}>
        <span>{fallbackTitle || t('Photo unavailable')}</span>
      </div>
    );
  }

  return <img src={src} alt={alt} loading={loading} decoding="async" onError={() => setFailedSource(src)} className={className} />;
}
