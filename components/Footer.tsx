import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Map, Heart } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string, section?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-stone-900 text-stone-400 py-16">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h3 className="text-2xl font-serif text-white font-bold mb-6 flex items-center gap-2">
              Namaste<span className="text-amber-500">India</span>
          </h3>
          <p className="max-w-md mb-8 leading-relaxed">
            We are dedicated to showing you the true colors of India. Combining modern technology with ancient heritage to craft unforgettable journeys.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-stone-800 flex items-center justify-center hover:bg-amber-600 hover:text-white transition-all"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
          <ul className="space-y-4 cursor-pointer">
            <li><button onClick={() => onNavigate('about')} className="hover:text-amber-500 transition-colors">About Us</button></li>
            <li><button onClick={() => onNavigate('home', 'destinations')} className="hover:text-amber-500 transition-colors">Destinations</button></li>
            <li><button onClick={() => onNavigate('home', 'planner')} className="hover:text-amber-500 transition-colors">AI Travel Planner</button></li>
            <li><button onClick={() => onNavigate('privacy')} className="hover:text-amber-500 transition-colors">Privacy Policy</button></li>
            <li><button onClick={() => onNavigate('terms')} className="hover:text-amber-500 transition-colors">Terms & Conditions</button></li>
            <li><button onClick={() => onNavigate('disclaimer')} className="hover:text-amber-500 transition-colors">Disclaimer</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact</h4>
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-amber-500" />
              <span className="break-all">indiatouristplaceskha@gmail.com</span>
            </li>
            <li className="flex items-center gap-3">
              <Map className="w-5 h-5 text-amber-500" />
              <span>Chatrapati Sambhajinagar, Maharashtra, India</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} Namaste India. All rights reserved.</p>
          <p className="flex items-center gap-1 mt-4 md:mt-0">Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> in India</p>
      </div>
    </footer>
  );
};