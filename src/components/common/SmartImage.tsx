import React, { useState, useEffect } from 'react';
import { Package } from 'lucide-react';

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (src === 'svg:deals') {
    return (
      <div
        className={`relative overflow-hidden flex flex-col items-center justify-center bg-gradient-to-br from-rose-900 via-rose-700 to-amber-500 text-white select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 200 150"
          className="w-full h-full object-cover"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="dealsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#881337" />
              <stop offset="55%" stopColor="#be123c" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
          </defs>
          <rect width="200" height="150" fill="url(#dealsGrad)" />
          <circle cx="170" cy="25" r="46" fill="#fbbf24" fillOpacity="0.18" />
          <circle cx="28" cy="130" r="52" fill="#ffffff" fillOpacity="0.1" />
          <rect
            x="56"
            y="34"
            width="88"
            height="82"
            rx="20"
            fill="#ffffff"
            fillOpacity="0.16"
            stroke="#fde68a"
            strokeOpacity="0.55"
            strokeWidth="2"
          />
          <circle cx="84" cy="61" r="10" fill="none" stroke="#fef3c7" strokeWidth="4.5" />
          <circle cx="116" cy="91" r="10" fill="none" stroke="#fef3c7" strokeWidth="4.5" />
          <line x1="118" y1="54" x2="82" y2="98" stroke="#fbbf24" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (src === 'svg:misc') {
    return (
      <div
        className={`relative overflow-hidden flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-teal-800 to-emerald-600 text-white select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 200 150"
          className="w-full h-full object-cover"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="miscGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="55%" stopColor="#115e59" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>
          <rect width="200" height="150" fill="url(#miscGrad)" />
          <circle cx="32" cy="30" r="40" fill="#34d399" fillOpacity="0.16" />
          <circle cx="168" cy="128" r="45" fill="#fbbf24" fillOpacity="0.14" />
          <rect x="64" y="34" width="32" height="32" rx="9" fill="#ffffff" fillOpacity="0.9" />
          <rect x="104" y="34" width="32" height="32" rx="9" fill="#fbbf24" fillOpacity="0.95" />
          <rect x="64" y="74" width="32" height="32" rx="9" fill="#34d399" fillOpacity="0.9" />
          <rect x="104" y="74" width="32" height="32" rx="9" fill="#ffffff" fillOpacity="0.3" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-rose-50 via-gray-100 to-amber-50 text-rose-800/60 p-3 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <Package className="w-7 h-7 mb-1 stroke-1.5" />
        <span className="text-[10px] font-bold text-gray-500 line-clamp-2 max-w-[90%]">
          {fallbackLabel || alt || 'متجر الوقزة'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
};
