import React, { useState, forwardRef } from 'react';
import { ArrowRightIcon } from './icons/ArrowRightIcon';

interface PromptInputProps {
  onSubmit: (prompt: string) => void;
  disabled?: boolean;
}

const PromptInput = forwardRef<HTMLInputElement, PromptInputProps>(({ onSubmit, disabled = false }, ref) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !disabled) {
      onSubmit(prompt.trim());
      setPrompt('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full">
      <input
        ref={ref}
        type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter a prompt here"
        disabled={disabled}
        className="w-full rounded-full border border-neutral-700 bg-neutral-800/50 py-3 pl-6 pr-14 text-base text-neutral-200 placeholder-neutral-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={!prompt.trim() || disabled}
        className="absolute inset-y-0 right-0 m-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-blue-500 text-white transition-opacity hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
        aria-label="Submit prompt"
      >
        <ArrowRightIcon className="h-5 w-5" />
      </button>
    </form>
  );
});

export default PromptInput;