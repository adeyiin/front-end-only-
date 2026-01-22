import React, { useState } from 'react';
import { Button } from './ui/Button';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for reaching out! We will get back to you soon.');
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-32 bg-codexa-black relative border-t border-white/10">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-20">
          <h2 className="font-display text-6xl md:text-8xl font-black uppercase mb-6">
            Let's <span className="text-codexa-accent">Talk</span>
          </h2>
          <p className="text-xl text-gray-400">Have a project in mind? We'd love to hear about it.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="group relative">
              <input 
                type="text" 
                required
                value={formState.name}
                onChange={(e) => setFormState({...formState, name: e.target.value})}
                className="w-full bg-transparent border-b-2 border-white/20 py-4 text-2xl font-display font-bold text-white focus:outline-none focus:border-codexa-accent transition-colors placeholder-transparent peer"
                placeholder="Name"
                id="name"
              />
              <label htmlFor="name" className="absolute left-0 top-4 text-xl text-gray-500 transition-all duration-300 peer-focus:-top-6 peer-focus:text-xs peer-focus:text-codexa-accent peer-focus:tracking-widest peer-placeholder-shown:top-4 peer-valid:-top-6 peer-valid:text-xs peer-valid:text-codexa-accent peer-valid:tracking-widest uppercase">
                Your Name
              </label>
            </div>

            <div className="group relative">
              <input 
                type="email" 
                required
                value={formState.email}
                onChange={(e) => setFormState({...formState, email: e.target.value})}
                className="w-full bg-transparent border-b-2 border-white/20 py-4 text-2xl font-display font-bold text-white focus:outline-none focus:border-codexa-accent transition-colors placeholder-transparent peer"
                placeholder="Email"
                id="email"
              />
              <label htmlFor="email" className="absolute left-0 top-4 text-xl text-gray-500 transition-all duration-300 peer-focus:-top-6 peer-focus:text-xs peer-focus:text-codexa-accent peer-focus:tracking-widest peer-placeholder-shown:top-4 peer-valid:-top-6 peer-valid:text-xs peer-valid:text-codexa-accent peer-valid:tracking-widest uppercase">
                Your Email
              </label>
            </div>
          </div>

          <div className="group relative">
            <textarea 
              rows={1}
              required
              value={formState.message}
              onChange={(e) => setFormState({...formState, message: e.target.value})}
              className="w-full bg-transparent border-b-2 border-white/20 py-4 text-2xl font-display font-bold text-white focus:outline-none focus:border-codexa-accent transition-colors placeholder-transparent peer resize-none"
              placeholder="Message"
              id="message"
              style={{ minHeight: '80px' }}
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = target.scrollHeight + 'px';
              }}
            ></textarea>
            <label htmlFor="message" className="absolute left-0 top-4 text-xl text-gray-500 transition-all duration-300 peer-focus:-top-6 peer-focus:text-xs peer-focus:text-codexa-accent peer-focus:tracking-widest peer-placeholder-shown:top-4 peer-valid:-top-6 peer-valid:text-xs peer-valid:text-codexa-accent peer-valid:tracking-widest uppercase">
              Tell us about your vision
            </label>
          </div>

          <div className="pt-10 flex justify-center">
            <Button type="submit" variant="primary" size="lg" className="w-full md:w-auto px-16 py-6 text-xl">
              Send Inquiry
            </Button>
          </div>
        </form>
        
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-center border-t border-white/10 pt-12">
            <div>
                <h4 className="text-codexa-accent font-mono uppercase text-xs tracking-widest mb-4">Email</h4>
                <a href="mailto:hello@codexa.com" className="text-xl font-bold hover:text-gray-400 transition-colors">hello@codexa.com</a>
            </div>
            <div>
                <h4 className="text-codexa-accent font-mono uppercase text-xs tracking-widest mb-4">Phone</h4>
                <a href="tel:+15550000000" className="text-xl font-bold hover:text-gray-400 transition-colors">+1 (555) 000-0000</a>
            </div>
            <div>
                <h4 className="text-codexa-accent font-mono uppercase text-xs tracking-widest mb-4">Location</h4>
                <p className="text-xl font-bold">New York, NY</p>
            </div>
        </div>
      </div>
    </section>
  );
};