import React from 'react';
import { FaCircleCheck } from 'react-icons/fa6';

import sectionBg from '../assets/images/2-section.png';
import leftSideBg from '../assets/images/2-sec-left.png';
import appleImg from '../assets/images/apple.png';

const AboutHeroSec = () => {
  return (
    <section className="relative min-h-[80vh] overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${sectionBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      />

      <div
        className="absolute inset-0 z-0 opacity-90"
        style={{
          backgroundImage: `url(${leftSideBg})`,
          backgroundSize: 'contain',
          backgroundPosition: 'left center',
          backgroundRepeat: 'no-repeat'
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-[80vh] max-w-7xl flex-col items-center justify-center px-6 py-16 lg:flex-row lg:px-10">
        <div className="w-full max-w-2xl lg:w-1/2">
          <div className="mb-5 inline-flex items-center rounded-full border border-[#BFACFE] bg-white/80 px-4 py-2 text-sm font-medium text-[#7A5579] shadow-sm">
            Crafted for modern wellness
          </div>

          <h1
            className="my-6 text-3xl font-semibold leading-[0.95] tracking-wide text-neutral-900 md:text-5xl lg:text-6xl"
            style={{ fontFamily: '"Jersey 25", sans-serif' }}
          >
            About Terpy Labs
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-neutral-700 md:text-lg">
            Terpy Labs brings together premium cannabinoid wellness, clean formulation, and a refined consumer experience.
            Every product is designed to feel elevated, intentional, and easy to trust.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#"
              className="rounded-full bg-[#7A5579] px-6 py-3.5 text-sm font-medium text-white shadow-[0px_5px_3px_3px_#A595D9] transition-all hover:bg-[#684767]"
            >
              Explore Products
            </a>
            <a
              href="#"
              className="rounded-full border border-neutral-200 bg-white px-6 py-3.5 text-sm font-medium text-neutral-800 shadow-sm transition-all hover:bg-neutral-50"
            >
              Learn More
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center space-x-2 rounded-full border border-[#BFACFE] bg-white/80 px-4 py-2 shadow-xs">
              <FaCircleCheck className="rounded-full bg-black text-xs text-[#BFACFE]" />
              <span className="text-sm text-black">Lab Tested Quality</span>
            </div>
            <div className="flex items-center space-x-2 rounded-full border border-[#BFACFE] bg-white/80 px-4 py-2 shadow-xs">
              <FaCircleCheck className="rounded-full bg-black text-xs text-[#BFACFE]" />
              <span className="text-sm text-black">Premium Formulations</span>
            </div>
          </div>
        </div>

        <div className="mt-10 w-full max-w-md lg:mt-0 lg:w-1/2">
          <div className="rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.12)] backdrop-blur-sm">
            <img
              src={appleImg}
              alt="Apple illustration"
              className="h-auto w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHeroSec;