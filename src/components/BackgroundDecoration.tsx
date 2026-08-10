import React from 'react';

export const BackgroundDecoration: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Base gradient sky atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#eef4ed] via-[#e6f0e6] to-[#ebf3ea]" />

      {/* Atmospheric Fog & Sun Glow behind Builder Card (top right area) */}
      <div 
        className="absolute top-[10%] right-[15%] w-[600px] h-[600px] rounded-full bg-radial from-[#fffdf5]/80 via-[#f4fbf3]/50 to-transparent blur-3xl animate-pulse-glow" 
      />
      <div 
        className="absolute top-[20%] left-[10%] w-[500px] h-[500px] rounded-full bg-radial from-[#e0efe2]/60 via-[#eef6ee]/30 to-transparent blur-3xl" 
      />

      {/* Soft rolling hills on Left background */}
      <svg
        className="absolute bottom-0 left-0 w-[45vw] min-w-[320px] max-w-[700px] h-auto opacity-70"
        viewBox="0 0 600 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M-50 400 L-50 220 Q120 180 280 250 T600 280 L600 400 Z"
          fill="url(#hill-left-1)"
        />
        <path
          d="M-50 400 L-50 280 Q180 230 380 320 T650 400 Z"
          fill="url(#hill-left-2)"
        />
        <defs>
          <linearGradient id="hill-left-1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b3d4bb" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#d3e6d8" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="hill-left-2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8ebc99" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#c3dec9" stopOpacity="0.75" />
          </linearGradient>
        </defs>
      </svg>

      {/* Soft rolling hills on Right background */}
      <svg
        className="absolute bottom-0 right-0 w-[45vw] min-w-[320px] max-w-[700px] h-auto opacity-70"
        viewBox="0 0 600 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 400 Q200 200 420 260 T650 220 L650 400 Z"
          fill="url(#hill-right-1)"
        />
        <path
          d="M-50 400 Q150 280 350 310 T650 270 L650 400 Z"
          fill="url(#hill-right-2)"
        />
        <defs>
          <linearGradient id="hill-right-1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a3ccac" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#cee2d3" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="hill-right-2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#81b58d" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#b6d8bd" stopOpacity="0.7" />
          </linearGradient>
        </defs>
      </svg>

      {/* Left Palm Tree Silhouette */}
      <div className="absolute left-[-20px] lg:left-[2%] bottom-[12%] w-[160px] md:w-[220px] lg:w-[260px] h-auto opacity-75 select-none pointer-events-none drop-shadow-md">
        <svg viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#366850]">
          {/* Curved Trunk */}
          <path d="M70 300 Q85 180 110 90" stroke="currentColor" strokeWidth="12" strokeLinecap="round" opacity="0.65" />
          <path d="M70 300 Q85 180 110 90" stroke="#254d3a" strokeWidth="8" strokeLinecap="round" opacity="0.8" />
          {/* Leaves */}
          <g opacity="0.75" fill="#204936">
            {/* Top right leaves */}
            <path d="M110 90 Q150 60 180 85 Q150 95 110 90 Z" />
            <path d="M110 90 Q160 85 185 120 Q150 120 110 90 Z" />
            {/* Top left leaves */}
            <path d="M110 90 Q70 50 35 75 Q75 90 110 90 Z" />
            <path d="M110 90 Q50 75 25 105 Q65 115 110 90 Z" />
            {/* Upper center leaves */}
            <path d="M110 90 Q120 30 100 10 Q100 50 110 90 Z" />
            <path d="M110 90 Q140 35 155 25 Q135 60 110 90 Z" />
            {/* Drooping leaves */}
            <path d="M110 90 Q130 120 145 150 Q120 130 110 90 Z" />
            <path d="M110 90 Q80 120 60 145 Q90 125 110 90 Z" />
          </g>
        </svg>
      </div>

      {/* Right Palm Tree Silhouette */}
      <div className="absolute right-[-20px] lg:right-[2%] bottom-[15%] w-[160px] md:w-[220px] lg:w-[260px] h-auto opacity-75 select-none pointer-events-none drop-shadow-md">
        <svg viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-[#366850]">
          {/* Curved Trunk */}
          <path d="M130 300 Q115 180 90 90" stroke="currentColor" strokeWidth="12" strokeLinecap="round" opacity="0.65" />
          <path d="M130 300 Q115 180 90 90" stroke="#254d3a" strokeWidth="8" strokeLinecap="round" opacity="0.8" />
          {/* Leaves */}
          <g opacity="0.75" fill="#204936">
            <path d="M90 90 Q50 60 20 85 Q50 95 90 90 Z" />
            <path d="M90 90 Q40 85 15 120 Q50 120 90 90 Z" />
            <path d="M90 90 Q130 50 165 75 Q125 90 90 90 Z" />
            <path d="M90 90 Q150 75 175 105 Q135 115 90 90 Z" />
            <path d="M90 90 Q80 30 100 10 Q100 50 90 90 Z" />
            <path d="M90 90 Q60 35 45 25 Q65 60 90 90 Z" />
            <path d="M90 90 Q70 120 55 150 Q80 130 90 90 Z" />
            <path d="M90 90 Q120 120 140 145 Q110 125 90 90 Z" />
          </g>
        </svg>
      </div>

      {/* Flying Birds in sky (Top Right) */}
      <div className="absolute top-[12%] right-[18%] opacity-60">
        <svg width="120" height="60" viewBox="0 0 120 60" fill="none" className="text-[#3b6e55]">
          <path d="M10 20 Q 20 10, 30 20 Q 40 10, 50 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M45 35 Q 53 27, 61 35 Q 69 27, 77 35" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M80 15 Q 86 8, 92 15 Q 98 8, 104 15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </svg>
      </div>

      {/* Floating Leaves */}
      <div className="absolute top-[18%] left-[16%] animate-leaf-1 opacity-70">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#367054">
          <path d="M17 8C8 10 5 16 3 21C8 21 14 18 17 8Z" />
          <path d="M3 21C5 17 10 13 17 8" stroke="#a2cca9" strokeWidth="0.8" />
        </svg>
      </div>
      <div className="absolute top-[32%] right-[10%] animate-leaf-2 opacity-65">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#447d61">
          <path d="M17 8C8 10 5 16 3 21C8 21 14 18 17 8Z" />
        </svg>
      </div>
      <div className="absolute bottom-[28%] left-[8%] animate-leaf-2 opacity-60">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#2e6349">
          <path d="M17 8C8 10 5 16 3 21C8 21 14 18 17 8Z" />
        </svg>
      </div>
      <div className="absolute bottom-[20%] right-[22%] animate-leaf-1 opacity-55">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#3a7559">
          <path d="M17 8C8 10 5 16 3 21C8 21 14 18 17 8Z" />
        </svg>
      </div>
    </div>
  );
};
