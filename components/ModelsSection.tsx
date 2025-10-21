
import React from 'react';
import { MODELS } from '../constants';
import { CheckIcon } from './icons/CheckIcon';
import { ArrowRightIcon } from './icons/ArrowRightIcon';

const ModelCard: React.FC<{ model: typeof MODELS[0] }> = ({ model }) => (
  <div className="flex h-full flex-col rounded-xl border border-neutral-800 bg-neutral-900/50 p-6">
    <h3 className="text-xl font-semibold text-neutral-100">{model.name}</h3>
    <p className="mt-2 text-neutral-400">{model.description}</p>
    <ul className="mt-6 space-y-3">
      {model.features.map((feature, index) => (
        <li key={index} className="flex items-center gap-3">
          <CheckIcon className="h-5 w-5 flex-shrink-0 text-blue-400" />
          <span className="text-neutral-300">{feature}</span>
        </li>
      ))}
    </ul>
    <div className="mt-auto pt-6">
      <a href="#" className="group inline-flex items-center gap-2 font-medium text-blue-400 hover:text-blue-300">
        Learn more
        <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </a>
    </div>
  </div>
);

const ModelsSection: React.FC = () => {
  return (
    <section className="bg-neutral-900 py-20 sm:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-neutral-100 sm:text-5xl">
            Models built for a new era
          </h2>
          <p className="mt-6 text-lg text-neutral-400">
            Access a family of models that are multimodal, optimized for different use cases, and built from the ground up to be the most capable and safest yet.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-none grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {MODELS.map((model) => (
            <ModelCard key={model.name} model={model} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ModelsSection;
