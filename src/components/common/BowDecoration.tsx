import React from 'react';

interface BowProps {
  className?: string;
  size?: number;
  color?: string;
}

export const BowDecoration: React.FC<BowProps> = ({
  className = '',
  size = 24,
  color = 'currentColor',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 ${className}`}
    >
      {/* Left loop */}
      <path
        d="M25 24C17 10 5 18 13 28C19 35 25 27 25 27Z"
        fill={color}
        opacity="0.9"
      />
      {/* Right loop */}
      <path
        d="M25 24C33 10 45 18 37 28C31 35 25 27 25 27Z"
        fill={color}
        opacity="0.9"
      />
      {/* Center Knot */}
      <circle cx="25" cy="25" r="4.5" fill={color} />
      {/* Left Ribbon Tail */}
      <path
        d="M23 27C19 33 12 42 10 44C13 42 18 38 23 31Z"
        fill={color}
      />
      {/* Right Ribbon Tail */}
      <path
        d="M27 27C31 33 38 42 40 44C37 42 32 38 27 31Z"
        fill={color}
      />
    </svg>
  );
};

