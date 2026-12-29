import { useState } from 'react';
import { Shirt } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-ice-mint-soft via-ice-mint to-light-primary-container text-light-on-primary-container p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-full bg-light-surface text-light-primary flex items-center justify-center shadow-sm">
          <Shirt className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="font-label text-label-sm text-light-on-surface">
          {fallbackLabel || 'Dira Laundry'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
