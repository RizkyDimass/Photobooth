import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BowDecoration } from './BowDecoration';
import { Menu, X, Camera } from 'lucide-react';

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 bg-[#FFF9F5]/90 backdrop-blur-md border-b border-[#F4C7D7]/40 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Mark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group transition-transform duration-300 hover:scale-[1.01]"
          >
            <div className="w-10 h-10 rounded-full bg-[#FBE8EF] border border-[#F4C7D7] flex items-center justify-center text-[#B96F83] group-hover:bg-[#F4C7D7] transition-colors">
              <BowDecoration size={20} color="#542B38" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-widest text-[#542B38] flex items-center gap-1.5">
                PETITE PHOTO
                <span className="text-xs font-sans font-normal px-2 py-0.5 rounded-full bg-[#FBE8EF] text-[#B96F83] border border-[#F4C7D7]">
                  studio
                </span>
              </span>
              <span className="text-[10px] font-sans tracking-widest uppercase text-[#B96F83] -mt-1">
                A Little Photo Moment ♡
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={`text-sm font-medium tracking-wide transition-colors ${
                isActive('/')
                  ? 'text-[#542B38] font-semibold border-b-2 border-[#D99AAA] pb-0.5'
                  : 'text-[#542B38]/70 hover:text-[#542B38]'
              }`}
            >
              Home
            </Link>
            <Link
              to="/frames"
              className={`text-sm font-medium tracking-wide transition-colors ${
                isActive('/frames')
                  ? 'text-[#542B38] font-semibold border-b-2 border-[#D99AAA] pb-0.5'
                  : 'text-[#542B38]/70 hover:text-[#542B38]'
              }`}
            >
              Frames
            </Link>
            <a
              href="/#how-it-works"
              className="text-sm font-medium text-[#542B38]/70 hover:text-[#542B38] tracking-wide transition-colors"
            >
              How It Works
            </a>
            <Link
              to="/admin/login"
              className="text-xs font-medium text-[#B96F83] hover:text-[#542B38] transition-colors uppercase tracking-wider"
            >
              Admin Access
            </Link>

            {/* Start CTA Button */}
            <Link
              to="/frames"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F4C7D7] hover:bg-[#D99AAA] text-[#542B38] font-medium text-sm transition-all duration-300 shadow-coquette hover:shadow-coquette-lg hover:-translate-y-0.5 border border-[#D99AAA]/40"
            >
              <Camera size={16} />
              <span>START BOOTH 🎀</span>
            </Link>
          </nav>

          {/* Mobile Right Action */}
          <div className="flex md:hidden items-center gap-3">
            <Link
              to="/frames"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F4C7D7] text-[#542B38] font-medium text-xs shadow-sm border border-[#D99AAA]/30"
            >
              <span>Start 🎀</span>
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-[#542B38] hover:bg-[#FBE8EF] transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FFF9F5] border-b border-[#F4C7D7] px-6 py-6 space-y-4 animate-in slide-in-from-top-2">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-serif text-[#542B38] py-2 border-b border-[#FBE8EF]"
          >
            Home
          </Link>
          <Link
            to="/frames"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-serif text-[#542B38] py-2 border-b border-[#FBE8EF]"
          >
            Choose Frames 🎀
          </Link>
          <a
            href="/#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-base font-serif text-[#542B38] py-2 border-b border-[#FBE8EF]"
          >
            How It Works
          </a>
          <Link
            to="/admin/login"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-xs font-sans text-[#B96F83] py-2 uppercase tracking-wider"
          >
            Admin Studio Portal
          </Link>
        </div>
      )}
    </header>
  );
};
