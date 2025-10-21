
import React from 'react';
import { ArrowRightIcon } from './icons/ArrowRightIcon';
import { HeroGraphic } from './icons/HeroGraphic';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-32">
        <div className="z-10 flex flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="text-5xl font-bold tracking-tighter text-neutral-100 sm:text-6xl md:text-7xl">
            Build with Gemini
          </h1>
          <p className="mt-6 max-w-xl text-lg text-neutral-400 md:text-xl">
            The Gemini API gives you access to Google's latest generation of models.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <a
              href="#"
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 text-base font-medium text-white transition-all hover:opacity-90"
            >
              Get API key in AI Studio
              <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#"
              className="group inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-base font-medium text-neutral-300 transition-colors hover:text-white"
            >
              Read documentation
              <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
        <div className="relative flex h-full min-h-[300px] items-center justify-center lg:min-h-0">
           <HeroGraphic className="absolute -top-1/4 left-1/2 h-auto w-[150%] max-w-none -translate-x-1/2 lg:relative lg:top-0 lg:left-0 lg:w-full lg:translate-x-0" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
