import React from 'react';

interface MarqueeProps {
  items: string[];
  direction?: 'left' | 'right';
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({ items, direction = 'left', className = '' }) => {
  return (
    <div className={`relative flex overflow-hidden py-10 bg-codexa-black border-y border-white/5 ${className}`}>
      <div className={`flex whitespace-nowrap ${direction === 'left' ? 'animate-marquee' : 'animate-marquee-reverse'}`}>
        {[...items, ...items, ...items, ...items].map((item, index) => (
          <span 
            key={index} 
            className="text-6xl md:text-8xl font-display font-black uppercase mx-8 text-outline hover:text-codexa-accent transition-colors duration-300 select-none"
          >
            {item} <span className="text-codexa-accent mx-4">•</span>
          </span>
        ))}
      </div>
      <div className={`absolute top-0 flex whitespace-nowrap ${direction === 'left' ? 'animate-marquee2' : 'animate-marquee2-reverse'}`}>
         {/* Tailwind animation util handles the duplication via infinite loop, but duplicative logic above ensures smoothness. 
             Ideally we duplicate the content enough to fill screen + scroll. */}
      </div>
    </div>
  );
};