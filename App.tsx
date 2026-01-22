import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Agency } from './components/Agency';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="bg-codexa-black text-white min-h-screen selection:bg-codexa-accent selection:text-black">
      <Header />
      <main>
        <Hero />
        <Marquee 
          items={['Strategy', 'Design', 'Development', 'Marketing', 'Content']} 
          direction="left"
          className="border-b border-white/10"
        />
        <Services />
        <Marquee 
          items={['Innovation', 'Creativity', 'Technology', 'Results', 'Growth']} 
          direction="right" 
          className="border-y border-white/10 bg-codexa-dark"
        />
        <Portfolio />
        <Agency />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;