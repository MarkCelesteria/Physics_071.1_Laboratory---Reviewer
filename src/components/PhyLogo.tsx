import React from 'react';

interface PhyLogoProps {
  className?: string;
}

export const PhyLogo: React.FC<PhyLogoProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <rect width="64" height="64" rx="16" className="fill-sky-700 dark:fill-sky-600" />
    <ellipse
      cx="32"
      cy="32"
      rx="22"
      ry="9"
      transform="rotate(-35 32 32)"
      stroke="#e0f2fe"
      strokeWidth="3"
    />
    <ellipse
      cx="32"
      cy="32"
      rx="22"
      ry="9"
      transform="rotate(35 32 32)"
      stroke="#bae6fd"
      strokeWidth="3"
    />
    <ellipse
      cx="32"
      cy="32"
      rx="22"
      ry="9"
      transform="rotate(90 32 32)"
      stroke="#7dd3fc"
      strokeWidth="2.5"
      strokeOpacity="0.9"
    />
    <circle cx="32" cy="32" r="4.5" fill="#ffffff" />
    <circle cx="49" cy="20" r="2.6" fill="#fde047" />
    <circle cx="15" cy="44" r="2.6" fill="#38bdf8" />
  </svg>
);
