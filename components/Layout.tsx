
import React from 'react';
import { Layout as LayoutIcon, Smartphone, Car, Settings, Activity } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeView: string;
  setActiveView: (view: 'mobile' | 'cockpit' | 'admin') => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setActiveView }) => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Banner Navigation */}
      <nav className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Activity className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">Nexus<span className="text-blue-500">SDV</span></span>
          <div className="ml-4 px-2 py-0.5 bg-slate-800 text-xs text-slate-400 rounded-full border border-slate-700">Prototype v1.0.4</div>
        </div>

        <div className="flex bg-slate-800 rounded-xl p-1">
          <button 
            onClick={() => setActiveView('mobile')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${activeView === 'mobile' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'text-slate-400 hover:text-white'}`}
          >
            <Smartphone size={18} />
            <span className="hidden sm:inline font-medium">Mobile App</span>
          </button>
          <button 
            onClick={() => setActiveView('cockpit')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${activeView === 'cockpit' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'text-slate-400 hover:text-white'}`}
          >
            <Car size={18} />
            <span className="hidden sm:inline font-medium">Cockpit</span>
          </button>
          <button 
            onClick={() => setActiveView('admin')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${activeView === 'admin' ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' : 'text-slate-400 hover:text-white'}`}
          >
            <Settings size={18} />
            <span className="hidden sm:inline font-medium">OEM Admin</span>
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 bg-slate-950 p-4 md:p-8 overflow-hidden">
        <div className="max-w-7xl mx-auto h-full">
          {children}
        </div>
      </main>

      {/* Footer Info */}
      <footer className="bg-slate-900 border-t border-slate-800 p-4 text-center text-slate-500 text-sm">
        NexusSDV African Connected EV Platform • Hackathon Demo 2024
      </footer>
    </div>
  );
};

export default Layout;
