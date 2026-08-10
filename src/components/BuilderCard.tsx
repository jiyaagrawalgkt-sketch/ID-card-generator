import React from 'react';
import { BuilderData } from '../types/builder';

interface BuilderCardProps {
  data: BuilderData;
  cardRef?: React.RefObject<HTMLDivElement | null>;
}

export const BuilderCard: React.FC<BuilderCardProps> = ({
  data,
  cardRef,
}) => {
  const displayName = data.name.trim() || 'Your Name';
  const displayRole = data.stackRole.trim() || 'BUILDER';
  const displayTitle = data.builderTitle.trim() || 'Builder';

  return (
    <div
      ref={cardRef}
      id="builder-id-card"
      className="
        relative
        w-full
        aspect-[1/0.98]
        sm:aspect-[1/0.96]
        rounded-[24px]
        overflow-hidden
        bg-[#edf5ee]
        border border-[#d2e4d5]
        shadow-[0_20px_50px_rgba(20,55,38,0.08)]
        flex
        flex-col
        justify-between
        p-5
        sm:p-7
        select-none
      "
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">

        {/* Soft sky */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#eaf3eb] via-[#f3f9f2] to-[#e4efe5]" />

        {/* Sun glow */}
        <div
          className="
            absolute
            top-[31%]
            left-1/2
            -translate-x-1/2
            -translate-y-1/2
            w-[280px]
            h-[280px]
            rounded-full
            bg-radial
            from-[#fffdf2]
            via-[#f7fcf5]/80
            to-transparent
            opacity-90
          "
        />

        {/* Small circle around the sun */}
        <div
          className="
            absolute
            top-[31%]
            left-1/2
            -translate-x-1/2
            -translate-y-1/2
            w-[170px]
            h-[170px]
            rounded-full
            border
            border-[#f2f8f0]/60
          "
        />

        {/* Birds */}
        <div className="absolute top-10 left-8 opacity-45">
          <svg
            width="45"
            height="22"
            viewBox="0 0 60 30"
            fill="none"
            className="text-[#2e634b]"
          >
            <path
              d="M5 15 Q12 8 20 15 Q28 8 35 15"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            <path
              d="M30 8 Q35 3 40 8 Q45 3 50 8"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Hills */}
        <svg
          className="absolute inset-0 w-full h-full opacity-65"
          viewBox="0 0 500 500"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M-20 320 Q120 230 250 280 T520 260 L520 520 L-20 520 Z"
            fill="url(#card-hill-1)"
          />

          <path
            d="M-20 380 Q100 290 220 340 T520 320 L520 520 L-20 520 Z"
            fill="url(#card-hill-2)"
          />

          <path
            d="M-20 420 Q180 340 340 380 T520 360 L520 520 L-20 520 Z"
            fill="url(#card-hill-3)"
          />

          <defs>
            <linearGradient
              id="card-hill-1"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#add2b4"
                stopOpacity="0.5"
              />
              <stop
                offset="100%"
                stopColor="#d2e7d6"
                stopOpacity="0.9"
              />
            </linearGradient>

            <linearGradient
              id="card-hill-2"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#82b890"
                stopOpacity="0.55"
              />
              <stop
                offset="100%"
                stopColor="#bedec4"
                stopOpacity="0.85"
              />
            </linearGradient>

            <linearGradient
              id="card-hill-3"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#62a473"
                stopOpacity="0.4"
              />
              <stop
                offset="100%"
                stopColor="#a9d4b2"
                stopOpacity="0.8"
              />
            </linearGradient>
          </defs>
        </svg>

        {/* Ground lines */}
        <svg
          className="
            absolute
            bottom-0
            left-0
            w-full
            h-[35%]
            opacity-20
            stroke-[#184832]
          "
          viewBox="0 0 500 200"
          preserveAspectRatio="none"
          fill="none"
        >
          <path d="M250 0 L0 200" strokeWidth="0.8" strokeDasharray="3 3" />
          <path d="M250 0 L100 200" strokeWidth="0.8" strokeDasharray="3 3" />
          <path d="M250 0 L200 200" strokeWidth="0.8" strokeDasharray="3 3" />
          <path d="M250 0 L250 200" strokeWidth="0.8" strokeDasharray="3 3" />
          <path d="M250 0 L300 200" strokeWidth="0.8" strokeDasharray="3 3" />
          <path d="M250 0 L400 200" strokeWidth="0.8" strokeDasharray="3 3" />
          <path d="M250 0 L500 200" strokeWidth="0.8" strokeDasharray="3 3" />

          <ellipse
            cx="250"
            cy="100"
            rx="180"
            ry="60"
            strokeWidth="0.6"
            strokeDasharray="2 2"
          />

          <ellipse
            cx="250"
            cy="160"
            rx="280"
            ry="90"
            strokeWidth="0.6"
            strokeDasharray="2 2"
          />
        </svg>

        {/* Left palm */}
        <div className="absolute left-[2%] top-[38%] w-[58px] sm:w-[78px] opacity-65">
          <svg
            viewBox="0 0 100 150"
            fill="none"
            className="w-full h-full"
          >
            <path
              d="M40 150 Q48 90 60 45"
              stroke="#1b4532"
              strokeWidth="5"
              strokeLinecap="round"
            />

            <g fill="#1d4834" opacity="0.85">
              <path d="M60 45 Q80 30 95 42 Q80 48 60 45 Z" />
              <path d="M60 45 Q85 42 98 60 Q80 60 60 45 Z" />
              <path d="M60 45 Q40 25 22 38 Q42 45 60 45 Z" />
              <path d="M60 45 Q30 38 18 52 Q38 58 60 45 Z" />
              <path d="M60 45 Q65 15 55 5 Q55 25 60 45 Z" />
              <path d="M60 45 Q70 20 82 12 Q72 30 60 45 Z" />
            </g>
          </svg>
        </div>

        {/* Right palm */}
        <div className="absolute right-[2%] top-[38%] w-[58px] sm:w-[78px] opacity-65">
          <svg
            viewBox="0 0 100 150"
            fill="none"
            className="w-full h-full"
          >
            <path
              d="M60 150 Q52 90 40 45"
              stroke="#1b4532"
              strokeWidth="5"
              strokeLinecap="round"
            />

            <g fill="#1d4834" opacity="0.85">
              <path d="M40 45 Q20 30 5 42 Q20 48 40 45 Z" />
              <path d="M40 45 Q15 42 2 60 Q20 60 40 45 Z" />
              <path d="M40 45 Q60 25 78 38 Q58 45 40 45 Z" />
              <path d="M40 45 Q70 38 82 52 Q62 58 40 45 Z" />
              <path d="M40 45 Q35 15 45 5 Q45 25 40 45 Z" />
              <path d="M40 45 Q30 20 18 12 Q28 30 40 45 Z" />
            </g>
          </svg>
        </div>
      </div>

      {/* Header */}
      <div className="relative z-10 flex items-start justify-between w-full">

        <div className="w-8" />

        <div className="text-center flex flex-col items-center">
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold tracking-wide text-[#123a28] leading-tight">
            HH GOA 2026
          </h2>

          <div className="text-[9px] sm:text-[11px] font-sans-ui tracking-[0.22em] text-[#2f7855] font-semibold uppercase mt-0.5">
            BUILD THE FUTURE
          </div>
        </div>

        {/* HH mark */}
        <div className="flex flex-col items-center justify-center text-[#123a28]">
          <span className="text-[9px] leading-none text-[#2f7855]">
            ✦
          </span>

          <div className="font-cinzel text-lg font-bold tracking-tighter leading-none flex items-center">
            <span className="border-r border-[#123a28] pr-[1px]">
              H
            </span>
            <span className="pl-[1px]">
              H
            </span>
          </div>

          <span className="text-[9px] leading-none text-[#2f7855]">
            ✦
          </span>
        </div>
      </div>

      {/* Main profile */}
      <div className="relative z-10 flex flex-col items-center text-center my-auto py-2">

        {/* Photo */}
        <div
          className="
            relative
            w-28
            h-28
            sm:w-32
            sm:h-32
            rounded-full
            p-1
            bg-gradient-to-b
            from-white
            via-[#d2e8d7]
            to-[#123d2b]
            shadow-[0_10px_25px_rgba(18,58,40,0.18)]
            mb-3
          "
        >
          <div className="w-full h-full rounded-full overflow-hidden border-[3px] border-[#123d2b] bg-[#123d2b]">
            {data.photoUrl ? (
              <img
                src={data.photoUrl}
                alt={displayName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#d8e9dc] text-xs">
                Photo
              </div>
            )}
          </div>
        </div>

        {/* Name */}
        <h3
          className="
            font-serif-display
            text-2xl
            sm:text-3xl
            font-bold
            text-[#123a28]
            tracking-tight
            leading-tight
            max-w-[85%]
            break-words
          "
        >
          {displayName}
        </h3>

        {/* Role */}
        <div
          className="
            mt-1
            max-w-[82%]
            text-[10px]
            sm:text-xs
            font-sans-ui
            font-semibold
            text-[#2f7855]
            tracking-[0.12em]
            sm:tracking-[0.16em]
            uppercase
            leading-relaxed
            flex
            items-center
            justify-center
            gap-1.5
          "
        >
          <span>✦</span>

          <span className="break-words">
            {displayRole}
          </span>

          <span>✦</span>
        </div>

        {/* Builder title label */}
        <div className="w-full max-w-xs flex items-center justify-center gap-2 my-2">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#2f7855]/30 to-transparent" />

          <span className="text-[8px] sm:text-[9px] font-sans-ui tracking-[0.18em] text-[#557b68] font-medium uppercase whitespace-nowrap">
            BUILDER TITLE
          </span>

          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#2f7855]/30 to-transparent" />
        </div>

        {/* Builder title */}
        <div
          className="
            font-serif-display
            text-lg
            sm:text-xl
            text-[#123a28]
            font-medium
            flex
            items-center
            justify-center
            gap-2
            max-w-[85%]
          "
        >
          <span className="text-[#2f7855] text-xs">
            ✦
          </span>

          <span className="break-words">
            {displayTitle}
          </span>

          <span className="text-[#2f7855] text-xs">
            ✦
          </span>
        </div>
      </div>

      {/* Footer */}
      <div
        className="
          relative
          z-10
          w-full
          pt-3
          border-t
          border-[#123a28]/15
          flex
          flex-col
          sm:flex-row
          items-center
          justify-between
          gap-1
          text-[9px]
          sm:text-[10px]
          font-sans-ui
          text-[#123a28]
          font-medium
          tracking-wider
        "
      >
        <div className="flex items-center gap-1">
  <span>28–31 OCTOBER</span>
  <span className="text-[#2f7855]">✦</span>
</div>

        <div className="flex items-center gap-1 font-semibold text-[#184832]">
          <span>#FrameInGoa</span>
          <span className="text-[#2f7855]">✦</span>
        </div>

        <div>
          <span>GOA, INDIA</span>
        </div>
      </div>
    </div>
  );
};