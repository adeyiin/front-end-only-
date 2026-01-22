import React from 'react';
import { Project } from '../types';

const projects: Project[] = [
  {
    id: '1',
    title: 'Neon Horizon',
    category: 'Web Experience',
    year: '2024',
    imageUrl: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'Apex Fitness',
    category: 'Rebranding',
    year: '2023',
    imageUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: '3',
    title: 'Future Finance',
    category: 'App Development',
    year: '2024',
    imageUrl: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2664&auto=format&fit=crop'
  },
  {
    id: '4',
    title: 'Urban Architect',
    category: 'Digital Strategy',
    year: '2023',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop'
  }
];

export const Portfolio: React.FC = () => {
  return (
    <section id="work" className="py-32 bg-codexa-black text-white relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-32">
          <span className="text-codexa-accent font-mono uppercase tracking-[0.2em] mb-4">Selected Works</span>
          <h2 className="font-display text-6xl md:text-9xl font-black uppercase tracking-tighter">
            Featured <br /><span className="text-outline">Projects</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className={`group cursor-pointer ${index % 2 !== 0 ? 'md:mt-32' : ''}`}
            >
              <div className="relative overflow-hidden aspect-[3/4] mb-8">
                <div className="absolute inset-0 bg-gray-800 animate-pulse"></div>
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110 opacity-60 group-hover:opacity-100 grayscale group-hover:grayscale-0"
                />
                
                {/* Hover Overlay Info */}
                <div className="absolute inset-0 flex flex-col justify-end p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-black/80 to-transparent">
                    <span className="text-codexa-accent font-mono text-sm tracking-widest uppercase mb-2">View Case Study</span>
                </div>
              </div>
              
              <div className="flex flex-col border-l-2 border-white/10 pl-6 group-hover:border-codexa-accent transition-colors duration-300">
                <div className="flex justify-between items-baseline mb-2">
                   <h3 className="font-display text-4xl font-bold uppercase group-hover:text-codexa-accent transition-colors">
                     {project.title}
                   </h3>
                   <span className="font-mono text-gray-500 text-sm">/ {project.year}</span>
                </div>
                <p className="text-gray-400 text-lg uppercase tracking-wide">
                  {project.category}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-32 text-center">
            <a href="#" className="inline-block border-b border-white pb-1 text-xl uppercase tracking-widest hover:text-codexa-accent hover:border-codexa-accent transition-colors">
                View All Projects
            </a>
        </div>
      </div>
    </section>
  );
};