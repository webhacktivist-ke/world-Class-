import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { useData } from '../../context/DataContext';

const Settings: React.FC = () => {
  const { config, updateConfig } = useData();
  const [formData, setFormData] = useState(config);
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateConfig(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-serif text-slate-900 mb-8">Site Settings</h1>
      
      <div className="bg-white p-8 rounded-xl shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Site Name</label>
            <input 
              type="text" 
              className="w-full border border-slate-200 p-3 rounded-lg focus:ring-2 focus:ring-amber-400 focus:outline-none"
              value={formData.siteName}
              onChange={(e) => setFormData({...formData, siteName: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Contact Email</label>
            <input 
              type="email" 
              className="w-full border border-slate-200 p-3 rounded-lg focus:ring-2 focus:ring-amber-400 focus:outline-none"
              value={formData.contactEmail}
              onChange={(e) => setFormData({...formData, contactEmail: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Primary Accent Color (Hex)</label>
            <div className="flex items-center gap-4">
              <input 
                type="color" 
                className="w-12 h-12 rounded cursor-pointer border-none"
                value={formData.accentColor}
                onChange={(e) => setFormData({...formData, accentColor: e.target.value})}
              />
              <input 
                type="text" 
                className="flex-1 border border-slate-200 p-3 rounded-lg uppercase"
                value={formData.accentColor}
                onChange={(e) => setFormData({...formData, accentColor: e.target.value})}
              />
            </div>
            <p className="text-xs text-slate-500 mt-2">Updates buttons and highlights across the public site.</p>
          </div>

          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
            <button type="submit" className="bg-slate-900 text-white px-8 py-3 rounded-lg font-bold flex items-center hover:bg-slate-800 transition">
              <Save size={18} className="mr-2" /> Save Changes
            </button>
            {saved && <span className="text-emerald-500 font-bold animate-pulse">Settings Saved!</span>}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Settings;
