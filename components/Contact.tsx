import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { AdSpace } from './AdSpace';

export const Contact: React.FC = () => {
  return (
    <div className="pt-24 pb-16 bg-stone-50 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-4">Get in Touch</h1>
            <p className="text-lg text-stone-600">Have questions about your trip? We'd love to hear from you.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden mb-12">
            {/* Contact Info */}
            <div className="bg-stone-900 text-white p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-serif font-bold mb-8 text-amber-500">Contact Information</h3>
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white/10 rounded-lg">
                        <Phone className="w-6 h-6 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-sm text-stone-400 mb-1">Phone</p>
                      <p className="text-lg font-medium">+91 9673253216</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white/10 rounded-lg">
                        <Mail className="w-6 h-6 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-sm text-stone-400 mb-1">Email</p>
                      <p className="text-lg font-medium break-all">indiatouristplaceskha@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white/10 rounded-lg">
                        <MapPin className="w-6 h-6 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-sm text-stone-400 mb-1">Address</p>
                      <p className="text-lg font-medium">Chatrapati Sambhajinagar,<br/>Maharashtra, India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-white/10">
                <p className="text-stone-400 text-sm">
                    Operating Hours: Mon - Sat, 9:00 AM - 6:00 PM (IST)
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-10">
              <h3 className="text-2xl font-bold text-stone-900 mb-6">Send us a Message</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">First Name</label>
                        <input type="text" className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all" placeholder="John" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-stone-700 mb-2">Last Name</label>
                        <input type="text" className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all" placeholder="Doe" />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all" placeholder="john@example.com" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-stone-700 mb-2">Message</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-stone-50 border border-stone-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-all" placeholder="How can we help you?"></textarea>
                </div>
                <button className="w-full py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-900/10">
                    <Send className="w-5 h-5" />
                    SendMessage
                </button>
              </form>
            </div>
          </div>
          
          <AdSpace label="Adsterra / Partner Ads" />
        </div>
      </div>
    </div>
  );
};