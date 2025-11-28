import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <div className="container mx-auto px-6 py-12">
        <h1 className="text-4xl md:text-5xl font-serif text-center mb-16 text-slate-900">Get in Touch</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-serif mb-6 text-slate-800">Speak with a Specialist</h2>
            <p className="text-slate-500 mb-8 leading-relaxed">
              Our travel concierge team is available 24/7 to assist with your inquiries. Whether planning a honeymoon or a corporate retreat, we are here to help.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center shrink-0 mr-4">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Phone</h4>
                  <p className="text-slate-500">+1 (800) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center shrink-0 mr-4">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Email</h4>
                  <p className="text-slate-500">concierge@worldclass.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center shrink-0 mr-4">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Headquarters</h4>
                  <p className="text-slate-500">123 Luxury Lane, Beverly Hills, CA</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-slate-50 p-8 rounded-xl border border-slate-100">
            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-2">First Name</label>
                  <input type="text" className="w-full p-3 border border-slate-200 rounded focus:border-amber-400 outline-none bg-white" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Last Name</label>
                  <input type="text" className="w-full p-3 border border-slate-200 rounded focus:border-amber-400 outline-none bg-white" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Email Address</label>
                <input type="email" className="w-full p-3 border border-slate-200 rounded focus:border-amber-400 outline-none bg-white" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Message</label>
                <textarea className="w-full p-3 border border-slate-200 rounded h-32 focus:border-amber-400 outline-none bg-white"></textarea>
              </div>
              <button className="w-full bg-slate-900 text-white py-4 font-bold uppercase tracking-widest hover:bg-amber-500 hover:text-slate-900 transition-colors">
                Send Request
              </button>
            </form>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-16 h-80 bg-slate-200 w-full rounded-xl flex items-center justify-center text-slate-400 uppercase tracking-widest font-bold text-sm">
          Google Maps Integration
        </div>
      </div>
    </div>
  );
};

export default Contact;
