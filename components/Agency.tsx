import React from 'react';

export const Agency: React.FC = () => {
  return (
    <section id="agency" className="py-32 bg-codexa-lightGray text-white relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] border border-white/5 rounded-full opacity-30 pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] border border-white/5 rounded-full opacity-30 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="font-display text-5xl md:text-7xl font-bold uppercase mb-10 leading-tight">
              We are the <br />
              <span className="text-codexa-accent">Outliers.</span>
            </h2>
            <div className="space-y-8 text-lg md:text-xl text-gray-400 font-light leading-relaxed">
              <p>
                Codexa isn't just an agency; it's a collective of visionaries, rule-breakers, and technical wizards. We believe that true innovation happens at the edge of comfort.
              </p>
              <p>
                Founded in 2014, we've spent a decade redefining what's possible in the digital space, helping ambitious brands turn abstract ideas into market-shaping realities.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-10 mt-16">
              <div>
                <span className="block font-display text-6xl font-bold text-white mb-2">10<span className="text-codexa-accent">+</span></span>
                <span className="text-sm font-mono uppercase tracking-widest text-gray-500">Years Experience</span>
              </div>
              <div>
                <span className="block font-display text-6xl font-bold text-white mb-2">50<span className="text-codexa-accent">+</span></span>
                <span className="text-sm font-mono uppercase tracking-widest text-gray-500">Global Awards</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
             <div className="aspect-square bg-codexa-black overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
               <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop" alt="Team" className="w-full h-full object-cover opacity-80" />
               <div className="absolute inset-0 bg-gradient-to-tr from-codexa-black via-transparent to-transparent"></div>
               
               <div className="absolute bottom-10 left-10">
                  <p className="font-display text-3xl font-bold text-white max-w-xs uppercase leading-none">
                    Strategy <br/> meets <br/> Soul
                  </p>
               </div>
             </div>
             
             {/* Decorative element */}
             <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-codexa-accent rounded-full blur-[80px] opacity-50"></div>
          </div>
        </div>
      </div>
    </section>
  );
};