import React from 'react';
import { Plane, Hotel, Map, CreditCard, ShieldCheck, Camera } from 'lucide-react';

const servicesList = [
  { icon: Plane, title: 'Private Aviation', desc: 'Charter jets and helicopters for seamless transfers worldwide.' },
  { icon: Hotel, title: 'Luxury Accommodation', desc: 'Access to the world’s most exclusive villas, resorts, and castles.' },
  { icon: Map, title: 'Curated Itineraries', desc: 'Tailor-made journeys designed around your specific interests.' },
  { icon: CreditCard, title: 'VIP Access', desc: 'Skip the lines at museums, events, and private clubs.' },
  { icon: ShieldCheck, title: 'Visa Assistance', desc: 'Full administrative support for a hassle-free travel experience.' },
  { icon: Camera, title: 'Travel Photography', desc: 'Professional photographers to document your journey.' },
];

const Services: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <div className="bg-slate-900 text-white py-20 mb-16">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl font-serif mb-4">Our Services</h1>
          <p className="text-slate-400 max-w-xl mx-auto">Beyond booking. We provide comprehensive travel management.</p>
        </div>
      </div>

      <div className="container mx-auto px-6 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {servicesList.map((s, i) => (
            <div key={i} className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-6 group-hover:bg-amber-400 transition-colors duration-300">
                <s.icon className="w-8 h-8 text-slate-900" />
              </div>
              <h3 className="text-xl font-serif text-slate-900 mb-3">{s.title}</h3>
              <p className="text-slate-500 leading-relaxed max-w-xs">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
