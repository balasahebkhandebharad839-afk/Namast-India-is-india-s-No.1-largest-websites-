import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { Destination } from '../types';

interface DestinationCardProps {
  destination: Destination;
  onExplore: (name: string) => void;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination, onExplore }) => {
  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 ease-out border border-stone-100">
      {/* Image Container */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={`https://picsum.photos/seed/${destination.imageSeed}/800/600`}
          alt={destination.name}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-stone-800 text-xs font-bold rounded-full uppercase tracking-wider">
          {destination.category}
        </div>
        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 text-amber-600 mb-2">
          <MapPin className="w-4 h-4" />
          <span className="text-sm font-medium">{destination.location}</span>
        </div>
        
        <h3 className="text-2xl font-serif font-bold text-stone-900 mb-3 group-hover:text-amber-700 transition-colors">
          {destination.name}
        </h3>
        
        <p className="text-stone-500 text-sm leading-relaxed mb-6 line-clamp-3">
          {destination.description}
        </p>

        <button 
          onClick={() => onExplore(destination.name)}
          className="w-full py-3 flex items-center justify-center gap-2 rounded-xl bg-stone-100 text-stone-900 font-semibold group-hover:bg-amber-600 group-hover:text-white transition-all duration-300"
        >
          Ask AI Guide
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};