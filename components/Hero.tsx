import React from 'react';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-codexa-black">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-codexa-purple/20 rounded-full blur-[180px] -translate-y-1/2 translate-x-1/2 animate-pulse-slow mix-blend-screen"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-codexa-accent/10 rounded-full blur-[150px] translate-y-1/3 -translate-x-1/3 mix-blend-screen"></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-noise opacity-30 pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:6rem_6rem] [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col justify-center h-full min-h-[80vh]">
        <div className="max-w-[90vw] mx-auto">
          <div className="animate-slide-up opacity-0" style={{ animationDelay: '0.1s' }}>
             <span className="text-codexa-accent font-mono text-sm tracking-[0.3em] uppercase mb-4 block">Digital Creative Agency</span>
          </div>
          
          <h1 className="font-display font-black text-[13vw] leading-[0.8] tracking-tighter text-white uppercase mix-blend-normal mb-8 animate-slide-up opacity-0" style={{ animationDelay: '0.2s' }}>
            We Design <br />
            <span className="text-outline text-outline-hover transition-all duration-500 cursor-default">The Future</span>
          </h1>
          
          <div className="flex flex-col md:flex-row items-start justify-between mt-12 gap-12 border-t border-white/10 pt-12 animate-slide-up opacity-0" style={{ animationDelay: '0.4s' }}>
            <div className="max-w-xl">
              <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed">
                Merging <span className="text-white font-medium">strategic thinking</span> with <span className="text-codexa-accent">radical aesthetics</span> to build brands that dominate their market.
              </p>
            </div>
            
            <div className="flex items-center gap-6">
               <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center animate-spin-slow">
                 <ArrowDown className="text-codexa-accent animate-bounce" />
               </div>
               <span className="text-xs font-bold tracking-widest uppercase text-gray-500">Scroll Down</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};