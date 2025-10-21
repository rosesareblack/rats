
import React from 'react';
import { DEVELOPER_TOOLS } from '../constants';
import { ArrowRightIcon } from './icons/ArrowRightIcon';

const DeveloperSection: React.FC = () => {
  return (
    <section className="py-20 sm:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-neutral-100 sm:text-5xl">
            Built for developers
          </h2>
          <p className="mt-6 text-lg text-neutral-400">
            Google AI Studio makes it easy to prototype and build with the Gemini API, and SDKs help you bring your ideas to production.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-none grid-cols-1 gap-8 lg:grid-cols-2">
          {/* AI Studio Card */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/50">
            <div className="p-8">
              <h3 className="text-2xl font-semibold text-neutral-100">{DEVELOPER_TOOLS.aiStudio.title}</h3>
              <p className="mt-2 text-neutral-400">{DEVELOPER_TOOLS.aiStudio.description}</p>
              <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row">
                <a
                  href="#"
                  className="group inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-medium text-black transition-colors hover:bg-neutral-200"
                >
                  Try Google AI Studio
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#"
                  className="group inline-flex items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-medium text-neutral-300 transition-colors hover:text-white"
                >
                  Watch demo
                </a>
              </div>
            </div>
            <div className="mt-auto px-8 pb-8">
              <img src={DEVELOPER_TOOLS.aiStudio.image} alt="AI Studio screenshot" className="w-full rounded-lg object-cover" />
            </div>
          </div>
          {/* SDKs Card */}
          <div className="flex flex-col rounded-xl border border-neutral-800 bg-neutral-900/50 p-8">
            <h3 className="text-2xl font-semibold text-neutral-100">{DEVELOPER_TOOLS.sdks.title}</h3>
            <p className="mt-2 text-neutral-400">{DEVELOPER_TOOLS.sdks.description}</p>
            <div className="my-6 grid grid-cols-2 gap-4">
              {DEVELOPER_TOOLS.sdks.items.map((sdk) => (
                <div key={sdk.name} className="flex items-center gap-3 rounded-md bg-neutral-800/50 p-3">
                  <div className="flex h-8 w-8 items-center justify-center">{sdk.icon}</div>
                  <span className="font-medium text-neutral-200">{sdk.name}</span>
                </div>
              ))}
            </div>
            <div className="mt-auto">
              <a href="#" className="group inline-flex items-center gap-2 font-medium text-blue-400 hover:text-blue-300">
                View all SDKs
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeveloperSection;
