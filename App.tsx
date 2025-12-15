import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Legal } from './components/Legal';

type View = 'home' | 'about' | 'contact' | 'privacy' | 'terms' | 'disclaimer';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');

  const handleNavigate = (view: string, section?: string) => {
    setCurrentView(view as View);
    window.scrollTo(0, 0);

    if (view === 'home' && section) {
        // Wait for render
        setTimeout(() => {
            const element = document.getElementById(section);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }, 100);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar onNavigate={handleNavigate} />
      
      <main className="flex-grow">
        {currentView === 'home' && <Home onNavigate={handleNavigate} />}
        {currentView === 'about' && <About />}
        {currentView === 'contact' && <Contact />}
        {currentView === 'privacy' && <Legal type="privacy" />}
        {currentView === 'terms' && <Legal type="terms" />}
        {currentView === 'disclaimer' && <Legal type="disclaimer" />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;