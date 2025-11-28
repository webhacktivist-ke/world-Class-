import React, { useState } from 'react';
import { Plus, Trash2, Edit2, X, Save } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Destination } from '../../types';

const ManageDestinations: React.FC = () => {
  const { destinations, addDestination, deleteDestination, updateDestination } = useData();
  const [isEditing, setIsEditing] = useState(false);
  const [currentDest, setCurrentDest] = useState<Partial<Destination>>({});

  const handleEdit = (dest: Destination) => {
    setCurrentDest(dest);
    setIsEditing(true);
  };

  const handleCreate = () => {
    setCurrentDest({
      id: Date.now().toString(),
      title: '',
      region: '',
      price: 0,
      image: 'https://picsum.photos/800/600',
      description: '',
      features: []
    });
    setIsEditing(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentDest.id) return;

    // Determine if updating or adding
    const exists = destinations.find(d => d.id === currentDest.id);
    if (exists) {
      updateDestination(currentDest as Destination);
    } else {
      addDestination(currentDest as Destination);
    }
    setIsEditing(false);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-serif text-slate-900">Destinations</h1>
        <button onClick={handleCreate} className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg flex items-center text-sm font-bold">
          <Plus size={16} className="mr-2" /> Add New
        </button>
      </div>

      {isEditing ? (
        <div className="bg-white p-6 rounded-xl shadow-sm max-w-2xl">
          <div className="flex justify-between mb-6">
            <h2 className="text-xl font-bold">Edit Destination</h2>
            <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-slate-600"><X /></button>
          </div>
          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Title</label>
              <input 
                required
                className="w-full border p-2 rounded" 
                value={currentDest.title || ''} 
                onChange={e => setCurrentDest({...currentDest, title: e.target.value})} 
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Region</label>
                <input 
                  required
                  className="w-full border p-2 rounded" 
                  value={currentDest.region || ''} 
                  onChange={e => setCurrentDest({...currentDest, region: e.target.value})} 
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Price</label>
                <input 
                  type="number"
                  required
                  className="w-full border p-2 rounded" 
                  value={currentDest.price || 0} 
                  onChange={e => setCurrentDest({...currentDest, price: parseInt(e.target.value)})} 
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Description</label>
              <textarea 
                className="w-full border p-2 rounded h-24" 
                value={currentDest.description || ''} 
                onChange={e => setCurrentDest({...currentDest, description: e.target.value})} 
              />
            </div>
             <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Image URL</label>
              <input 
                className="w-full border p-2 rounded" 
                value={currentDest.image || ''} 
                onChange={e => setCurrentDest({...currentDest, image: e.target.value})} 
              />
            </div>
            <div className="pt-4">
              <button type="submit" className="bg-emerald-500 text-white px-6 py-2 rounded font-bold flex items-center">
                <Save size={16} className="mr-2" /> Save Destination
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="text-left p-4 text-xs font-bold uppercase text-slate-500">Destination</th>
                <th className="text-left p-4 text-xs font-bold uppercase text-slate-500">Region</th>
                <th className="text-left p-4 text-xs font-bold uppercase text-slate-500">Price</th>
                <th className="text-right p-4 text-xs font-bold uppercase text-slate-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {destinations.map(dest => (
                <tr key={dest.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                  <td className="p-4 font-medium text-slate-900">{dest.title}</td>
                  <td className="p-4 text-slate-600">{dest.region}</td>
                  <td className="p-4 text-slate-600">${dest.price.toLocaleString()}</td>
                  <td className="p-4 text-right">
                    <button onClick={() => handleEdit(dest)} className="text-blue-500 hover:text-blue-700 mx-2"><Edit2 size={16}/></button>
                    <button onClick={() => deleteDestination(dest.id)} className="text-red-400 hover:text-red-600 mx-2"><Trash2 size={16}/></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageDestinations;
