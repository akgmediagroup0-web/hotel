import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
}

export const LuxuryImage: React.FC<LuxuryImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1814] via-[#12100E] to-[#0B0A09] border border-[#C9A96E]/20 p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-10 rounded-full border border-[#C9A96E]/40 flex items-center justify-center mb-3 text-[#C9A96E]">
          <Sparkles className="w-4 h-4" />
        </div>
        <span className="font-serif text-lg tracking-wide text-[#F7F4EE]">
          {fallbackTitle || 'THE GRAND ROYALE'}
        </span>
        <span className="text-xs text-[#C9A96E]/80 mt-1">Architectural Residence</span>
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
      loading="lazy"
    />
  );
};
