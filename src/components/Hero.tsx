import React from 'react';
import hackerHouseLogo from '../assets/images/regenerated_image_1786129734022.png';

export const Hero: React.FC = () => {
  return (
    <section className="w-full text-center">
      {/* Hacker House logo */}
      <div className="flex justify-center mb-3">
        <img
          src={hackerHouseLogo}
          alt="Hacker House Goa"
          className="w-20 sm:w-24 h-auto object-contain"
        />
      </div>

      {/* Main heading */}
      <h1 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-normal text-[#133d2b] tracking-tight leading-[1.1] mb-3">
        Builder ID Generator
      </h1>

      {/* Short description */}
      <p className="font-sans-ui text-sm sm:text-base text-[#3d6351] max-w-lg mx-auto font-normal leading-relaxed">
        Create your builder ID, add your details, and make it yours.
      </p>

      {/* Small decoration */}
      <div className="flex items-center justify-center mt-4">
        <span className="text-[#36956c] text-sm tracking-widest opacity-80">
          ✦
        </span>
      </div>
    </section>
  );
};