import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface ArchivalImageProps {
  src: string;
  alt: string;
  figureNumber: string;
  caption: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export function ArchivalImage({
  src,
  alt,
  figureNumber,
  caption,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
}: ArchivalImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <figure className={`group ${className}`}>
      <div
        className={`relative w-full overflow-hidden border border-[#D9CEBC] bg-[#EAE1D0] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading={priority ? 'eager' : 'lazy'}
            onLoad={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover transition-opacity duration-500 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EAE1D0] via-[#E1D4BE] to-[#D4C3A6] p-8 text-center">
            <Landmark className="mb-3 h-8 w-8 text-[#8E5B20]" strokeWidth={1.5} />
            <p className="font-serif text-base font-medium text-[#241B12]">{figureNumber}</p>
            <p className="mt-1 max-w-sm text-xs text-[#5C4B3B]">{alt}</p>
          </div>
        )}
      </div>
      <figcaption className="mt-3 flex items-baseline gap-2.5 text-xs leading-relaxed text-[#5C4B3B]">
        <span className="font-mono text-[11px] font-medium tracking-wider text-[#8E5B20] uppercase shrink-0 tabular-nums">
          {figureNumber}
        </span>
        <span aria-hidden="true" className="text-[#826E5A]">
          —
        </span>
        <span className="font-serif italic">{caption}</span>
      </figcaption>
    </figure>
  );
}
