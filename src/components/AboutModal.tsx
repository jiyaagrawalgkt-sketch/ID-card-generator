import React from 'react';
import {
  X,
  Calendar,
  MapPin,
  Sparkles,
  Code,
  Users,
} from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      <div
        className="glass-panel w-full max-w-lg rounded-[28px] p-6 sm:p-8 relative shadow-2xl border border-white/90"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-[#557b68] hover:bg-[#e8f3eb] hover:text-[#133d2b] transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal heading */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="font-serif-display text-sm font-semibold tracking-[0.25em] text-[#2d7353] uppercase mb-1">
            HH GOA 2026
          </div>

          <h2 className="font-serif-display text-3xl font-bold text-[#133d2b]">
            Build The Future
          </h2>

          <div className="w-12 h-[2px] bg-[#3ca87b] rounded-full mt-2" />
        </div>

        {/* About text */}
        <div className="space-y-4 font-sans-ui text-sm text-[#385e4c] leading-relaxed">

          <p>
            <strong className="text-[#133d2b]">
              HH Goa 2026
            </strong>{' '}
            brings builders, developers, designers and creators
            together to learn, build and share ideas.
          </p>

          {/* Event information */}
          <div className="grid grid-cols-2 gap-3 my-4">

            <div className="bg-[#f2f8f3] p-3.5 rounded-2xl border border-[#d6e8da] flex items-center gap-3">
              <Calendar className="w-5 h-5 text-[#3ca87b] shrink-0" />

              <div>
                <div className="text-[10px] uppercase font-bold text-[#557b68]">
                  Dates
                </div>

                <div className="text-xs font-bold text-[#133d2b]">
                  28–31 October
                </div>
              </div>
            </div>

            <div className="bg-[#f2f8f3] p-3.5 rounded-2xl border border-[#d6e8da] flex items-center gap-3">
              <MapPin className="w-5 h-5 text-[#3ca87b] shrink-0" />

              <div>
                <div className="text-[10px] uppercase font-bold text-[#557b68]">
                  Location
                </div>

                <div className="text-xs font-bold text-[#133d2b]">
                  Goa, India
                </div>
              </div>
            </div>

          </div>

          {/* Highlights */}
          <ul className="space-y-2 text-xs">

            <li className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#3ca87b] shrink-0" />

              <span>
                Meet other builders and share your ideas.
              </span>
            </li>

            <li className="flex items-center gap-2">
              <Code className="w-4 h-4 text-[#3ca87b] shrink-0" />

              <span>
                Take part in hackathons, workshops and build sessions.
              </span>
            </li>

            <li className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#3ca87b] shrink-0" />

              <span>
                Share your card using{' '}
                <strong className="text-[#133d2b]">
                  #FrameInGoa
                </strong>.
              </span>
            </li>

          </ul>
        </div>

        {/* Bottom button */}
        <div className="mt-6 pt-4 border-t border-[#d8eadd] flex justify-end">
          <button
            onClick={onClose}
            className="bg-[#3ca87b] hover:bg-[#2e8e63] text-white px-5 py-2.5 rounded-xl text-xs font-semibold font-sans-ui transition-colors cursor-pointer shadow-md"
          >
            Got it, let's build!
          </button>
        </div>

      </div>
    </div>
  );
};