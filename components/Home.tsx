import React, { useState } from 'react';
import { Hero } from './Hero';
import { DestinationCard } from './DestinationCard';
import { AITravelGuide } from './AITravelGuide';
import { AdSpace } from './AdSpace';
import { POPULAR_DESTINATIONS } from '../constants';

interface HomeProps {
  onNavigate: (view: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const [aiQuery, setAiQuery] = useState<string>('');

  const handleExplore = (destinationName: string) => {
    setAiQuery(destinationName);
  };

  return (
    <>
      <Hero />

      {/* Top Banner Ad */}
      <div className="container mx-auto px-6">
        <AdSpace label="Google AdSense Banner" />
      </div>

      {/* Featured Destinations Section */}
      <section id="destinations" className="py-20 md:py-32 bg-stone-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <span className="text-amber-600 font-bold tracking-widest uppercase text-sm mb-3 block">Explore India</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-6">Popular Destinations</h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-6"></div>
            <p className="text-stone-600 text-lg">
              Discover the hidden jewels and famous landmarks that make India a traveler's paradise. 
              From the royal palaces of Rajasthan to the serene backwaters of Kerala.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {POPULAR_DESTINATIONS.map((dest) => (
              <DestinationCard 
                key={dest.id} 
                destination={dest} 
                onExplore={handleExplore}
              />
            ))}
          </div>

          {/* Adsterra/Middle Ad Space */}
          <AdSpace label="Adsterra Native / Banner" className="mt-16" />
        </div>
      </section>

      {/* Parallax Break Section */}
      <section className="relative py-32 bg-fixed bg-cover bg-center" style={{ backgroundImage: 'url("https://picsum.photos/seed/99/1920/1080")' }}>
        <div className="absolute inset-0 bg-stone-900/60" />
        <div className="container mx-auto px-6 relative z-10 text-center text-white">
          <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8">Adventure Awaits</h2>
          <p className="text-xl md:text-2xl text-stone-200 mb-10 max-w-2xl mx-auto">
            "To travel is to discover that everyone is wrong about other countries."
          </p>
          <button 
              onClick={() => {
                  const el = document.getElementById('planner');
                  if(el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-10 py-4 bg-white text-stone-900 rounded-full font-bold hover:bg-amber-400 transition-colors shadow-2xl"
          >
            Start Planning
          </button>
        </div>
      </section>

      {/* AI Section */}
      <AITravelGuide initialQuery={aiQuery} />

      {/* Bottom Ad Space */}
      <div className="container mx-auto px-6">
         <AdSpace label="Google AdSense Banner" />
      </div>

      {/* Gallery */}
      <section id="gallery" className="py-20 bg-white">
          <div className="container mx-auto px-6">
              <div className="flex justify-between items-end mb-12">
                   <div>
                      <h2 className="text-3xl font-serif font-bold text-stone-900">Traveler's Gallery</h2>
                      <p className="text-stone-500 mt-2">Captured moments from across the subcontinent</p>
                   </div>
                   <button className="hidden md:block text-amber-600 font-semibold hover:text-amber-700">View All Photos</button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-96 md:h-[600px]">
                  <div className="col-span-2 row-span-2 relative group overflow-hidden rounded-2xl">
                      <img src="https://picsum.photos/seed/201/800/800" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Gallery 1" />
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                  </div>
                  <div className="relative group overflow-hidden rounded-2xl">
                       <img src="https://picsum.photos/seed/202/400/400" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Gallery 2" />
                  </div>
                  <div className="relative group overflow-hidden rounded-2xl">
                       <img src="https://picsum.photos/seed/203/400/400" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Gallery 3" />
                  </div>
                  <div className="relative group overflow-hidden rounded-2xl">
                       <img src="https://picsum.photos/seed/204/400/400" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Gallery 4" />
                  </div>
                  <div className="relative group overflow-hidden rounded-2xl">
                       <img src="https://picsum.photos/seed/205/400/400" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Gallery 5" />
                  </div>
              </div>
          </div>
      </section>
    </>
  );
};