import { useState } from 'react';
import { HeartPulse } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'eager',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#DCEEF5] via-[#F8FAFC] to-[#E2E8F0] text-[#102B46] p-8 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-xl bg-white/90 border border-slate-200 flex items-center justify-center mb-3 shadow-xs">
          <HeartPulse className="w-6 h-6 text-[#159A9C]" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-[#102B46] max-w-xs">
          {fallbackLabel || alt}
        </p>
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
}
