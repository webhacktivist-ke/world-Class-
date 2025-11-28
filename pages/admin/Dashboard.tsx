import React from 'react';
import { Users, CreditCard, Calendar } from 'lucide-react';
import { useData } from '../../context/DataContext';

const StatCard: React.FC<{ title: string; value: string; icon: React.FC<any>; color: string }> = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center">
    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color} mr-4`}>
      <Icon className="text-white w-6 h-6" />
    </div>
    <div>
      <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">{title}</p>
      <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  const { stats, destinations, posts } = useData();

  return (
    <div>
      <h1 className="text-3xl font-serif text-slate-900 mb-8">Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard 
          title="Total Revenue" 
          value={`$${stats.totalRevenue.toLocaleString()}`} 
          icon={CreditCard} 
          color="bg-emerald-500" 
        />
        <StatCard 
          title="Total Bookings" 
          value={stats.totalBookings.toString()} 
          icon={Calendar} 
          color="bg-blue-500" 
        />
        <StatCard 
          title="Site Visits" 
          value={stats.siteVisits.toLocaleString()} 
          icon={Users} 
          color="bg-amber-500" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Recent Destinations Added</h2>
          <div className="space-y-4">
            {destinations.slice(-3).reverse().map(dest => (
              <div key={dest.id} className="flex items-center p-3 hover:bg-slate-50 rounded-lg transition">
                <img src={dest.image} alt="" className="w-12 h-12 rounded-md object-cover mr-4" />
                <div>
                  <h4 className="font-semibold text-slate-800">{dest.title}</h4>
                  <span className="text-xs text-slate-500">{dest.region} • ${dest.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="text-lg font-bold text-slate-800 mb-4">Recent Articles</h2>
           <div className="space-y-4">
            {posts.slice(-3).reverse().map(post => (
              <div key={post.id} className="flex items-center p-3 hover:bg-slate-50 rounded-lg transition">
                <div className="w-12 h-12 bg-slate-200 rounded-md flex-shrink-0 mr-4 overflow-hidden">
                   <img src={post.image} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 line-clamp-1">{post.title}</h4>
                  <span className="text-xs text-slate-500">{post.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
