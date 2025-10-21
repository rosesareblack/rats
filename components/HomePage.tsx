import React, { useState, useEffect, useRef } from 'react';
import PromptInput from './PromptInput';
import Gallery from './Gallery';
import ChatView from './ChatView';

const HomePage: React.FC = () => {
  const [greetingText, setGreetingText] = useState('');
  const [activePrompt, setActivePrompt] = useState<string>('');
  const promptInputRef = useRef<HTMLInputElement>(null);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };
  
  const fullGreeting = `${getGreeting()}! How can I help you today?`;

  useEffect(() => {
    const interval = 50; // typing speed
    if (greetingText.length < fullGreeting.length) {
      const timer = setTimeout(() => {
        setGreetingText(fullGreeting.slice(0, greetingText.length + 1));
      }, interval);
      return () => clearTimeout(timer);
    }
  }, [greetingText, fullGreeting]);

  useEffect(() => {
    promptInputRef.current?.focus();
  }, []);
  
  const handlePromptSubmit = (prompt: string) => {
    setActivePrompt(prompt);
  };

  if (activePrompt) {
    return <ChatView initialPrompt={activePrompt} />;
  }

  return (
    <div className="home-page flex h-full flex-1 flex-col items-center justify-center px-4">
      <div className="home-container relative flex w-full max-w-3xl flex-grow flex-col justify-center text-center">
        <div className="greeting mb-8 flex items-center justify-center gap-2 text-3xl font-bold text-neutral-100 md:text-5xl">
          <span>{greetingText}</span>
          <span className="h-8 w-2 animate-pulse rounded-full bg-blue-500 md:h-12 md:w-3" />
        </div>
        <PromptInput ref={promptInputRef} onSubmit={handlePromptSubmit} />
      </div>
      <div className="mx-auto w-full max-w-6xl pb-16">
        <Gallery onPromptSelect={handlePromptSubmit} />
      </div>
    </div>
  );
};

export default HomePage;