import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    id: '01',
    title: 'Brand Strategy',
    description: 'We dig deep to find the soul of your brand, crafting a voice and visual identity that cuts through the noise and connects on a human level.',
    icon: null,
    tags: ['Identity', 'Positioning', 'Tone of Voice']
  },
  {
    id: '02',
    title: 'Web Experience',
    description: 'Not just websites, but immersive digital worlds. We use the latest frameworks to build lightning-fast, responsive, and accessible web platforms.',
    icon: null,
    tags: ['React/Next.js', 'WebGL', 'E-Commerce']
  },
  {
    id: '03',
    title: 'Digital Marketing',
    description: 'Data-driven campaigns that convert. We analyze, optimize, and scale your reach across the channels that matter most to your audience.',
    icon: null,
    tags: ['SEO & SEM', 'Social Media', 'Analytics']
  },
  {
    id: '04',
    title: 'Product Design',
    description: 'User-centric UI/UX design that solves real problems. We prototype, test, and refine to ensure every interaction feels intuitive and seamless.',
    icon: null,
    tags: ['UX Research', 'UI Design', 'Prototyping']
  }
];

export const Services: React.FC = () => {
  const [activeService, setActiveService] = useState<string | null>(null);

  return (
    <section id="services" className="py-32 bg-codexa-dark relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 pb-8 border-b border-white/10">
          <h2 className="font-display text-6xl md:text-8xl font-bold uppercase tracking-tighter">
            Our <span className="text-codexa-accent">Expertise</span>
          </h2>
          <p className="text-gray-400 max-w-sm text-right mt-8 md:mt-0 font-mono text-sm uppercase tracking-wider">
            Comprehensive solutions for <br/>modern digital challenges
          </p>
        </div>

        <div className="flex flex-col">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="group border-b border-white/10 py-12 transition-all duration-500 hover:bg-white/5"
              onMouseEnter={() => setActiveService(service.id)}
              onMouseLeave={() => setActiveService(null)}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-8 md:gap-0">
                <div className="w-full md:w-1/4">
                  <span className="font-mono text-codexa-accent text-xl">{service.id}</span>
                </div>
                
                <div className="w-full md:w-2/4">
                  <h3 className="font-display text-4xl md:text-6xl font-bold uppercase mb-6 group-hover:text-codexa-accent transition-colors duration-300">
                    {service.title}
                  </h3>
                  <div className={`overflow-hidden transition-all duration-500 ease-in-out ${activeService === service.id ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0 md:opacity-100 md:max-h-0'}`}>
                    <p className="text-xl text-gray-300 leading-relaxed max-w-xl">
                      {service.description}
                    </p>
                    <div className="flex gap-4 mt-6">
                       {service.tags.map(tag => (
                         <span key={tag} className="text-xs border border-white/20 px-3 py-1 rounded-full text-gray-400 uppercase tracking-widest">
                           {tag}
                         </span>
                       ))}
                    </div>
                  </div>
                </div>

                <div className="w-full md:w-1/4 flex justify-end items-start">
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-codexa-accent group-hover:text-black group-hover:border-codexa-accent transition-all duration-300 transform group-hover:-rotate-45">
                    <ArrowUpRight size={24} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};