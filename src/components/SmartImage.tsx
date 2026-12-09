import React, { useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  focusClass?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  focusClass = 'object-center',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#16161B] via-[#111114] to-[#09090B] text-[#A1A1AA] border border-white/10 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="1.25"
          className="mb-3 opacity-80"
          aria-hidden="true"
        >
          <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" />
          <path d="M12 22V12" />
          <path d="M20 7l-8 5-8-5" />
        </svg>
        <span className="font-display text-sm tracking-wide text-[#F4F4F5]">{alt}</span>
        <span className="mt-1 text-xs text-[#71717A]">KASH CLOTHES Atelier</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${focusClass} ${className}`}
    />
  );
};
