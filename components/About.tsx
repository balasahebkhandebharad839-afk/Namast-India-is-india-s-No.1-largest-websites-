import React from 'react';
import { Users, Globe, Heart } from 'lucide-react';
import { AdSpace } from './AdSpace';

export const About: React.FC = () => {
  return (
    <div className="pt-24 pb-16 bg-stone-50 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-8 text-center">About Namaste India</h1>
          
          {/* Top Ad */}
          <AdSpace label="Google AdSense Top" className="mb-8" />

          <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12">
             <div className="h-64 md:h-80 bg-cover bg-center" style={{backgroundImage: 'url("https://picsum.photos/seed/about/1200/600")'}}>
                <div className="w-full h-full bg-black/40 flex items-center justify-center">
                    <p className="text-white text-2xl font-serif italic text-center px-4">"India is not just a place, it is an emotion."</p>
                </div>
             </div>
             <div className="p-8 md:p-12">
                <p className="text-lg text-stone-700 leading-relaxed mb-6">
                    Welcome to <strong>Namaste India</strong>, your ultimate digital companion for exploring the incredible subcontinent. 
                    We are dedicated to showcasing the majestic beauty, rich heritage, and vibrant culture of India to the world.
                </p>
                <p className="text-lg text-stone-700 leading-relaxed mb-6">
                    From the snow-capped Himalayas in the north to the sun-kissed beaches of the south, India offers a myriad of experiences. 
                    Our mission is to help you navigate this vast land with ease, providing you with AI-powered travel planning, 
                    curated destination guides, and essential information to make your journey unforgettable.
                </p>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 text-center">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-600">
                    <Globe className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">Diverse Culture</h3>
                <p className="text-stone-600">Experience a melting pot of languages, religions, and traditions.</p>
             </div>
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 text-center">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-600">
                    <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">Hospitality</h3>
                <p className="text-stone-600">Experience 'Atithi Devo Bhava' - The guest is equivalent to God.</p>
             </div>
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 text-center">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-600">
                    <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-2">Community</h3>
                <p className="text-stone-600">Connect with warm-hearted locals and fellow travelers.</p>
             </div>
          </div>

          <div className="bg-stone-900 text-white rounded-3xl p-8 md:p-12 mb-12">
              <h2 className="text-3xl font-serif font-bold mb-6 text-amber-500">Essential Tourist Information</h2>
              <div className="space-y-4">
                  <div>
                      <h4 className="font-bold text-lg mb-1">Best Time to Visit</h4>
                      <p className="text-stone-300">Generally October to March is pleasant for most of India. The Himalayas are best in summer (April-June), while Kerala is beautiful in the monsoon (June-August).</p>
                  </div>
                  <div>
                      <h4 className="font-bold text-lg mb-1">Languages</h4>
                      <p className="text-stone-300">Hindi and English are widely spoken. India has 22 scheduled languages and hundreds of dialects.</p>
                  </div>
                  <div>
                      <h4 className="font-bold text-lg mb-1">Currency & Payments</h4>
                      <p className="text-stone-300">Indian Rupee (INR). Digital payments (UPI) are extremely popular and widely accepted even in small shops.</p>
                  </div>
              </div>
          </div>

          {/* Bottom Ad */}
          <AdSpace label="Adsterra Banner" />
        </div>
      </div>
    </div>
  );
};