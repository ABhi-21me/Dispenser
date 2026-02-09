
import React from 'react';

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange }) => {
  const tabs = ['All Spirits', 'Scotch', 'Craft Beer', 'Zero Proof'];

  return (
    <header className="flex items-center justify-between px-10 py-3 border-b border-white/10 backdrop-blur-md sticky top-0 z-40">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="size-8 text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-4xl">water_drop</span>
          </div>
          <div>
            <h2 className="text-white text-xl font-bold tracking-tight uppercase">BrewPulse</h2>
            <p className="text-[10px] text-primary tracking-widest uppercase font-medium">Luxury Kiosk V2.4</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-8 ml-8">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`text-sm font-bold tracking-wide uppercase transition-colors ${activeTab === tab
                ? 'text-primary border-b-2 border-primary pb-1'
                : 'text-white/60 hover:text-white'
                }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>
      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-lg border border-white/10">
          <span className="material-symbols-outlined text-sm text-green-400">sensors</span>
          <span className="text-xs font-medium text-green-400 uppercase">System Ready</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
