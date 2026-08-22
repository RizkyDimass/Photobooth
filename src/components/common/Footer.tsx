import React from 'react';
import { Link } from 'react-router-dom';
import { BowDecoration } from './BowDecoration';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#FFF9F5] border-t border-[#F4C7D7]/40 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand info */}
        <div className="flex flex-col items-center md:items-start gap-2">
          <div className="flex items-center gap-2">
            <BowDecoration size={18} color="#542B38" />
            <span className="font-serif text-xl font-bold tracking-widest text-[#542B38]">
              PETITE PHOTO
            </span>
          </div>
          <p className="text-xs text-[#B96F83] font-sans flex items-center gap-1">
            Made for little moments. <Heart size={12} className="fill-[#D99AAA] text-[#D99AAA]" />
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-6 text-xs text-[#542B38]/80 font-medium">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#542B38] transition-colors hover:underline underline-offset-4"
          >
            Instagram
          </a>
          <a
            href="https://tiktok.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#542B38] transition-colors hover:underline underline-offset-4"
          >
            TikTok
          </a>
          <span className="text-[#F4C7D7]">•</span>
          <Link to="#" className="hover:text-[#542B38] transition-colors">
            Privacy
          </Link>
          <Link to="#" className="hover:text-[#542B38] transition-colors">
            Terms
          </Link>
        </div>

        {/* Copyright */}
        <div className="text-[11px] text-[#B96F83]/70 font-sans tracking-wide">
          © {new Date().getFullYear()} PETITE PHOTO STUDIO. ALL RIGHTS RESERVED.
        </div>

      </div>
    </footer>
  );
};
