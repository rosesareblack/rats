import React from 'react';

const GALLERY_ITEMS = [
  { title: 'Write a poem', description: 'about the sound of a distant train.' },
  { title: 'Create a recipe', description: 'for a vegan chocolate avocado mousse.' },
  { title: 'Explain a concept', description: 'like quantum computing in simple terms.' },
  { title: 'Draft an email', description: 'to a potential client for a new project.' },
];

interface GalleryCardProps {
  item: typeof GALLERY_ITEMS[0];
  onPromptSelect: (prompt: string) => void;
}

const GalleryCard: React.FC<GalleryCardProps> = ({ item, onPromptSelect }) => (
  <div 
    onClick={() => onPromptSelect(`${item.title} ${item.description}`)}
    className="cursor-pointer rounded-lg border border-neutral-800 bg-neutral-900/50 p-4 transition-colors hover:bg-neutral-800/60"
    role="button"
    tabIndex={0}
    onKeyDown={(e) => e.key === 'Enter' && onPromptSelect(`${item.title} ${item.description}`)}
  >
    <h3 className="font-semibold text-neutral-200">{item.title}</h3>
    <p className="text-sm text-neutral-400">{item.description}</p>
  </div>
);


interface GalleryProps {
  onPromptSelect: (prompt: string) => void;
}

const Gallery: React.FC<GalleryProps> = ({ onPromptSelect }) => {
  return (
    <div className="mt-16">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
        {GALLERY_ITEMS.map((item) => (
          <GalleryCard key={item.title} item={item} onPromptSelect={onPromptSelect} />
        ))}
      </div>
    </div>
  );
};

export default Gallery;