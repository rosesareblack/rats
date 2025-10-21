
import React from 'react';
import { ArrowRightIcon } from './icons/ArrowRightIcon';

const CtaSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-neutral-100 sm:text-5xl">
            Ready to build?
          </h2>
          <div className="mt-10 flex justify-center">
            <a
              href="#"
              className="group inline-flex items-center justify-center gap-2 rounded-md bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 text-base font-medium text-white transition-all hover:opacity-90"
            >
              Get API key in AI Studio
              <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
