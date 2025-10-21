
import React from 'react';
import { CheckIcon } from './components/icons/CheckIcon';
import { PythonIcon } from './components/icons/PythonIcon';
import { NodeIcon } from './components/icons/NodeIcon';
import { GoIcon } from './components/icons/GoIcon';
import { SwiftIcon } from './components/icons/SwiftIcon';

export const NAV_LINKS = [
  { name: 'Overview', href: '#' },
  { name: 'Models', href: '#' },
  { name: 'Safety', href: '#' },
  { name: 'Products', href: '#' },
  { name: 'Documentation', href: '#' },
];

export const MODELS = [
  {
    name: 'Gemini Pro',
    description: 'Our most capable model for a wide range of text and image understanding tasks.',
    features: ['Advanced reasoning', 'Multilingual', 'Long context'],
  },
  {
    name: 'Gemini Pro Vision',
    description: 'The first multimodal model in the Gemini family, for understanding text, images, and video.',
    features: ['Image & video understanding', 'Cross-modal reasoning', 'Process any visual input'],
  },
  {
    name: 'Gemma',
    description: 'Our new family of lightweight, open models.',
    features: ['Open models', 'Runs anywhere', 'Responsible by design'],
  },
];

export const DEVELOPER_TOOLS = {
  aiStudio: {
    title: 'Google AI Studio',
    description: 'A free, web-based tool for developers to prototype and build generative AI applications.',
    image: 'https://picsum.photos/seed/ai-studio/800/600',
  },
  sdks: {
    title: 'SDKs for your favorite language',
    description: 'The Gemini API can be called from any language. Our SDKs for Python, Go, Node.js, and Swift simplify development.',
    items: [
      { name: 'Python', icon: React.createElement(PythonIcon) },
      { name: 'Node.js', icon: React.createElement(NodeIcon) },
      { name: 'Go', icon: React.createElement(GoIcon) },
      { name: 'Swift', icon: React.createElement(SwiftIcon) },
    ],
  },
};

export const FOOTER_LINKS = {
    Products: ['Gemini', 'Gemma', 'LearnLM', 'Project IDX', 'Responsible AI'],
    Developers: ['Documentation', 'Google AI Studio', 'Google for Developers', 'Google Cloud'],
    Company: ['About', 'Blog', 'Careers', 'In the news', 'Google'],
    Policies: ['Terms of service', 'Privacy Policy', 'Report a concern']
};
