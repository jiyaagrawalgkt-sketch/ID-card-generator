import React from 'react';
import { Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenAbout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAbout }) => {
  return (
    <header className="relative z-10 w-full flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
      
      {/* Brand Monogram */}
      <div className="flex items-center gap-3">
        <div className="flex flex-col items-center justify-center text-[#133d2b]">
          <span className="text-[9px] leading-none text-[#2e6d50]">
            ✦
          </span>

          <div className="font-cinzel text-lg font-bold tracking-tighter leading-none flex items-center">
            <span className="border-r border-[#133d2b] pr-[1px]">
              H
            </span>
            <span className="pl-[1px]">
              H
            </span>
          </div>

          <span className="text-[9px] leading-none text-[#2e6d50]">
            ✦
          </span>
        </div>

        {/* Text Brand */}
        <div className="flex flex-col">
          <div className="font-serif-display text-2xl font-bold tracking-wide text-[#133d2b] leading-none">
            GOA 2026
          </div>

          <div className="text-[9px] font-sans-ui tracking-[0.25em] text-[#2e6d50] font-semibold uppercase mt-0.5">
            BUILDER EDITION
          </div>
        </div>
      </div>

      {/* About Button */}
      <div>
        <button
          onClick={onOpenAbout}
          className="glass-button px-4 py-2 rounded-full flex items-center gap-2 text-xs font-medium text-[#184532] hover:text-[#0d2a1e] cursor-pointer transition-all duration-200"
          id="about-hh-goa-btn"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#30845f]" />
          <span>About HH Goa</span>
        </button>
      </div>
    </header>
  );
};