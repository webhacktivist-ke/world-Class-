import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Globe, FileText, Settings, LogOut } from 'lucide-react';
import { useData } from '../../context/DataContext';

const AdminLayout: React.FC = () => {
  const { config } = useData();
  const location = useLocation();

  const navItems = [
    { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/admin/destinations', icon: Globe, label: 'Destinations' },
    { path: '/admin/blog', icon: FileText, label: 'Blog Posts' },
    { path: '/admin/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="flex h-screen bg-slate-100">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col">
        <div className="p-6 border-b border-slate-800">
          <h2 className="text-white text-xl font-serif font-bold tracking-wide">CMS Panel</h2>
          <p className="text-xs text-slate-500 mt-1">{config.siteName}</p>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-6">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path}>
                  <Link 
                    to={item.path} 
                    className={`flex items-center px-6 py-3 transition-colors ${isActive ? 'bg-amber-500 text-slate-900 font-semibold' : 'hover:bg-slate-800 hover:text-white'}`}
                  >
                    <item.icon size={18} className="mr-3" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-6 border-t border-slate-800">
          <Link to="/" className="flex items-center text-slate-400 hover:text-white transition-colors">
            <LogOut size={18} className="mr-3" />
            Back to Site
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
