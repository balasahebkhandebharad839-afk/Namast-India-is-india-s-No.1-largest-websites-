import React, { useState, useEffect } from 'react';
import { Compass, Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (view: string, section?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view: string, section?: string) => {
    onNavigate(view, section);
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-lg py-3 text-stone-800'
          : 'bg-stone-900/80 backdrop-blur-md py-5 text-white' 
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-2 cursor-pointer group min-w-fit"
        >
          <div className={`p-2 rounded-full transition-colors ${isScrolled ? 'bg-amber-100 text-amber-600' : 'bg-white/20 text-white'}`}>
            <Compass className="w-6 h-6" />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight group-hover:text-amber-500 transition-colors">
            Namaste<span className={isScrolled ? 'text-amber-600' : 'text-amber-300'}>India</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10 font-medium">
          <button onClick={() => handleNavClick('home')} className="hover:text-amber-500 transition-colors whitespace-nowrap">Home</button>
          <button onClick={() => handleNavClick('about')} className="hover:text-amber-500 transition-colors whitespace-nowrap">About Us</button>
          <button onClick={() => handleNavClick('home', 'destinations')} className="hover:text-amber-500 transition-colors whitespace-nowrap">Destinations</button>
          <button onClick={() => handleNavClick('home', 'planner')} className="hover:text-amber-500 transition-colors whitespace-nowrap">AI Planner</button>
          <button onClick={() => handleNavClick('contact')} className="hover:text-amber-500 transition-colors whitespace-nowrap">Contact Us</button>
          <button className={`px-6 py-2.5 rounded-full font-semibold transition-all whitespace-nowrap ml-2 ${
             isScrolled 
             ? 'bg-stone-900 text-white hover:bg-amber-600' 
             : 'bg-white text-stone-900 hover:bg-amber-400 hover:text-stone-900'
          }`}>
            Book Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white text-stone-900 shadow-xl p-6 flex flex-col gap-4 animate-fade-in-down border-t border-stone-100">
          <button className="text-left text-lg font-medium hover:text-amber-600 transition-colors" onClick={() => handleNavClick('home')}>Home</button>
          <button className="text-left text-lg font-medium hover:text-amber-600 transition-colors" onClick={() => handleNavClick('about')}>About Us</button>
          <button className="text-left text-lg font-medium hover:text-amber-600 transition-colors" onClick={() => handleNavClick('home', 'destinations')}>Destinations</button>
          <button className="text-left text-lg font-medium hover:text-amber-600 transition-colors" onClick={() => handleNavClick('home', 'planner')}>AI Planner</button>
          <button className="text-left text-lg font-medium hover:text-amber-600 transition-colors" onClick={() => handleNavClick('contact')}>Contact Us</button>
        </div>
      )}
    </nav>
  );
};