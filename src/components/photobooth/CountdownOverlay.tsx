import React from 'react';

interface CountdownOverlayProps {
  count: number | null;
}

export const CountdownOverlay: React.FC<CountdownOverlayProps> = ({ count }) => {
  if (count === null || count <= 0) return null;

  return (
    <div className="absolute inset-0 z-30 bg-[#542B38]/30 backdrop-blur-xs flex items-center justify-center pointer-events-none">
      <div
        key={count}
        className="font-serif text-8xl sm:text-9xl font-bold text-[#FFF9F5] drop-shadow-lg animate-bounce transition-transform duration-300 transform scale-110"
      >
        {count}
      </div>
    </div>
  );
};
