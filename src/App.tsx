import React from 'react';
import { HeroScrub } from './components/HeroScrub';
import { SelectedWorks } from './components/SelectedWorks';
import { TechnicalArsenal } from './components/TechnicalArsenal';
import { MyJourney } from './components/MyJourney';
import { ContactSection } from './components/ContactSection';
import { FloatingDock } from './components/FloatingDock';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <main>
        <HeroScrub />
        <SelectedWorks />
        <TechnicalArsenal />
        <MyJourney />
        <ContactSection />
      </main>
      <FloatingDock />
    </div>
  );
};

export default App;
