
import React from 'react';
import { FOOTER_LINKS } from '../constants';
import { GoogleAILogo } from './icons/GoogleAILogo';
import { TwitterIcon } from './icons/TwitterIcon';
import { YoutubeIcon } from './icons/YoutubeIcon';
import { GithubIcon } from './icons/GithubIcon';
import { DiscordIcon } from './icons/DiscordIcon';

const Socials: React.FC = () => (
    <div className="flex items-center gap-4">
        <a href="#" className="text-neutral-500 hover:text-neutral-300"><TwitterIcon /></a>
        <a href="#" className="text-neutral-500 hover:text-neutral-300"><YoutubeIcon /></a>
        <a href="#" className="text-neutral-500 hover:text-neutral-300"><GithubIcon /></a>
        <a href="#" className="text-neutral-500 hover:text-neutral-300"><DiscordIcon /></a>
    </div>
);


const Footer: React.FC = () => {
  return (
    <footer className="border-t border-neutral-800 bg-neutral-900">
      <div className="container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-6">
            <div className="col-span-2 md:col-span-4 lg:col-span-2">
                <GoogleAILogo className="h-7 w-auto" />
            </div>
            {Object.entries(FOOTER_LINKS).map(([category, links]) => (
                <div key={category}>
                    <h3 className="text-sm font-semibold text-neutral-200">{category}</h3>
                    <ul className="mt-4 space-y-3">
                        {links.map(link => (
                            <li key={link}>
                                <a href="#" className="text-sm text-neutral-400 hover:text-neutral-200">
                                    {link}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between border-t border-neutral-800 pt-8 sm:flex-row">
            <div className="flex items-center gap-4">
                <a href="#" className="text-lg font-semibold text-neutral-100">Google</a>
                 <div className="flex items-center gap-4 text-sm text-neutral-400">
                    <a href="#" className="hover:text-neutral-200">Help</a>
                    <a href="#" className="hover:text-neutral-200">Privacy</a>
                    <a href="#" className="hover:text-neutral-200">Terms</a>
                 </div>
            </div>
            <Socials />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
