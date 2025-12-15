import React from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 transform scale-105"
        style={{
          backgroundImage: 'url("https://picsum.photos/id/1015/2500/1667")', // Scenic river/valley
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-stone-900/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-200 mb-6 animate-fade-in-up">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium tracking-wide uppercase">Discover the Soul of Asia</span>
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight drop-shadow-lg font-serif">
          Incredible <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-600">India</span>
        </h1>
        <p className="text-lg md:text-xl text-stone-200 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
          From the snowy peaks of the Himalayas to the tropical greenery of Kerala. 
          Experience a tapestry of culture, spirituality, and breathtaking landscapes.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a 
            href="#planner"
            className="px-8 py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-full font-semibold transition-all shadow-lg shadow-amber-900/20 transform hover:-translate-y-1 w-full sm:w-auto"
          >
            Plan Your Trip
          </a>
          <a 
            href="#destinations"
            className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-full font-semibold transition-all w-full sm:w-auto"
          >
            Explore Places
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50">
        <ChevronDown className="w-8 h-8" />
      </div>
    </section>
  );
};