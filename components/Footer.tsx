
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-auto px-10 py-2 border-t border-white/10 bg-background-dark/80 backdrop-blur-md flex flex-col md:flex-row items-center justify-between text-[9px] font-bold tracking-[0.2em] text-white/30 uppercase gap-2 md:gap-0">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[14px]">location_on</span>
          <span>Skyline Lounge, Dubai</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-[14px]">wifi</span>
          <span>Encrypted Connection</span>
        </div>
      </div>
      <div>
        © 2024 BrewPulse IoT Systems • All Rights Reserved
      </div>
      <div className="flex items-center gap-4">
        <span className="hover:text-primary cursor-pointer transition-colors">Help</span>
        <span className="size-1 bg-white/20 rounded-full"></span>
        <span className="hover:text-primary cursor-pointer transition-colors">Privacy</span>
      </div>
    </footer>
  );
};

export default Footer;
