import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 w-full py-6 text-center text-xs font-sans-ui text-[#4e7462] font-medium select-none">
      <p className="flex items-center justify-center gap-1.5">
        <span>Made with</span>
        <span className="text-[#3ca87b] inline-block animate-pulse">💚</span>
        <span>for builders, by builders.</span>
      </p>
    </footer>
  );
};
