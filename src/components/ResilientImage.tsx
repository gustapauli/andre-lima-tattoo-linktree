import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'sync' | 'async' | 'auto';
  draggable?: boolean;
  style?: React.CSSProperties;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
  decoding = 'async',
  draggable = false,
  style,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#181514] text-[#F6F2EC] border border-[#E0A88C]/25 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
        style={style}
      >
        <div className="w-9 h-9 rounded-xl bg-[#221D1B] border border-[#EA6A20]/35 flex items-center justify-center mb-2">
          <Sparkles className="w-4 h-4 text-[#E0A88C]" />
        </div>
        <span className="text-xs font-medium text-[#C6BDB5] line-clamp-2">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading={loading}
      decoding={decoding}
      draggable={draggable}
      style={style}
    />
  );
};
