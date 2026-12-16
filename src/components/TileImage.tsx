import { useState } from 'react';
import { Grid2x2 } from 'lucide-react';

interface TileImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function TileImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackTitle,
}: TileImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[#171717] text-[#F5F3ED] flex flex-col items-center justify-center p-6 text-center border border-[#2B2B2B]"
      >
        <Grid2x2 className="w-8 h-8 text-[#C5A34A] mb-3" strokeWidth={1.5} />
        <span className="font-display text-xl font-semibold text-[#FFFFFF]">
          {fallbackTitle || 'G.D Tiling Craftsmanship'}
        </span>
        <span className="mt-1 text-xs text-[#A3A3A3] max-w-xs">{alt}</span>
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
