
import React, { useState } from 'react';
import { NAV_LINKS } from '../constants';
import { ArrowRightIcon } from './icons/ArrowRightIcon';
import { GoogleAILogo } from './icons/GoogleAILogo';

const CtaButton: React.FC = () => (
  <a
    href="#"
    className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md bg-gradient-to-r from-blue-500 to-purple-600 px-4 py-2 text-sm font-medium text-white transition-all hover:opacity-90"
  >
    Get API key in AI Studio
    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
  </a>
);

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-800 bg-[#131314]/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <a href="#" className="flex items-center gap-2 text-lg font-semibold text-neutral-100">
            <GoogleAILogo className="h-6 w-auto" />
          </a>
          <nav className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-medium text-neutral-400 hover:text-neutral-100">
                {link.name}
              </a>
            ))}
          </nav>
        </div>
        <div className="hidden items-center gap-4 md:flex">
          <CtaButton />
        </div>
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="inline-flex items-center justify-center rounded-md p-2 text-neutral-400 hover:bg-neutral-800 hover:text-neutral-100"
          >
            <span className="sr-only">Open main menu</span>
            {isMenuOpen ? (
              <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="space-y-1 px-2 pb-3 pt-2 sm:px-3">
            {NAV_LINKS.map((link) => (
              <a key={link.name} href={link.href} className="block rounded-md px-3 py-2 text-base font-medium text-neutral-400 hover:bg-neutral-800 hover:text-neutral-100">
                {link.name}
              </a>
            ))}
          </div>
          <div className="border-t border-neutral-800 px-4 py-3">
             <CtaButton />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
