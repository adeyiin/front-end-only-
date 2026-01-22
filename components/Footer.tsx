import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-codexa-black pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start mb-20 gap-16">
          <div className="max-w-md">
            <h2 className="font-display text-5xl font-black tracking-tighter mb-8 text-white">
              CODEXA<span className="text-codexa-accent">.</span>
            </h2>
            <p className="text-gray-500 text-lg">
              We create digital experiences that blend creativity and technology. Elevating brands through bold design and strategic innovation.
            </p>
          </div>
          
          <div className="flex gap-16 flex-wrap">
            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-[0.2em] text-codexa-accent">Sitemap</h4>
              <ul className="space-y-4 text-gray-400 font-medium">
                <li><a href="#" className="hover:text-white transition-colors block hover:translate-x-2 duration-300">Home</a></li>
                <li><a href="#services" className="hover:text-white transition-colors block hover:translate-x-2 duration-300">Services</a></li>
                <li><a href="#work" className="hover:text-white transition-colors block hover:translate-x-2 duration-300">Work</a></li>
                <li><a href="#agency" className="hover:text-white transition-colors block hover:translate-x-2 duration-300">Agency</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-[0.2em] text-codexa-accent">Socials</h4>
              <ul className="space-y-4 text-gray-400 font-medium">
                <li><a href="#" className="hover:text-white transition-colors block hover:translate-x-2 duration-300">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors block hover:translate-x-2 duration-300">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors block hover:translate-x-2 duration-300">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition-colors block hover:translate-x-2 duration-300">Behance</a></li>
              </ul>
            </div>
             <div>
              <h4 className="font-bold mb-6 uppercase text-xs tracking-[0.2em] text-codexa-accent">Legal</h4>
              <ul className="space-y-4 text-gray-400 font-medium">
                <li><a href="#" className="hover:text-white transition-colors block hover:translate-x-2 duration-300">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors block hover:translate-x-2 duration-300">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors block hover:translate-x-2 duration-300">Cookies</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm text-gray-600 font-mono uppercase tracking-wider">
          <p>&copy; 2024 Codexa Agency. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Designed & Built by Codexa</p>
        </div>
      </div>
    </footer>
  );
};